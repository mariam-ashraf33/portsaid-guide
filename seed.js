// seed.js - load places from client/js/data.js into MongoDB (idempotent)
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { getDb, nextId } = require('./db');

function loadData() {
  const src = fs.readFileSync(path.join(__dirname, 'client', 'js', 'data.js'), 'utf8');
  const sandbox = {};
  vm.createContext(sandbox);
  vm.runInContext(src + '\nthis.allData = allData;', sandbox);
  return sandbox.allData;
}

function fixImage(p) {
  if (!p) return null;
  return '/client/img/' + p.replace(/^\.\.\/img\//, '').replace(/^\.\.\//, '');
}

async function seed() {
  const d = await getDb();
  const n = await d.collection('places').countDocuments();
  if (n > 0) {
    console.log('places already seeded:', n);
    return;
  }
  const allData = loadData();
  const docs = [];
  for (const [category, items] of Object.entries(allData)) {
    for (const item of items) {
      docs.push({
        category,
        name: item.name || '',
        nameEn: item.nameEn || null,
        type: item.type || null,
        desc: item.desc || null,
        descEn: item.descEn || null,
        image: fixImage(item.image),
        rate: item.rate || null,
        price: item.price || null,
        time: item.time || null,
        branches: (item.branches || []).map(b => ({ name: b.name || null, lat: b.lat || null, lng: b.lng || null })),
        createdAt: new Date(),
      });
    }
  }
  let id = 1;
  for (const doc of docs) doc.id = id++;
  await d.collection('places').insertMany(docs);
  await d.collection('counters').updateOne({ _id: 'places' }, { $set: { seq: id - 1 } }, { upsert: true });
  console.log('seeded places:', docs.length);
}

module.exports = { seed };

if (require.main === module) {
  seed().then(() => process.exit(0)).catch(e => { console.error(e); process.exit(1); });
}
