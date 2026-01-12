window.addEventListener('DOMContentLoaded', () => {
    const routeData = JSON.parse(localStorage.getItem('lastSavedRoute'));
  
    if (routeData) {
      document.getElementById('origin').textContent = `Lat: ${routeData.from.lat}, Lng: ${routeData.from.lng}`;
      document.getElementById('destination').textContent = routeData.destination || 'Not available';
      document.getElementById('distance').textContent = routeData.distance || 'Not available';
      document.getElementById('duration').textContent = routeData.time || 'Not available';
    } else {
      document.getElementById('origin').textContent = 'Not available';
      document.getElementById('destination').textContent = 'Not available';
      document.getElementById('distance').textContent = 'Not available';
      document.getElementById('duration').textContent = 'Not available';
    }
  });
  