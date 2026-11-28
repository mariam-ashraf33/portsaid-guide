// server.js - Port Said Smart Tourist Guide API (Express app, runs on Vercel via api/router.js and locally via `node server.js`)
const express = require('express');
const cookieParser = require('cookie-parser');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const multer = require('multer');
const path = require('path');
const { getDb, nextId } = require('./db');
const { seed } = require('./seed');

const app = express();
app.use(express.json({ limit: '1mb' }));
app.use(cookieParser());

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const ok = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'].includes(file.mimetype);
    cb(ok ? null : new Error('صيغة الصورة غير مدعومة'), ok);
  },
});

const SESSION_COOKIE = 'ps_session';
const SESSION_DAYS = 30;
const loginAttempts = new Map(); // simple per-instance rate limiting

function rateLimit(key, max = 10, windowMs = 10 * 60 * 1000) {
  const now = Date.now();
  const rec = loginAttempts.get(key) || { count: 0, reset: now + windowMs };
  if (now > rec.reset) { rec.count = 0; rec.reset = now + windowMs; }
  rec.count++;
  loginAttempts.set(key, rec);
  return rec.count <= max;
}

let ready;
async function init() {
  if (!ready) ready = (async () => { await getDb(); await seed(); })();
  return ready;
}

// Vercel rewrites /api/* to /api/router?path=*: restore the original path for Express routing
app.use((req, res, next) => {
  if (req.query && typeof req.query.path === 'string') {
    req.url = '/api/' + req.query.path;
  }
  next();
});

app.use(async (req, res, next) => {
  try { await init(); next(); } catch (e) { next(e); }
});

async function createSession(res, userId, isAdmin) {
  const d = await getDb();
  const token = crypto.randomBytes(32).toString('hex');
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 24 * 3600 * 1000);
  await d.collection('sessions').insertOne({ token, userId: userId || null, isAdmin: !!isAdmin, expiresAt });
  res.cookie(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production' || !!process.env.VERCEL,
    maxAge: SESSION_DAYS * 24 * 3600 * 1000,
  });
}

async function getSession(req) {
  const token = req.cookies[SESSION_COOKIE];
  if (!token) return null;
  const d = await getDb();
  const s = await d.collection('sessions').findOne({ token, expiresAt: { $gt: new Date() } });
  if (!s) return null;
  if (!s.userId) return { token: s.token, is_admin: true, id: null, username: null, type: null };
  const u = await d.collection('users').findOne({ id: s.userId });
  if (!u) return null;
  return { token: s.token, is_admin: !!s.isAdmin, id: u.id, username: u.username, type: u.type };
}

async function requireUser(req, res, next) {
  const s = await getSession(req);
  if (!s || !s.id) return res.status(401).json({ error: 'يجب تسجيل الدخول أولاً' });
  req.user = s;
  next();
}

async function requireAdmin(req, res, next) {
  const s = await getSession(req);
  if (!s || !s.is_admin) return res.status(403).json({ error: 'غير مصرح' });
  req.admin = s;
  next();
}

function pubPlace(p) {
  return {
    id: p.id, name: p.name, nameEn: p.nameEn, type: p.type, desc: p.desc,
    descEn: p.descEn, image: p.image, rate: p.rate, price: p.price, time: p.time,
    branches: p.branches || [],
  };
}

// ---------- Places (public) ----------
app.get('/api/places', async (req, res) => {
  const d = await getDb();
  const docs = await d.collection('places').find({}).sort({ id: 1 }).toArray();
  const out = {};
  for (const p of docs) {
    (out[p.category] = out[p.category] || []).push(pubPlace(p));
  }
  res.json(out);
});

app.get('/api/images/:id', async (req, res) => {
  const d = await getDb();
  const img = await d.collection('place_images').findOne({ id: Number(req.params.id) });
  if (!img) return res.status(404).end();
  res.set('Content-Type', img.contentType);
  res.set('Cache-Control', 'public, max-age=31536000, immutable');
  res.send(img.data.buffer ? Buffer.from(img.data.buffer) : img.data);
});

// ---------- Auth (tourist / guide) ----------
app.post('/api/auth/register', async (req, res) => {
  const { username, password, type } = req.body || {};
  if (!username || !password || !['tourist', 'guide'].includes(type)) {
    return res.status(400).json({ error: 'بيانات غير مكتملة' });
  }
  if (String(password).length < 6) return res.status(400).json({ error: 'كلمة المرور يجب أن تكون 6 أحرف على الأقل' });
  const d = await getDb();
  const name = String(username).trim();
  const exists = await d.collection('users').findOne({ username: name });
  if (exists) return res.status(409).json({ error: 'الاسم مسجل بالفعل، جرب تسجيل الدخول' });
  const hash = await bcrypt.hash(String(password), 10);
  const id = await nextId(d, 'users');
  await d.collection('users').insertOne({ id, username: name, passwordHash: hash, type, createdAt: new Date() });
  await createSession(res, id, false);
  res.json({ user: { id, username: name, type } });
});

app.post('/api/auth/login', async (req, res) => {
  const { username, password } = req.body || {};
  if (!rateLimit('login:' + (req.ip || ''))) return res.status(429).json({ error: 'محاولات كثيرة، حاول لاحقاً' });
  const d = await getDb();
  const user = await d.collection('users').findOne({ username: String(username || '').trim() });
  if (!user || !(await bcrypt.compare(String(password || ''), user.passwordHash))) {
    return res.status(401).json({ error: 'اسم المستخدم أو كلمة المرور غير صحيحة' });
  }
  await createSession(res, user.id, false);
  res.json({ user: { id: user.id, username: user.username, type: user.type } });
});

app.post('/api/auth/logout', async (req, res) => {
  const token = req.cookies[SESSION_COOKIE];
  if (token) {
    const d = await getDb();
    await d.collection('sessions').deleteOne({ token });
  }
  res.clearCookie(SESSION_COOKIE);
  res.json({ ok: true });
});

app.get('/api/auth/me', async (req, res) => {
  const s = await getSession(req);
  if (!s) return res.json({ user: null, isAdmin: false });
  res.json({ user: s.id ? { id: s.id, username: s.username, type: s.type } : null, isAdmin: !!s.is_admin });
});

// ---------- Trips & offers ----------
app.post('/api/trips', requireUser, async (req, res) => {
  const { tripType, duration, people } = req.body || {};
  if (!tripType || !duration || !people) return res.status(400).json({ error: 'برجاء كمال البيانات أولاً' });
  const d = await getDb();
  const id = await nextId(d, 'trips');
  await d.collection('trips').insertOne({
    id, userId: req.user.id, touristName: req.user.username,
    tripType: String(tripType), duration: String(duration), people: String(people),
    status: 'open', createdAt: new Date(),
  });
  res.json({ id, ok: true });
});

app.get('/api/trips/mine', requireUser, async (req, res) => {
  const d = await getDb();
  const trips = await d.collection('trips').find({ userId: req.user.id }).sort({ id: -1 }).toArray();
  const out = [];
  for (const t of trips) {
    const offers = await d.collection('offers').find({ tripId: t.id }).sort({ id: 1 }).toArray();
    out.push({
      id: t.id, tripType: t.tripType, duration: t.duration, people: t.people,
      status: t.status, created_at: t.createdAt,
      offers: offers.map(o => ({
        id: o.id, guideName: o.guideName, phone: o.phone, price: o.price,
        status: o.status, created_at: o.createdAt,
      })),
    });
  }
  res.json(out);
});

app.get('/api/trips/open', requireUser, async (req, res) => {
  if (req.user.type !== 'guide') return res.status(403).json({ error: 'هذه الصفحة للمرشدين فقط' });
  const d = await getDb();
  const trips = await d.collection('trips').find({ status: 'open' }).sort({ id: -1 }).limit(50).toArray();
  res.json(trips.map(t => ({
    id: t.id, touristName: t.touristName, tripType: t.tripType,
    duration: t.duration, people: t.people, created_at: t.createdAt,
  })));
});

app.post('/api/trips/:id/offers', requireUser, async (req, res) => {
  if (req.user.type !== 'guide') return res.status(403).json({ error: 'هذه الصفحة للمرشدين فقط' });
  const { price, phone } = req.body || {};
  if (!price || !phone) return res.status(400).json({ error: 'من فضلك أدخل السعر ورقم الهاتف' });
  const d = await getDb();
  const trip = await d.collection('trips').findOne({ id: Number(req.params.id), status: 'open' });
  if (!trip) return res.status(404).json({ error: 'الطلب غير موجود' });
  const id = await nextId(d, 'offers');
  await d.collection('offers').insertOne({
    id, tripId: trip.id, guideId: req.user.id, guideName: req.user.username,
    phone: String(phone), price: String(price), status: 'pending', createdAt: new Date(),
  });
  res.json({ id, ok: true });
});

app.post('/api/offers/:id/accept', requireUser, async (req, res) => {
  const d = await getDb();
  const offer = await d.collection('offers').findOne({ id: Number(req.params.id) });
  if (!offer) return res.status(404).json({ error: 'العرض غير موجود' });
  const trip = await d.collection('trips').findOne({ id: offer.tripId, userId: req.user.id });
  if (!trip) return res.status(404).json({ error: 'العرض غير موجود' });
  await d.collection('offers').updateOne({ id: offer.id }, { $set: { status: 'accepted' } });
  await d.collection('offers').updateMany({ tripId: trip.id, id: { $ne: offer.id }, status: 'pending' }, { $set: { status: 'rejected' } });
  await d.collection('trips').updateOne({ id: trip.id }, { $set: { status: 'closed' } });
  res.json({ ok: true });
});

app.get('/api/offers/mine', requireUser, async (req, res) => {
  if (req.user.type !== 'guide') return res.status(403).json({ error: 'هذه الصفحة للمرشدين فقط' });
  const d = await getDb();
  const offers = await d.collection('offers').find({ guideId: req.user.id }).sort({ id: -1 }).limit(50).toArray();
  const out = [];
  for (const o of offers) {
    const t = await d.collection('trips').findOne({ id: o.tripId });
    out.push({
      id: o.id, price: o.price, status: o.status, created_at: o.createdAt,
      tripType: t ? t.tripType : null, touristName: t ? t.touristName : null,
    });
  }
  res.json(out);
});

// ---------- History ----------
app.get('/api/history', requireUser, async (req, res) => {
  const d = await getDb();
  const rows = await d.collection('history').find({ userId: req.user.id }).sort({ id: -1 }).limit(100).toArray();
  res.json(rows.map(h => ({ id: h.id, place: h.place, visited_at: h.visitedAt })));
});

app.post('/api/history', requireUser, async (req, res) => {
  const place = String((req.body || {}).place || '').slice(0, 200);
  if (!place) return res.status(400).json({ error: 'مكان غير صالح' });
  const d = await getDb();
  const dupe = await d.collection('history').findOne({ userId: req.user.id, place });
  if (dupe) return res.json({ id: dupe.id, ok: true });
  const id = await nextId(d, 'history');
  await d.collection('history').insertOne({ id, userId: req.user.id, place, visitedAt: new Date() });
  res.json({ id, ok: true });
});

app.delete('/api/history/:id', requireUser, async (req, res) => {
  const d = await getDb();
  await d.collection('history').deleteOne({ id: Number(req.params.id), userId: req.user.id });
  res.json({ ok: true });
});

// ---------- Admin ----------
app.post('/api/admin/login', async (req, res) => {
  if (!rateLimit('admin:' + (req.ip || ''), 5)) return res.status(429).json({ error: 'محاولات كثيرة، حاول لاحقاً' });
  const { username, password } = req.body || {};
  const hash = (s) => crypto.createHash('sha256').update(String(s || '')).digest();
  const ok = process.env.ADMIN_PASSWORD &&
    username === (process.env.ADMIN_USER || 'admin') &&
    crypto.timingSafeEqual(hash(password), hash(process.env.ADMIN_PASSWORD));
  if (!ok) return res.status(401).json({ error: 'بيانات غير صحيحة' });
  await createSession(res, null, true);
  res.json({ ok: true });
});

app.get('/api/admin/overview', requireAdmin, async (req, res) => {
  const d = await getDb();
  const [users, trips, offers, placeCount] = await Promise.all([
    d.collection('users').find({}).sort({ id: -1 }).limit(200).toArray(),
    d.collection('trips').find({}).sort({ id: -1 }).limit(200).toArray(),
    d.collection('offers').find({}).sort({ id: -1 }).limit(200).toArray(),
    d.collection('places').countDocuments(),
  ]);
  const tripMap = new Map(trips.map(t => [t.id, t]));
  const offerCounts = {};
  for (const o of offers) offerCounts[o.tripId] = (offerCounts[o.tripId] || 0) + 1;
  res.json({
    users: users.map(u => ({ id: u.id, username: u.username, type: u.type, created_at: u.createdAt })),
    trips: trips.map(t => ({
      id: t.id, touristName: t.touristName, tripType: t.tripType, duration: t.duration,
      people: t.people, status: t.status, created_at: t.createdAt, offers: offerCounts[t.id] || 0,
    })),
    offers: offers.map(o => ({
      id: o.id, guideName: o.guideName, phone: o.phone, price: o.price, status: o.status,
      created_at: o.createdAt,
      tripType: tripMap.get(o.tripId) ? tripMap.get(o.tripId).tripType : null,
      touristName: tripMap.get(o.tripId) ? tripMap.get(o.tripId).touristName : null,
    })),
    placeCount,
  });
});

const PLACE_CATS = ['food', 'cafe', 'worship', 'historic', 'parks', 'beach', 'clubs', 'hotels', 'cinemas', 'mix', 'sweet', 'Resorts', 'shoping', 'garage'];

app.post('/api/admin/places', requireAdmin, async (req, res) => {
  const b = req.body || {};
  if (!b.name || !PLACE_CATS.includes(b.category)) return res.status(400).json({ error: 'الاسم والتصنيف مطلوبان' });
  const d = await getDb();
  const id = await nextId(d, 'places');
  await d.collection('places').insertOne({
    id, category: b.category, name: b.name, nameEn: b.nameEn || null, type: b.type || null,
    desc: b.desc || null, descEn: b.descEn || null, image: b.image || null,
    rate: b.rate || null, price: b.price || null, time: b.time || null,
    branches: (Array.isArray(b.branches) ? b.branches : [])
      .filter(br => br.lat != null && br.lng != null && !isNaN(Number(br.lat)) && !isNaN(Number(br.lng)))
      .map(br => ({ name: br.name || null, lat: Number(br.lat), lng: Number(br.lng) })),
    createdAt: new Date(),
  });
  res.json({ id, ok: true });
});

app.put('/api/admin/places/:id', requireAdmin, async (req, res) => {
  const b = req.body || {};
  const d = await getDb();
  const id = Number(req.params.id);
  const exists = await d.collection('places').findOne({ id });
  if (!exists) return res.status(404).json({ error: 'المكان غير موجود' });
  if (b.category && !PLACE_CATS.includes(b.category)) return res.status(400).json({ error: 'تصنيف غير صالح' });
  const set = {};
  for (const k of ['category', 'name', 'nameEn', 'type', 'desc', 'descEn', 'image', 'rate', 'price', 'time']) {
    if (b[k] !== undefined && b[k] !== null) set[k] = b[k];
  }
  if (Array.isArray(b.branches)) {
    set.branches = b.branches
      .filter(br => br.lat != null && br.lng != null && !isNaN(Number(br.lat)) && !isNaN(Number(br.lng)))
      .map(br => ({ name: br.name || null, lat: Number(br.lat), lng: Number(br.lng) }));
  }
  if (Object.keys(set).length) await d.collection('places').updateOne({ id }, { $set: set });
  res.json({ ok: true });
});

app.delete('/api/admin/places/:id', requireAdmin, async (req, res) => {
  const d = await getDb();
  await d.collection('places').deleteOne({ id: Number(req.params.id) });
  res.json({ ok: true });
});

app.post('/api/admin/images', requireAdmin, upload.single('image'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'لم يتم إرفاق صورة' });
  const d = await getDb();
  const id = await nextId(d, 'place_images');
  await d.collection('place_images').insertOne({ id, data: req.file.buffer, contentType: req.file.mimetype, createdAt: new Date() });
  res.json({ id, url: '/api/images/' + id });
});

app.delete('/api/admin/trips/:id', requireAdmin, async (req, res) => {
  const d = await getDb();
  await d.collection('trips').deleteOne({ id: Number(req.params.id) });
  res.json({ ok: true });
});

// ---------- Local static hosting (on Vercel the repo files are served directly) ----------
if (require.main === module) {
  const root = __dirname;
  app.use('/client', express.static(path.join(root, 'client'), { maxAge: '1h' }));
  app.use('/pages', express.static(path.join(root, 'pages')));
  app.get(['/sw.js', '/manifest.webmanifest'], (req, res) => res.sendFile(path.join(root, req.path)));
  app.get(/^\/([^/]+\.html)$/, (req, res) => res.sendFile(path.join(root, 'pages', req.params[0])));
  app.get('/', (req, res) => res.sendFile(path.join(root, 'pages', 'index.html')));

  const port = process.env.PORT || 3000;
  init().then(() => {
    app.listen(port, () => console.log('listening on http://localhost:' + port));
  }).catch(e => { console.error(e); process.exit(1); });
}

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message === 'صيغة الصورة غير مدعومة' ? err.message : 'خطأ في السيرفر' });
});

module.exports = app;
