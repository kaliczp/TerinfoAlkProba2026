alert("A JavaScript működik!");
document.body.innerHTML +=
    "<h1 style='color:green'>A SmartTour JavaScript működik!</h1>";
// Térkép létrehozása
const map = L.map('map').setView([47.1625, 19.5033], 7);

// OpenStreetMap térképréteg

// Normál térkép
const normalMap = L.tileLayer(
    'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
    {
        attribution: 'Tiles &copy; Esri',
        maxZoom: 19
    }
);

// Műholdnézet
const satelliteMap = L.tileLayer(
    'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    {
        attribution: 'Tiles &copy; Esri, Maxar, Earthstar Geographics',
        maxZoom: 19
    }
);

// Domborzati térkép
const terrainMap = L.tileLayer(
    'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',
    {
        attribution: 'Tiles &copy; Esri',
        maxZoom: 19
    }
);

// Alapértelmezett nézet
normalMap.addTo(map);

// Nézetek közötti váltás
const baseMaps = {
    "🗺️ Normál térkép": normalMap,
    "🛰️ Műholdnézet": satelliteMap,
    "⛰️ Domborzati térkép": terrainMap
};

L.control.layers(baseMaps).addTo(map);


// Kirándulóhelyek
const places = [
    {
        name: "Budapest",
        lat: 47.5072,
        lng: 19.0456,
        description: "Magyarország fővárosa, számos látnivalóval."
    },
    {
        name: "Szeged",
        lat: 46.2530,
        lng: 20.1414,
        description: "A napfény városa, gyönyörű belvárossal."
    },
    {
        name: "Győr",
        lat: 47.6875,
        lng: 17.6504,
        description: "Barokk belvárosáról híres város."
    },
    {
        name: "Balatonfüred",
        lat: 46.9062,
        lng: 17.8950,
        description: "A Balaton egyik legnépszerűbb üdülővárosa."
    },
    {
        name: "Esztergom",
        lat: 47.7981,
        lng: 18.7356,
        description: "Híres bazilikájáról és történelmi múltjáról."
    }
];

// Jelölők létrehozása
places.forEach(place => {

    const marker = L.marker([place.lat, place.lng])
        .addTo(map);

    marker.bindPopup(`
        <h3>${place.name}</h3>
        <p>${place.description}</p>
        <small>
            Koordináták: ${place.lat}, ${place.lng}
        </small>
    `);

    marker.on('click', () => {
        document.getElementById('info').innerHTML =
            `<strong>${place.name}</strong><br>
            ${place.description}`;
    });
});

// Helyszín megjelenítése
function showPlace(lat, lng) {

    map.setView([lat, lng], 12);

    L.popup()
        .setLatLng([lat, lng])
        .setContent("📍 Kiválasztott helyszín!")
        .openOn(map);

    document.getElementById('info').innerHTML =
        `Kiválasztott helyszín:<br>
        Szélesség: ${lat}<br>
        Hosszúság: ${lng}`;
}

// Saját helyszín hozzáadása térképkattintással
map.on('click', function(e) {

    const lat = e.latlng.lat.toFixed(5);
    const lng = e.latlng.lng.toFixed(5);

    const marker = L.marker([lat, lng]).addTo(map);

    marker.bindPopup(`
        <h3>Saját helyszín</h3>
        <p>Általad kiválasztott pont.</p>
        <p>${lat}, ${lng}</p>
    `).openPopup();

    document.getElementById('info').innerHTML =
        `Új helyszín hozzáadva!<br>
        Szélesség: ${lat}<br>
        Hosszúság: ${lng}`;
});

// Keresés
document.getElementById('search').addEventListener('input', function() {

    const searchText = this.value.toLowerCase();

    const buttons = document.querySelectorAll('#places button');

    buttons.forEach(button => {

        button.style.display =
            button.textContent.toLowerCase().includes(searchText)
            ? 'block'
            : 'none';

    });

});

// Térkép visszaállítása
function resetMap() {

    map.setView([47.1625, 19.5033], 7);

    document.getElementById('info').innerHTML =
        "Válassz ki egy helyszínt a térképen!";
}
