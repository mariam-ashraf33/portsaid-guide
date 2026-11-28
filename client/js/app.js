// 2. القاموس الكامل للترجمة (UI Strings)
const translations = {
    ar: {
        heroTitle: "دليل بورسعيد الذكي",
        explore: "استكشف الأماكن",
        start: "ابدأ الرحلة",
        login: "دخول",
        home: "الرئيسية",
        langBtn: "English",
        searchPl: "ابحث عن اسم مكان مباشر...",
        meals: "الوجبات",
        religious: "أماكن دينية",
        historic: "أماكن أثرية",
        fun: "ترفيهي",
        fullDay: "يوم كامل 🌞",
        regTitle: "إنشاء حساب جديد",
        namePl: "الاسم بالكامل",
        gender: "النوع",
        nationality: "الجنسية",
        save: "حفظ البيانات",
        male: "ذكر",
        female: "أنثى",
        password: "كلمة المرور",
        logout: "خروج",
        dashboord: "تعرف على بورسعيد",
        storymap: "حكاية بورسعيد",
        favorites: "المفضلة",
        history: "السجل",
        Favorites: "المفضلة",
        History: "السجل",
        explore_btn: "استكشف الأماكن",
        explore_sub: "مطاعم • كافيهات • معالم",
        journey_btn: "ابدأ الرحلة",
        journey_sub: "أفضل مسار ليك",
        dash_btn: "تعرف على بورسعيد",
        dash_sub: "معلومات سريعة",
        story_btn: "حكاية بورسعيد",
        story_sub: "تاريخ وذكريات",
        hero_title: "سحر بورسعيد",
        hero_sub: "مشوارك في مدينة البحر والتاريخ يبدأ من هنا 🌊✨",
        Smart_btn:'خدمة سائح ذكى' ,
        smart_sub:'عربية+مرشد+تتبع مباشر'
    },
    en: {
        heroTitle: "Port Said Smart Guide",
        explore: "Explore",
        start: "Start Journey",
        fav: "Favorites",
        login: "Login",
        home: "Home",
        langBtn: "العربية",
        searchPl: "Search for a place name...",
        meals: "Meals",
        religious: "Religious Sites",
        historic: "Historic Sites",
        fun: "Entertainment",
        fullDay: "Full Day Trip 🌞",
        regTitle: "Create New Account",
        namePl: "Full Name",
        gender: "Gender",
        nationality: "Nationality",
        save: "Save Data",
        male: "Male",
        female: "Female",
        password: "password",
        logout: "logout",
        dashboord: "Know Port Said",
        storymap: "Story of Port Said",
        favorites: "Favorites",
        history: "History",
        Favorites: "Favorites",
        History: "History",
        explore_btn: "Explore Places",
        explore_sub: "Restaurants • Cafes • Landmarks",
        journey_btn: "Start Journey",
        journey_sub: "Best route for you",
        dash_btn: "About Port Said",
        dash_sub: "Quick Facts",
        story_btn: "Port Said Story",
        story_sub: "History & Memories",
        hero_title: "Magic of Port Said",
        hero_sub: "Your journey in the city of sea and history starts here 🌊✨",
           Smart_btn:'Smart Tourist Service  ' ,
        smart_sub:'Car • Tour Guide • Live Tracking'
    }
};

let currentLang = 'ar';
let loggedUser = null;
let favorites = JSON.parse(localStorage.getItem('ps_favs')) || [];
let historyStack = ['home'];

// جلب حالة تسجيل الدخول من السيرفر
fetch('/api/auth/me').then(r => r.json()).then(d => {
    loggedUser = d.user;
    updateLoginBtnUI();
}).catch(() => {});

// --- تحديث واجهة زر الدخول (لضمان ثبات الاسم) ---
function updateLoginBtnUI() {
    const loginBtn = document.getElementById('login-nav-btn');
    if (loginBtn) {
        if (loggedUser && loggedUser.username) {
            loginBtn.innerText = loggedUser.username;
        } else {
            loginBtn.innerText = translations[currentLang].login;
        }
    }
}

// --- دالة اللغة الاحترافية ---
function toggleLanguage() {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    document.getElementById('lang-btn').innerText = (currentLang === 'ar' ? 'English' : 'عربي');

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        const translation = translations[currentLang][key];
        if (translation) {
            if (el.tagName === 'INPUT') {
                el.placeholder = translation;
            } else {
                let hasTextUpdated = false;
                el.childNodes.forEach(node => {
                    if (node.nodeType === Node.TEXT_NODE && node.textContent.trim() !== "") {
                        node.textContent = translation;
                        hasTextUpdated = true;
                    }
                });
                if (!hasTextUpdated) el.innerText = translation;
            }
        }
    });

    updateLoginBtnUI(); // تحديث اسم الزرار حسب اللغة الجديدة لو مفيش يوزر

    const currentPage = historyStack[historyStack.length - 1];
    if (currentPage === 'explore') handleExplore();
    if (currentPage === 'journey') openJourney();
}

// --- التنقل ونظام الحماية ---
function showPage(id) {
    const target = document.getElementById(`${id}-page`);
    if (target) {
        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
        target.classList.add('active');
        if (historyStack[historyStack.length - 1] !== id) historyStack.push(id);
        
        // تحديث الاسم فوق في كل مرة ننتقل لصفحة جديدة
        updateLoginBtnUI();
    }
    window.scrollTo(0, 0);
}

function goBack() {
    if (historyStack.length > 1) {
        historyStack.pop();
        let prev = historyStack.pop();
        showPage(prev);
    }
}

// --- استكشف والبحث المباشر ---
function handleExplore() {
    showPage('explore');
    const cats = [
        { id: 'food', n: 'مطاعم', nEn: 'Restaurants', i: 'fa-utensils' },
        { id: 'cafe', n: 'كافيهات', nEn: 'Cafes', i: 'fa-mug-saucer' },
        { id: 'worship', n: 'عبادة', nEn: 'Worship', i: 'fa-mosque' },
        { id: 'historic', n: 'آثار', nEn: 'Historic', i: 'fa-landmark' },
        { id: 'parks', n: 'حدائق', nEn: 'Parks', i: 'fa-tree' },
        { id: 'beach', n: 'شواطئ', nEn: 'Beaches', i: 'fa-umbrella-beach' },
        { id: 'clubs', n: 'نوادي', nEn: 'Clubs', i: 'fa-trophy' },
        { id: 'hotels', n: 'فنادق', nEn: 'Hotels', i: 'fa-hotel' },
        { id: 'cinemas', n: 'سينمات', nEn: 'Cinemas', i: 'fa-film' },
        { id: 'mix', n: 'مطعم و كافية', nEn: 'restaurant&cafe', i: 'fa-utensils' },
        { id: 'sweet', n: ' حلويات ', nEn: 'sweet', i: 'fa-cookie-bite' },
        { id: 'Resorts', n: ' القرى السياحية ', nEn: 'Resorts', i: 'fa-sun' },
        { id: 'shoping', n: ' تسوق  ', nEn: 'shoping', i: 'fa-store' },
        { id: 'garage', n: ' جراجات  ', nEn: 'garage', i: 'fa-square-parking' },
    ];
    document.getElementById('explore-page').innerHTML = `
        <div style="padding: 15px;">
            <input type="text" id="mainSearchInput" placeholder="${translations[currentLang].searchPl}"
                   onkeyup="exploreLiveSearch(this.value)"
                   style="width: 100%; padding: 15px; border-radius: 30px; border: 2px solid #0077b6; margin-bottom: 20px;">
            <div id="searchSuggestions" style="display:none; background:white; border-radius:15px; box-shadow:0 5px 15px rgba(0,0,0,0.2); margin-bottom:20px; max-height:200px; overflow-y:auto;"></div>
            <div class="categories-grid" style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
                ${cats.map(c => `<div class="category-card" onclick="renderItemsList('${currentLang === 'ar' ? c.n : c.nEn}', allData['${c.id}'])" style="background:#f0f8ff; padding:20px; border-radius:15px; text-align:center; cursor:pointer;">
                    <h2 style="color:#0077b6;"><i class="fas ${c.i}"></i></h2><p>${currentLang === 'ar' ? c.n : c.nEn}</p>
                </div>`).join('')}
            </div>
        </div>`;
}

function exploreLiveSearch(query) {
    const res = document.getElementById('searchSuggestions');
    if (query.length < 1) { res.style.display = 'none'; return; }
    const q = query.toLowerCase();
    const all = Object.values(allData).flat();
    const filtered = all.filter(p => p.name.toLowerCase().includes(q) || p.nameEn.toLowerCase().includes(q));
    if (filtered.length > 0) {
        res.style.display = 'block';
        res.innerHTML = filtered.map(p => `
            <div onclick='openPlaceDetails(${JSON.stringify(p)})' style="padding:10px; border-bottom:1px solid #eee; cursor:pointer; color:black; display:flex; align-items:center; gap:10px;">
                <img src="${p.image}" style="width:30px; height:30px; border-radius:5px;">
                <span>${currentLang === 'ar' ? p.name : p.nameEn}</span>
            </div>`).join('');
    } else res.style.display = 'none';
}

// --- ابدأ الرحلة ---
function openJourney() {
    showPage('journey');
    const options = [
        { k: 'meals', n: translations[currentLang].meals },
        { k: 'religious', n: translations[currentLang].religious },
        { k: 'historic', n: translations[currentLang].historic },
        { k: 'fun', n: translations[currentLang].fun },
        { k: 'full_day', n: translations[currentLang].fullDay }
    ];
    document.getElementById('journey-options').innerHTML = options.map(o => `
        <div class="category-card" onclick="journeyLevel2('${o.k}')" style="background:#0050b1; margin:10px; padding:20px; border-radius:15px; cursor:pointer;color: white; "><h3>${o.n}</h3></div>
    `).join('');
}

function journeyLevel2(choice) {
    if (choice === 'meals') {
        const m = [
            { n: currentLang === 'ar' ? 'فطار' : 'Breakfast', act: "renderItemsList('Breakfast', allData.food.filter(i=>i.type==='فطور'))" },
            { n: currentLang === 'ar' ? ' غداءوعشاء' : 'Lunch', act: "renderItemsList('Lunch', allData.food.filter(i=>i.type==='غداء'))" },
        ];
        document.getElementById('journey-options').innerHTML = m.map(o => `<div class="category-card" onclick="${o.act}" style="background:#0080b1; margin:10px; padding:20px; border-radius:15px; cursor:pointer;"><h3>${o.n}</h3></div>`).join('');
    } else if (choice === 'full_day') {
        generateDayTrips();
    } else if (choice === 'fun') {
        renderItemsList('Entertainment', [...allData.parks, ...allData.beach, ...allData.cinemas]);
    } else {
        renderItemsList('Results', allData[choice] || allData.worship);
    }
}

// --- عرض القوائم والتفاصيل ---
function renderItemsList(title, items) {
    showPage('list');
    document.getElementById('list-title').innerText = title;
    document.getElementById('items-container').innerHTML = `<div style="display:grid; grid-template-columns:1fr 1fr; gap:15px; padding:10px;">
        ${items.map(item => {
        const name = currentLang === 'ar' ? item.name : item.nameEn;
        return `
            <div class="category-card" style="background:white; border-radius:15px; overflow:hidden; box-shadow:0 2px 5px rgba(0,0,0,0.1); position:relative;">
                <button onclick="toggleFav('${item.name}', event)" style="position:absolute; top:5px; right:5px; background:rgba(0,0,0,0.2); border:none; color:${favorites.includes(item.name) ? 'red' : 'white'}; border-radius:50%; padding:5px;">❤</button>
                <div onclick='openPlaceDetails(${JSON.stringify(item)})'>
                    <img src="${item.image}" style="width:100%; height:100px; object-fit:cover;">
                    <h4 style="padding:10px; margin:0; color:black;">${name}</h4>
                </div>
            </div>`;
    }).join('')}</div>`;
}

function openPlaceDetails(item) {
    showPage('details');
    recordVisit(item.name);
    const name = currentLang === 'ar' ? item.name : item.nameEn;
    const desc = currentLang === 'ar' ? item.desc : item.descEn;
    const price = item.price ? item.price : (currentLang === 'ar' ? "غير محدد" : "N/A");
    const rate = item.rate ? "⭐".repeat(item.rate) : "⭐⭐⭐⭐";
    document.getElementById('place-details-content').innerHTML = `
        <img src="${item.image}" style="width:100%; height:250px; object-fit:cover;">
        <div style="padding:20px; color:black;">
            <div style="display:flex; justify-content:space-between; align-items:center;">
                <h1>${name}</h1>
                <button onclick="toggleFav('${item.name}', event)"
                    style="font-size:2rem; background:none; border:none; color:${favorites.includes(item.name) ? 'red' : '#ccc'}">❤</button>
            </div>
            <div style="display:flex; gap:15px; margin-bottom:15px; font-weight:bold; color:#0077b6;">
                <span>💰${price}</span><span>${rate}</span>
            </div>
            <p>${desc}</p>
            <button onclick='openRoutePage(${JSON.stringify(item)})'
                style="margin-top:15px; padding:12px 18px; border:none; border-radius:12px; background:#0077b6; color:white; font-size:16px; width:100%;">🧭 Route</button>
        </div>`;
}

// --- المفضلة واليوم الكامل ---
function toggleFav(name, e) {
    e.stopPropagation();
    const idx = favorites.indexOf(name);
    if (idx > -1) favorites.splice(idx, 1); else favorites.push(name);
    localStorage.setItem('ps_favs', JSON.stringify(favorites));
    alert(currentLang === 'ar' ? "تم التحديث ❤️" : "Updated ❤️");
}

function showFavorites() {
    const favs = Object.values(allData).flat().filter(i => favorites.includes(i.name));
    renderItemsList(currentLang === 'ar' ? "المفضلة ❤️" : "Favorites ❤️", favs);
}

function generateDayTrips() {
    const container = document.getElementById('journey-options');
    container.innerHTML = "";
    const randomItem = (arr) => arr[Math.floor(Math.random() * arr.length)];
    for (let i = 0; i < 3; i++) {
        const f = randomItem(allData.food);
        const b = randomItem(allData.beach);
        const c = randomItem(allData.cafe);
        const h = randomItem(allData.historic);
        const tripDiv = document.createElement('div');
        tripDiv.style.cssText = "background:white; padding:20px; margin:15px 0; border-radius:15px; border-right:5px solid #0077b6; box-shadow:0 4px 10px rgba(0,0,0,0.1); color:black;";
        tripDiv.innerHTML = `
            <h3 style="margin-top:0; color:#0077b6;">${currentLang === 'ar' ? 'الخيار المقترح' : 'Suggested Option'} ${i + 1}</h3>
            <div style="display:flex; flex-direction:column; gap:10px; cursor:pointer;">
                <div onclick='openPlaceDetails(${JSON.stringify(f)})'>🍽️ <strong>${currentLang === 'ar' ? 'الغداء:' : 'Lunch:'}</strong> ${currentLang === 'ar' ? f.name : f.nameEn}</div>
                <div onclick='openPlaceDetails(${JSON.stringify(b)})'>🏖️ <strong>${currentLang === 'ar' ? 'وقت البحر:' : 'Beach Time:'}</strong> ${currentLang === 'ar' ? b.name : b.nameEn}</div>
                <div onclick='openPlaceDetails(${JSON.stringify(c)})'>☕ <strong>${currentLang === 'ar' ? 'استراحة كافيه:' : 'Cafe Break:'}</strong> ${currentLang === 'ar' ? c.name : c.nameEn}</div>
                <div onclick='openPlaceDetails(${JSON.stringify(h)})'>🏛️ <strong>${currentLang === 'ar' ? 'جولة أثرية:' : 'Historic Tour:'}</strong> ${currentLang === 'ar' ? h.name : h.nameEn}</div>
            </div>`;
        container.appendChild(tripDiv);
    }
}

// --- تسجيل الدخول ---
function openLoginModal() { showPage('registration'); }

function requireLogin(action) {
    if (!loggedUser) { window.location.href = 'login.html'; return; }
    action();
}

function logout() {
    fetch('/api/auth/logout', { method: 'POST' }).finally(() => {
        loggedUser = null;
        updateLoginBtnUI();
        showPage('home');
    });
}

// تسجيل زيارة المكان في سجل المستخدم على السيرفر
function recordVisit(placeName) {
    if (!loggedUser || !placeName) return;
    fetch('/api/history', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ place: placeName })
    }).catch(() => {});
}

// --- الخرائط والربط الخارجي ---
function openRoutePage(item) {
    let lat, lng;
    if (item.geometry) {
        lng = item.geometry.coordinates[0]; lat = item.geometry.coordinates[1];
    } else if (item.branches && item.branches[0]) {
        lat = item.branches[0].lat; lng = item.branches[0].lng;
    }
    if (lat && lng) {
        localStorage.setItem('route_target', JSON.stringify({ name: item.name, lat, lng }));
        window.location.href = 'route.html';
    } else alert("الإحداثيات غير متوفرة");
}

// تشغيل عند التحميل لأول مرة
function openPlaceFromUrl() {
    const urlParams = new URLSearchParams(window.location.search);
    const placeName = urlParams.get('place');
    if (placeName && window.allData) {
        for (let cat in allData) {
            const match = allData[cat].find(p => p.name === placeName);
            if (match) { openPlaceDetails(match); break; }
        }
    }
}
if (window.allData && Object.keys(window.allData).length) openPlaceFromUrl();
else document.addEventListener('allDataReady', openPlaceFromUrl, { once: true });
window.addEventListener('load', () => updateLoginBtnUI());