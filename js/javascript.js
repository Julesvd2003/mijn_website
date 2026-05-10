
/*leaflet */

const mapElement = document.getElementById("map");

if(mapElement){
const map = L.map('map').setView([51.3137, 4.4350], 13);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

L.marker([51.3140, 4.4324])
    .addTo(map)
    .bindPopup('Hoofdzetel')
    .openPopup();
    
/*cirkel*/
// Cirkel toevoegen
L.circle([51.3140, 4.4324], {
    color: 'red',
    fillColor: '#f03',
    fillOpacity: 0.5,
    radius: 1000
}).addTo(map);

}

/* footer jaar */

const year = document.getElementById("year");

if(year){
    year.textContent = new Date().getFullYear();
}

