                                                      //logica mapa
 
 
 function initMap() {

    const peluqueriaCoords = [37.3549806, -6.052868];
    const peluqueriaNombre = "La Dama";

                                                 //  Inicializa Mapa
    const map = L.map('map').setView(peluqueriaCoords, 15);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

                                                //  Marcador de Destino
    L.marker(peluqueriaCoords).addTo(map)
     .bindPopup(`<b>${peluqueriaNombre}</b><br>c/Nóvel,5`)
     .openPopup();
                                                   // Control de Ruta
const control = L.Routing.control({
    waypoints: [
        null,
        L.latLng(peluqueriaCoords[0], peluqueriaCoords[1])
    ],
    router: L.Routing.osrmv1({
        serviceUrl: `https://router.project-osrm.org/route/v1`,
        language: 'es'
    }),
    routeWhileDragging: false,
    show: false, 
    lineOptions: {
        styles: [{color: '#77dd77', opacity: 0.8, weight: 6}]
    },
    createMarker: function() { return null; }
}).addTo(map);
                                     //  Funcion para codificar (Convertir texto a coordenadas)
    function geocodeAddress(address) {
        const geocoder = L.Control.Geocoder.nominatim();
        
        geocoder.geocode(address, function(results) {
            if (results.length > 0) {
                const startCoords = results[0].center;
                                 // Establece los puntos de ruta: Origen (usuario) ------- Destino (peluquería)
                control.setWaypoints([
                    L.latLng(startCoords.lat, startCoords.lng),
                    L.latLng(peluqueriaCoords[0], peluqueriaCoords[1])
                ]);
                                              // Añade marcador de inicio
                L.marker(startCoords).addTo(map).bindPopup("Tu ubicación: " + address).openPopup();
                                      // Centra el mapa para ver toda la ruta
                map.fitBounds(L.latLngBounds(startCoords, peluqueriaCoords), { padding: [50, 50] });
                
            } else {
                alert("No se encontró la dirección. Intenta ser más específico.");
            }
        });
    }
                                   //  Evento boton calcular ruta manual
    document.getElementById('btn-calculate-route').addEventListener('click', function() {
        const address = document.getElementById('origin-input').value;
        if (address) {
            geocodeAddress(address);
        } else {
            alert("Por favor, introduce una dirección de origen.");
        }
    });
                                // Permite pulsar "Enter" en el input para buscar
    document.getElementById('origin-input').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            document.getElementById('btn-calculate-route').click();
        }
    });
                                     //  Evento boton mi ubicacion (GPS)
    document.getElementById('btn-my-location').addEventListener('click', function() {
        if (navigator.geolocation) {
                               // Cambia texto del botón mientras carga
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Buscando...';
            
            navigator.geolocation.getCurrentPosition(function(position) {
                const userLat = position.coords.latitude;
                const userLng = position.coords.longitude;

                                            // Establecer ruta
                control.setWaypoints([
                    L.latLng(userLat, userLng),
                    L.latLng(peluqueriaCoords[0], peluqueriaCoords[1])
                ]);

                                             // Ajusta la vista
                map.fitBounds(L.latLngBounds([userLat, userLng], peluqueriaCoords), { padding: [50, 50] });
                
                                            // Restaura el botón
                document.getElementById('btn-my-location').innerHTML = '<i class="fas fa-crosshairs"></i> Usar mi ubicación actual';
            }, function() {
                alert("No se pudo obtener tu ubicación. Verifica los permisos del navegador.");
                document.getElementById('btn-my-location').innerHTML = '<i class="fas fa-crosshairs"></i> Usar mi ubicación actual';
            });
        } else {
            alert("Tu navegador no soporta geolocalización.");
        }
    });
}
if (document.getElementById('map')) {
    initMap();
}