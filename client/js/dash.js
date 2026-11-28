
let dashMap;
let markersLayer = L.layerGroup(); 
let routeControl = null;
let userLocation = null;
let categoryChart;

const categoryConfig = {
  food:     { label: 'مطاعم', icon: '🍔', color: '#e63946' },      
  cafe:     { label: 'كافيهات', icon: '☕', color: '#fb8500' },  
  parks:    { label: 'حدائق', icon: '🌳', color: '#2a9d8f' },     
  beach:    { label: 'شواطئ', icon: '🏖️', color: '#0077b6' },     
  garage:   { label: 'جراجات', icon: '🚗', color: '#64748b' },    
  worship:  { label: 'أماكن دينية', icon: '🕌', color: '#8b5cf6' }, 
  historic: { label: 'أماكن أثرية', icon: '🏛️', color: '#8d6e63' },   
  clubs:    { label: 'نوادي بورسعيد', icon: '🏆', color: '#00b4d8' },    
  hotels:   { label: 'فنادق', icon: '🏨', color: '#4361ee' },    
  cinemas:  { label: 'سينما', icon: '🎬', color: '#3d348b' },     
  mix:      { label: 'مطعم وكافية', icon: '☕🍔', color: '#ffbe0b' },   
  sweet:    { label: 'حلويات', icon: '🍪', color: '#ff99c8' },    
  shoping:  { label: 'تسوق', icon: '🏬', color: '#f15bb5' },
  Resorts:  { label: 'القرى السياحية', icon: '☀️🏠', color: '#72efdd' }, 
};



function startDash() {
    // تهيئة الخريطة
    dashMap = L.map('map-dash').setView([31.262, 32.301], 14);
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png').addTo(dashMap);
    markersLayer.addTo(dashMap);

    // --- محرك تحديد الموقع ---
    dashMap.locate({setView: true, maxZoom: 15, watch: false});

    dashMap.on('locationfound', (e) => {
        userLocation = e.latlng;
        // إضافة ماركر لموقعك الحالي
        L.marker(e.latlng, {
            icon: L.divIcon({
                html: '<div style="background:#007bff; width:15px; height:15px; border-radius:50%; border:2px solid white;"></div>',
                className: ''
            })
        }).addTo(dashMap).bindPopup("أنت هنا الآن");
    });

    dashMap.on('locationerror', () => {
        alert("لم نتمكن من تحديد موقعك. يرجى تفعيل الـ GPS والسماح للمتصفح بالوصول للموقع.");
    });

    // تشغيل الرسم البياني والبيانات
    initChart();
    updateMapDisplay(); 

    dashMap.on('moveend', updateSpatialStats);
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startDash);
} else {
    startDash();
}

// 2. دالة تحديث الخريطة بناءً على الفلتر
function updateMapDisplay() {
    const selectedFilter = document.getElementById('categoryFilter').value;
    markersLayer.clearLayers(); 

    Object.keys(allData).forEach(key => {
        if (selectedFilter === 'all' || selectedFilter === key) {
            const config = categoryConfig[key] || { label: 'أخرى', icon: '📍', color: '#666' };
            
            allData[key].forEach(place => {
                place.branches.forEach(branch => {
                    const marker = L.marker([branch.lat, branch.lng], {
                        icon: L.divIcon({
                            className: '',
                            html: `<div style='background-color:${config.color};' class='marker-pin'><div>${config.icon}</div></div>`,
                            iconSize: [30, 42],
                            iconAnchor: [15, 42]
                        })
                    });

                    // بوب أب يحتوي على زر "ارسم المسار"
                    const popupContent = `
                        <div style="text-align:center; font-family:'Cairo'; min-width:150px;">
                            <b style="font-size:16px;">${place.name}</b><br>
                            <span style="color:gray;">${config.label}</span><br>
                            <button onclick="calculateRoute(${branch.lat}, ${branch.lng}, '${place.name}')" 
                                    style="margin-top:10px; background:#0077b6; color:white; border:none; padding:8px 15px; border-radius:20px; cursor:pointer; width:100%; font-weight:bold;">
                                🚗 اذهب الآن
                            </button>
                        </div>
                    `;
                    
                    marker.bindPopup(popupContent);
                    markersLayer.addLayer(marker);
                });
            });
        }
    });
    updateSpatialStats();
}

// 3. الدالة المسؤولة عن الرسم والسجل (تأكدي من وجود مكتبة Routing في HTML)
function calculateRoute(destLat, destLng, placeName) {
    if (!userLocation) {
        alert("جاري تحديد موقعك... يرجى المحاولة بعد لحظات.");
        dashMap.locate({setView: true});
        return;
    }

    // أ- مسح المسار القديم إن وجد
    if (routeControl) {
        dashMap.removeControl(routeControl);
    }

    // ب- رسم المسار الجديد
    routeControl = L.Routing.control({
        waypoints: [
            L.latLng(userLocation.lat, userLocation.lng),
            L.latLng(destLat, destLng)
        ],
        lineOptions: { styles: [{ color: '#0077b6', weight: 6, opacity: 0.8 }] },
        createMarker: function() { return null; }, // لعدم تكرار الماركرز على البداية والنهاية
        addWaypoints: false,
        routeWhileDragging: false,
        show: true
    }).addTo(dashMap);

    // ج- التسجيل في السجل (LocalStorage)
    addToHistory(placeName);
    
    // إغلاق البوب أب لبدء الملاحة
    dashMap.closePopup();
}

// 4. دالة إضافة المكان للسجل
function addToHistory(placeName) {
    const user = JSON.parse(localStorage.getItem("currentUser"));
    if (user) {
        // التخزين بيتم بناءً على اسم المستخدم اللي دخل
        const key = `history_records_${user.name}`;
        let history = JSON.parse(localStorage.getItem(key)) || [];
        
        if (!history.includes(placeName)) {
            history.push(placeName);
            localStorage.setItem(key, JSON.stringify(history));
        }
    }
}

// 5. العداد والإحصائيات
function updateSpatialStats() {
    let count = 0;
    const bounds = dashMap.getBounds();
    markersLayer.eachLayer(marker => {
        if (bounds.contains(marker.getLatLng())) count++;
    });
    const el = document.getElementById('visible-count');
    if (el) el.innerText = count;
}

// 6. الرسم البياني
function initChart() {
    const canvas = document.getElementById('categoryChart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const labels = Object.keys(categoryConfig).map(k => categoryConfig[k].label);
    const dataValues = Object.keys(categoryConfig).map(k => allData[k] ? allData[k].length : 0);
    const colors = Object.keys(categoryConfig).map(k => categoryConfig[k].color);

    categoryChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{ data: dataValues, backgroundColor: colors }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'bottom', labels: { font: { family: 'Cairo' } } } }
        }
    });
}
