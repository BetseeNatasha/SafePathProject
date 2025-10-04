// Initialize map centered at India
const map = L.map('map').setView([13.0827, 80.2707], 6); // Chennai view

// Add OpenStreetMap tiles
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// Example locations with [lat, lng]
const locations = {
    // Bangalore
    "Bangalore City Railway Station": [12.9784, 77.5717],
    "MG Road": [12.9754, 77.6051],
    "Koramangala": [12.9352, 77.6245],

    // Chennai
    "Chennai Central": [13.0827, 80.2707],
    "T Nagar": [13.0667, 80.2376],
    "Guindy": [13.0140, 80.2046]
};

let control = null; // To store routing control

function calculateRoute() {
    const startName = document.getElementById('start').value.trim();
    const endName = document.getElementById('end').value.trim();

    if (!(startName in locations) || !(endName in locations)) {
        alert("Please enter valid locations from the list: " + Object.keys(locations).join(", "));
        return;
    }

    const startCoord = locations[startName];
    const endCoord = locations[endName];

    // Remove previous route
    if (control) {
        map.removeControl(control);
    }

    // Create actual road route
    control = L.Routing.control({
        waypoints: [
            L.latLng(startCoord[0], startCoord[1]),
            L.latLng(endCoord[0], endCoord[1])
        ],
        lineOptions: {
            styles: [{color: 'blue', weight: 5}]
        },
        routeWhileDragging: false,
        show: true,
        addWaypoints: false
    }).addTo(map);
}
