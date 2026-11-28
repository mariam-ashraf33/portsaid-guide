const map = L.map('story-map').setView([31.256, 32.290], 13);
L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png').addTo(map);
// إضافة علامات مميزة لكل نقطة في الرحلة
Object.keys(journey).forEach(key => {
    L.circleMarker(journey[key].coords, {
        radius: 8,
        fillColor: "#0077b6",
        color: "#fff",
        weight: 2,
        fillOpacity: 0.8
    }).addTo(map);
});
// تعريف إحداثيات الرحلة
const journey = {
    fish_market: { coords: [31.2568, 32.2917], zoom: 17 },
    ferry: { coords: [31.2611, 32.3061], zoom: 17 },
    // الإضافات الجديدة
    corniche: { coords: [31.2650, 32.3020], zoom: 16 }, // ممشى الكورنيش
    train_station: { coords: [31.2625, 32.2895], zoom: 17 }, // محطة القطار
    obelisk: { coords: [31.2618, 32.3005], zoom: 18 }, // ساحة الشهداء (المسلة)
    ferial: { coords: [31.2645, 32.3108], zoom: 17 }, // حديقة فريال
    rowing_club: { coords: [31.2605, 32.3125], zoom: 17 } // نادي التجديف
};

// مراقبة الـ Scroll
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('.step');
    sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        // إذا كانت الفقرة في منتصف الشاشة تقريباً
        if (rect.top >= 0 && rect.top <= window.innerHeight / 2) {
            const placeKey = section.getAttribute('data-place');
            const target = journey[placeKey];
            
            // تحريك الخريطة بنعومة للمكان الجديد
            map.flyTo(target.coords, target.zoom, {
                animate: true,
                duration: 1.5
            });
        }
    });
});
