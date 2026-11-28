const ICON_SVGS = {
  'utensils': '<svg class="ico" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true"><path d="M416 0C400 0 288 32 288 176V288c0 35.3 28.7 64 64 64h32V480c0 17.7 14.3 32 32 32s32-14.3 32-32V352 240 32c0-17.7-14.3-32-32-32zM64 16C64 7.8 57.9 1 49.7 .1S34.2 4.6 32.4 12.5L2.1 148.8C.7 155.1 0 161.5 0 167.9c0 45.9 35.1 83.6 80 87.7V480c0 17.7 14.3 32 32 32s32-14.3 32-32V255.6c44.9-4.1 80-41.8 80-87.7c0-6.4-.7-12.8-2.1-19.1L191.6 12.5c-1.8-8-9.3-13.3-17.4-12.4S160 7.8 160 16V150.2c0 5.4-4.4 9.8-9.8 9.8c-5.1 0-9.3-3.9-9.8-9L127.9 14.6C127.2 6.3 120.3 0 112 0s-15.2 6.3-15.9 14.6L83.7 151c-.5 5.1-4.7 9-9.8 9c-5.4 0-9.8-4.4-9.8-9.8V16zm48.3 152l-.3 0-.3 0 .3-.7 .3 .7z"/></svg>',
  'mug-saucer': '<svg class="ico" viewBox="0 0 640 512" fill="currentColor" aria-hidden="true"><path d="M96 64c0-17.7 14.3-32 32-32H448h64c70.7 0 128 57.3 128 128s-57.3 128-128 128H480c0 53-43 96-96 96H192c-53 0-96-43-96-96V64zM480 224h32c35.3 0 64-28.7 64-64s-28.7-64-64-64H480V224zM32 416H544c17.7 0 32 14.3 32 32s-14.3 32-32 32H32c-17.7 0-32-14.3-32-32s14.3-32 32-32z"/></svg>',
  'mosque': '<svg class="ico" viewBox="0 0 640 512" fill="currentColor" aria-hidden="true"><path d="M400 0c5 0 9.8 2.4 12.8 6.4c34.7 46.3 78.1 74.9 133.5 111.5l0 0 0 0c5.2 3.4 10.5 7 16 10.6c28.9 19.2 45.7 51.7 45.7 86.1c0 28.6-11.3 54.5-29.8 73.4H221.8c-18.4-19-29.8-44.9-29.8-73.4c0-34.4 16.7-66.9 45.7-86.1c5.4-3.6 10.8-7.1 16-10.6l0 0 0 0C309.1 81.3 352.5 52.7 387.2 6.4c3-4 7.8-6.4 12.8-6.4zM288 512V440c0-13.3-10.7-24-24-24s-24 10.7-24 24v72H192c-17.7 0-32-14.3-32-32V352c0-17.7 14.3-32 32-32H608c17.7 0 32 14.3 32 32V480c0 17.7-14.3 32-32 32H560V440c0-13.3-10.7-24-24-24s-24 10.7-24 24v72H448V454c0-19-8.4-37-23-49.2L400 384l-25 20.8C360.4 417 352 435 352 454v58H288zM70.4 5.2c5.7-4.3 13.5-4.3 19.2 0l16 12C139.8 42.9 160 83.2 160 126v2H0v-2C0 83.2 20.2 42.9 54.4 17.2l16-12zM0 160H160V296.6c-19.1 11.1-32 31.7-32 55.4V480c0 9.6 2.1 18.6 5.8 26.8c-6.6 3.4-14 5.2-21.8 5.2H48c-26.5 0-48-21.5-48-48V176 160z"/></svg>',
  'landmark': '<svg class="ico" viewBox="0 0 512 512" fill="currentColor" aria-hidden="true"><path d="M240.1 4.2c9.8-5.6 21.9-5.6 31.8 0l171.8 98.1L448 104l0 .9 47.9 27.4c12.6 7.2 18.8 22 15.1 36s-16.4 23.8-30.9 23.8H32c-14.5 0-27.2-9.8-30.9-23.8s2.5-28.8 15.1-36L64 104.9V104l4.4-1.6L240.1 4.2zM64 224h64V416h40V224h64V416h48V224h64V416h40V224h64V420.3c.6 .3 1.2 .7 1.8 1.1l48 32c11.7 7.8 17 22.4 12.9 35.9S494.1 512 480 512H32c-14.1 0-26.5-9.2-30.6-22.7s1.1-28.1 12.9-35.9l48-32c.6-.4 1.2-.7 1.8-1.1V224z"/></svg>',
  'tree': '<svg class="ico" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true"><path d="M210.6 5.9L62 169.4c-3.9 4.2-6 9.8-6 15.5C56 197.7 66.3 208 79.1 208H104L30.6 281.4c-4.2 4.2-6.6 10-6.6 16C24 309.9 34.1 320 46.6 320H80L5.4 409.5C1.9 413.7 0 419 0 424.5c0 13 10.5 23.5 23.5 23.5H192v32c0 17.7 14.3 32 32 32s32-14.3 32-32V448H424.5c13 0 23.5-10.5 23.5-23.5c0-5.5-1.9-10.8-5.4-15L368 320h33.4c12.5 0 22.6-10.1 22.6-22.6c0-6-2.4-11.8-6.6-16L344 208h24.9c12.7 0 23.1-10.3 23.1-23.1c0-5.7-2.1-11.3-6-15.5L237.4 5.9C234 2.1 229.1 0 224 0s-10 2.1-13.4 5.9z"/></svg>',
  'umbrella-beach': '<svg class="ico" viewBox="0 0 576 512" fill="currentColor" aria-hidden="true"><path d="M346.3 271.8l-60.1-21.9L214 448H32c-17.7 0-32 14.3-32 32s14.3 32 32 32H544c17.7 0 32-14.3 32-32s-14.3-32-32-32H282.1l64.1-176.2zm121.1-.2l-3.3 9.1 67.7 24.6c18.1 6.6 38-4.2 39.6-23.4c6.5-78.5-23.9-155.5-80.8-208.5c2 8 3.2 16.3 3.4 24.8l.2 6c1.8 57-7.3 113.8-26.8 167.4zM462 99.1c-1.1-34.4-22.5-64.8-54.4-77.4c-.9-.4-1.9-.7-2.8-1.1c-33-11.7-69.8-2.4-93.1 23.8l-4 4.5C272.4 88.3 245 134.2 226.8 184l-3.3 9.1L434 269.7l3.3-9.1c18.1-49.8 26.6-102.5 24.9-155.5l-.2-6zM107.2 112.9c-11.1 15.7-2.8 36.8 15.3 43.4l71 25.8 3.3-9.1c19.5-53.6 49.1-103 87.1-145.5l4-4.5c6.2-6.9 13.1-13 20.5-18.2c-79.6 2.5-154.7 42.2-201.2 108z"/></svg>',
  'trophy': '<svg class="ico" viewBox="0 0 576 512" fill="currentColor" aria-hidden="true"><path d="M400 0H176c-26.5 0-48.1 21.8-47.1 48.2c.2 5.3 .4 10.6 .7 15.8H24C10.7 64 0 74.7 0 88c0 92.6 33.5 157 78.5 200.7c44.3 43.1 98.3 64.8 138.1 75.8c23.4 6.5 39.4 26 39.4 45.6c0 20.9-17 37.9-37.9 37.9H192c-17.7 0-32 14.3-32 32s14.3 32 32 32H384c17.7 0 32-14.3 32-32s-14.3-32-32-32H357.9C337 448 320 431 320 410.1c0-19.6 15.9-39.2 39.4-45.6c39.9-11 93.9-32.7 138.2-75.8C542.5 245 576 180.6 576 88c0-13.3-10.7-24-24-24H446.4c.3-5.2 .5-10.4 .7-15.8C448.1 21.8 426.5 0 400 0zM48.9 112h84.4c9.1 90.1 29.2 150.3 51.9 190.6c-24.9-11-50.8-26.5-73.2-48.3c-32-31.1-58-76-63-142.3zM464.1 254.3c-22.4 21.8-48.3 37.3-73.2 48.3c22.7-40.3 42.8-100.5 51.9-190.6h84.4c-5.1 66.3-31.1 111.2-63 142.3z"/></svg>',
  'hotel': '<svg class="ico" viewBox="0 0 512 512" fill="currentColor" aria-hidden="true"><path d="M0 32C0 14.3 14.3 0 32 0H480c17.7 0 32 14.3 32 32s-14.3 32-32 32V448c17.7 0 32 14.3 32 32s-14.3 32-32 32H304V464c0-26.5-21.5-48-48-48s-48 21.5-48 48v48H32c-17.7 0-32-14.3-32-32s14.3-32 32-32V64C14.3 64 0 49.7 0 32zm96 80v32c0 8.8 7.2 16 16 16h32c8.8 0 16-7.2 16-16V112c0-8.8-7.2-16-16-16H112c-8.8 0-16 7.2-16 16zM240 96c-8.8 0-16 7.2-16 16v32c0 8.8 7.2 16 16 16h32c8.8 0 16-7.2 16-16V112c0-8.8-7.2-16-16-16H240zm112 16v32c0 8.8 7.2 16 16 16h32c8.8 0 16-7.2 16-16V112c0-8.8-7.2-16-16-16H368c-8.8 0-16 7.2-16 16zM112 192c-8.8 0-16 7.2-16 16v32c0 8.8 7.2 16 16 16h32c8.8 0 16-7.2 16-16V208c0-8.8-7.2-16-16-16H112zm112 16v32c0 8.8 7.2 16 16 16h32c8.8 0 16-7.2 16-16V208c0-8.8-7.2-16-16-16H240c-8.8 0-16 7.2-16 16zm144-16c-8.8 0-16 7.2-16 16v32c0 8.8 7.2 16 16 16h32c8.8 0 16-7.2 16-16V208c0-8.8-7.2-16-16-16H368zM328 384c13.3 0 24.3-10.9 21-23.8c-10.6-41.5-48.2-72.2-93-72.2s-82.5 30.7-93 72.2c-3.3 12.8 7.8 23.8 21 23.8H328z"/></svg>',
  'film': '<svg class="ico" viewBox="0 0 512 512" fill="currentColor" aria-hidden="true"><path d="M0 96C0 60.7 28.7 32 64 32H448c35.3 0 64 28.7 64 64V416c0 35.3-28.7 64-64 64H64c-35.3 0-64-28.7-64-64V96zM48 368v32c0 8.8 7.2 16 16 16H96c8.8 0 16-7.2 16-16V368c0-8.8-7.2-16-16-16H64c-8.8 0-16 7.2-16 16zm368-16c-8.8 0-16 7.2-16 16v32c0 8.8 7.2 16 16 16h32c8.8 0 16-7.2 16-16V368c0-8.8-7.2-16-16-16H416zM48 240v32c0 8.8 7.2 16 16 16H96c8.8 0 16-7.2 16-16V240c0-8.8-7.2-16-16-16H64c-8.8 0-16 7.2-16 16zm368-16c-8.8 0-16 7.2-16 16v32c0 8.8 7.2 16 16 16h32c8.8 0 16-7.2 16-16V240c0-8.8-7.2-16-16-16H416zM48 112v32c0 8.8 7.2 16 16 16H96c8.8 0 16-7.2 16-16V112c0-8.8-7.2-16-16-16H64c-8.8 0-16 7.2-16 16zM416 96c-8.8 0-16 7.2-16 16v32c0 8.8 7.2 16 16 16h32c8.8 0 16-7.2 16-16V112c0-8.8-7.2-16-16-16H416zM160 128v64c0 17.7 14.3 32 32 32H320c17.7 0 32-14.3 32-32V128c0-17.7-14.3-32-32-32H192c-17.7 0-32 14.3-32 32zm32 160c-17.7 0-32 14.3-32 32v64c0 17.7 14.3 32 32 32H320c17.7 0 32-14.3 32-32V320c0-17.7-14.3-32-32-32H192z"/></svg>',
  'cookie-bite': '<svg class="ico" viewBox="0 0 512 512" fill="currentColor" aria-hidden="true"><path d="M257.5 27.6c-.8-5.4-4.9-9.8-10.3-10.6c-22.1-3.1-44.6 .9-64.4 11.4l-74 39.5C89.1 78.4 73.2 94.9 63.4 115L26.7 190.6c-9.8 20.1-13 42.9-9.1 64.9l14.5 82.8c3.9 22.1 14.6 42.3 30.7 57.9l60.3 58.4c16.1 15.6 36.6 25.6 58.7 28.7l83 11.7c22.1 3.1 44.6-.9 64.4-11.4l74-39.5c19.7-10.5 35.6-27 45.4-47.2l36.7-75.5c9.8-20.1 13-42.9 9.1-64.9c-.9-5.3-5.3-9.3-10.6-10.1c-51.5-8.2-92.8-47.1-104.5-97.4c-1.8-7.6-8-13.4-15.7-14.6c-54.6-8.7-97.7-52-106.2-106.8zM208 144a32 32 0 1 1 0 64 32 32 0 1 1 0-64zM144 336a32 32 0 1 1 64 0 32 32 0 1 1 -64 0zm224-64a32 32 0 1 1 0 64 32 32 0 1 1 0-64z"/></svg>',
  'sun': '<svg class="ico" viewBox="0 0 512 512" fill="currentColor" aria-hidden="true"><path d="M361.5 1.2c5 2.1 8.6 6.6 9.6 11.9L391 121l107.9 19.8c5.3 1 9.8 4.6 11.9 9.6s1.5 10.7-1.6 15.2L446.9 256l62.3 90.3c3.1 4.5 3.7 10.2 1.6 15.2s-6.6 8.6-11.9 9.6L391 391 371.1 498.9c-1 5.3-4.6 9.8-9.6 11.9s-10.7 1.5-15.2-1.6L256 446.9l-90.3 62.3c-4.5 3.1-10.2 3.7-15.2 1.6s-8.6-6.6-9.6-11.9L121 391 13.1 371.1c-5.3-1-9.8-4.6-11.9-9.6s-1.5-10.7 1.6-15.2L65.1 256 2.8 165.7c-3.1-4.5-3.7-10.2-1.6-15.2s6.6-8.6 11.9-9.6L121 121 140.9 13.1c1-5.3 4.6-9.8 9.6-11.9s10.7-1.5 15.2 1.6L256 65.1 346.3 2.8c4.5-3.1 10.2-3.7 15.2-1.6zM160 256a96 96 0 1 1 192 0 96 96 0 1 1 -192 0zm224 0a128 128 0 1 0 -256 0 128 128 0 1 0 256 0z"/></svg>',
  'store': '<svg class="ico" viewBox="0 0 576 512" fill="currentColor" aria-hidden="true"><path d="M547.6 103.8L490.3 13.1C485.2 5 476.1 0 466.4 0H109.6C99.9 0 90.8 5 85.7 13.1L28.3 103.8c-29.6 46.8-3.4 111.9 51.9 119.4c4 .5 8.1 .8 12.1 .8c26.1 0 49.3-11.4 65.2-29c15.9 17.6 39.1 29 65.2 29c26.1 0 49.3-11.4 65.2-29c15.9 17.6 39.1 29 65.2 29c26.2 0 49.3-11.4 65.2-29c16 17.6 39.1 29 65.2 29c4.1 0 8.1-.3 12.1-.8c55.5-7.4 81.8-72.5 52.1-119.4zM499.7 254.9l-.1 0c-5.3 .7-10.7 1.1-16.2 1.1c-12.4 0-24.3-1.9-35.4-5.3V384H128V250.6c-11.2 3.5-23.2 5.4-35.6 5.4c-5.5 0-11-.4-16.3-1.1l-.1 0c-4.1-.6-8.1-1.3-12-2.3V384v64c0 35.3 28.7 64 64 64H448c35.3 0 64-28.7 64-64V384 252.6c-4 1-8 1.8-12.3 2.3z"/></svg>',
  'square-parking': '<svg class="ico" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true"><path d="M64 32C28.7 32 0 60.7 0 96V416c0 35.3 28.7 64 64 64H384c35.3 0 64-28.7 64-64V96c0-35.3-28.7-64-64-64H64zM192 256h48c17.7 0 32-14.3 32-32s-14.3-32-32-32H192v64zm48 64H192v32c0 17.7-14.3 32-32 32s-32-14.3-32-32V288 168c0-22.1 17.9-40 40-40h72c53 0 96 43 96 96s-43 96-96 96z"/></svg>'
};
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
        hero_sub: "مشوارك في مدينة البحر والتاريخ يبدأ من هنا",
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
        hero_sub: "Your journey in the city of sea and history starts here",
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
        { id: 'food', n: 'مطاعم', nEn: 'Restaurants', i: 'utensils' },
        { id: 'cafe', n: 'كافيهات', nEn: 'Cafes', i: 'mug-saucer' },
        { id: 'worship', n: 'عبادة', nEn: 'Worship', i: 'mosque' },
        { id: 'historic', n: 'آثار', nEn: 'Historic', i: 'landmark' },
        { id: 'parks', n: 'حدائق', nEn: 'Parks', i: 'tree' },
        { id: 'beach', n: 'شواطئ', nEn: 'Beaches', i: 'umbrella-beach' },
        { id: 'clubs', n: 'نوادي', nEn: 'Clubs', i: 'trophy' },
        { id: 'hotels', n: 'فنادق', nEn: 'Hotels', i: 'hotel' },
        { id: 'cinemas', n: 'سينمات', nEn: 'Cinemas', i: 'film' },
        { id: 'mix', n: 'مطعم و كافية', nEn: 'restaurant&cafe', i: 'utensils' },
        { id: 'sweet', n: ' حلويات ', nEn: 'sweet', i: 'cookie-bite' },
        { id: 'Resorts', n: ' القرى السياحية ', nEn: 'Resorts', i: 'sun' },
        { id: 'shoping', n: ' تسوق  ', nEn: 'shoping', i: 'store' },
        { id: 'garage', n: ' جراجات  ', nEn: 'garage', i: 'square-parking' },
    ];
    document.getElementById('explore-page').innerHTML = `
        <div style="padding: 15px;">
            <input type="text" id="mainSearchInput" placeholder="${translations[currentLang].searchPl}"
                   onkeyup="exploreLiveSearch(this.value)"
                   style="width: 100%; padding: 15px; border-radius: 30px; border: 2px solid #0077b6; margin-bottom: 20px;">
            <div id="searchSuggestions" style="display:none; background:white; border-radius:15px; box-shadow:0 5px 15px rgba(0,0,0,0.2); margin-bottom:20px; max-height:200px; overflow-y:auto;"></div>
            <div class="categories-grid" style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
                ${cats.map(c => `<div class="category-card" onclick="renderItemsList('${currentLang === 'ar' ? c.n : c.nEn}', allData['${c.id}'])" style="background:#f0f8ff; padding:20px; border-radius:15px; text-align:center; cursor:pointer;">
                    <h2 style="color:#0077b6;">${ICON_SVGS[c.i] || ""}</h2><p>${currentLang === 'ar' ? c.n : c.nEn}</p>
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