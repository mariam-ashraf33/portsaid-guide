/* ============ إعدادات الخريطة ============ */
const map = L.map("map").setView([31.256, 32.290], 13);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "© OpenStreetMap"
}).addTo(map);

let routeControl = null;
let userLocation = null;

/* ============ 1. جلب موقع السائح الحالي (البداية) ============ */
map.locate({setView: true, maxZoom: 10});

map.on('locationfound', function(e) {
    userLocation = e.latlng;
    console.log("تم تحديد موقع السائح:", userLocation);
    
    // إضافة ماركر للسائح
    L.circleMarker(userLocation, {radius: 8, color: 'blue', fillColor: '#007bff', fillOpacity: 1}).addTo(map)
      .bindPopup("أنت هنا الآن").openPopup();

    // تشغيل الروت التلقائي بعد إيجاد الموقع
    drawAutoRoute();
});

map.on('locationerror', function(e) {
    alert("يرجى تفعيل خدمة الموقع (GPS) لرسم المسار.");
});

/* ============ 2. وظيفة رسم المسار تلقائياً ============ */
function drawAutoRoute() {
    // جلب بيانات المطعم الذي تم الضغط عليه من الصفحة السابقة
    const targetData = localStorage.getItem('route_target');
    
    if (!targetData) {
        console.log("لا يوجد وجهة محددة.");
        return;
    }

    const target = JSON.parse(targetData);
    
    if (userLocation && target) {
        if (routeControl) map.removeControl(routeControl);

        // رسم المسار من موقع السائح (userLocation) إلى المطعم (target)
        routeControl = L.Routing.control({
            waypoints: [
                L.latLng(userLocation.lat, userLocation.lng), // البداية تلقائياً
                L.latLng(target.lat, target.lng)              // النهاية تلقائياً
            ],
            lineOptions: {
                styles: [{ color: '#0077b6', weight: 8 }]
            },
            addWaypoints: false, // لمنع السائح من تغيير المسار يدوياً
            routeWhileDragging: false,
            show: true 
        }).addTo(map);
        
        // مسح الهدف من الذاكرة حتى لا يظهر مرة أخرى عند إعادة تحميل الصفحة يدوياً
        localStorage.removeItem('route_target');
    }
}
