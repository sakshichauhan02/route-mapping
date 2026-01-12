// Predefined cities with details
const cityInfo = [
  {
    name: "Delhi",
    lat: 28.6139,
    lng: 77.2090,
    distance: "250 km",
    duration: "5 hrs"
  },
  {
    name: "Mumbai",
    lat: 19.0760,
    lng: 72.8777,
    distance: "1400 km",
    duration: "20 hrs"
  },
  {
    name: "Jaipur",
    lat: 26.9124,
    lng: 75.7873,
    distance: "300 km",
    duration: "6 hrs"
  },
  // Add more cities as needed...
];

let map;
let userMarker;
let routeLine;
let userCoords = null;
let latestRouteData = null;

// Initialize Leaflet map
function initMap() {
  map = L.map('map').setView([20.5937, 78.9629], 5); // Centered on India

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map);
}

// Get User Location
document.getElementById('locBtn').addEventListener('click', () => {
  navigator.geolocation.getCurrentPosition(position => {
    userCoords = [position.coords.latitude, position.coords.longitude];

    if (userMarker) map.removeLayer(userMarker);

    userMarker = L.marker(userCoords).addTo(map).bindPopup("Your Location").openPopup();
    map.setView(userCoords, 10);
  }, () => {
    alert("Unable to access location");
  });
});

// Plan Route Button
document.getElementById('routeBtn').addEventListener('click', () => {
  const dest = document.getElementById('destInput').value.trim().toLowerCase();
  const match = cityInfo.find(city => city.name.toLowerCase() === dest);

  if (!match) {
    alert("Destination not found in predefined cities.");
    return;
  }

  if (!userCoords) {
    alert("Please allow location access first.");
    return;
  }

  if (routeLine) map.removeLayer(routeLine);

  routeLine = L.polyline([userCoords, [match.lat, match.lng]], {
    color: 'blue',
    weight: 5
  }).addTo(map);

  map.fitBounds(routeLine.getBounds());

  latestRouteData = {
    city: match.name,
    lat: match.lat,
    lng: match.lng,
    distance: match.distance,
    duration: match.duration,
    timeSaved: new Date().toISOString()
  };

  alert(`Route to ${match.name} planned!`);
});

// Save Route Button
document.getElementById('saveRouteBtn').addEventListener('click', () => {
  if (!latestRouteData) {
    alert("No route planned to save!");
    return;
  }

  localStorage.setItem("savedRoute", JSON.stringify(latestRouteData));
  alert("Route saved successfully!");
});

// Initialize map on page load
document.addEventListener('DOMContentLoaded', initMap);
