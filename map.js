const lat = 42.877685;
const lng = -8.544841;
const map = L.map('embedded-map').setView([lat, lng], 18);
let CartoDB_Voyager = L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
	attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
	subdomains: 'abcd',
	maxZoom: 20
}).addTo(map);
let marker = L.marker([lat, lng]).addTo(map)
    .bindPopup(`
        <a class="popup-text" href="${'https://www.google.com/maps/place/Moito+Ice+(Santiago+de+Compostela)/@42.8776829,-8.5447386,21z/data=!4m6!3m5!1s0xd2eff00312701d1:0xed5ed93f1a1ce5fc!8m2!3d42.8776796!4d-8.544843!16s%2Fg%2F11yzzmq4kj?entry=ttu&g_ep=EgoyMDI2MDcxMy4wIKXMDSoASAFQAw%3D%3D'}"target="_blank" rel="noopener noreferrer" style="text-decoration: none; color: #2f1915; font-weight: bold;">
            Moito Ice Frozen Yogurt
        </a>
    `)
    .openPopup();
window.addEventListener('load', () => {
    map.invalidateSize();
});