import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { getSeasonalPrice } from '../data/sitesData';

// ✅ FIX: Import marker icons directly
import icon from 'leaflet/dist/images/marker-icon.png';
import iconRetina from 'leaflet/dist/images/marker-icon-2x.png';
import shadow from 'leaflet/dist/images/marker-shadow.png';

// ✅ FIX: Set default icon properly
const DefaultIcon = L.icon({
  iconUrl: icon,
  iconRetinaUrl: iconRetina,
  shadowUrl: shadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

// ✅ Custom marker based on status
function createSiteIcon(status, type) {
  const colors = {
    available: '#22c55e',
    booked: '#ef4444',
    limited: '#eab308',
  };
  const icons = {
    Tent: '⛺',
    RV: '🚐',
    Cabin: '🏠',
  };
  const color = colors[status] || '#22c55e';
  const icon = icons[type] || '🏕️';

  return L.divIcon({
    className: 'custom-div-icon',
    html: `
      <div style="background-color: ${color}; width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; border: 3px solid white; box-shadow: 0 2px 10px rgba(0,0,0,0.3); font-size: 14px;">
        ${icon}
      </div>
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
  });
}

function CampgroundMap({ 
  sites, 
  center, 
  zoom, 
  height = '400px',
  onSiteSelect,
  selectedSite,
  filterType,
  campgroundName,
  campground,
  checkInDate,
  refreshKey,
}) {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef([]);

  const defaultCenter = center || [39.8283, -98.5795];
  const defaultZoom = zoom || 4;

  // Fix for map overlapping navbar
  useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = `
      .leaflet-control-container { z-index: 10 !important; }
      .leaflet-top, .leaflet-bottom { z-index: 10 !important; }
      .leaflet-popup { z-index: 20 !important; }
      .leaflet-tile-pane { z-index: 5 !important; }
      .leaflet-popup-content { min-width: 220px !important; max-width: 280px !important; }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  // Initialize map
  useEffect(() => {
    if (!mapInstanceRef.current && mapRef.current) {
      mapInstanceRef.current = L.map(mapRef.current, {
        zoomControl: false,
        attributionControl: true,
        closePopupOnClick: true,
      }).setView(defaultCenter, defaultZoom);

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19,
      }).addTo(mapInstanceRef.current);
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [defaultCenter, defaultZoom]);

  // Update markers
  useEffect(() => {
    if (!mapInstanceRef.current) return;

    console.log('🔄 Updating map markers... (refreshKey:', refreshKey, ')');

    markersRef.current.forEach(marker => marker.remove());
    markersRef.current = [];

    const filteredSites = filterType && filterType !== 'all'
      ? sites.filter(s => s.type?.toLowerCase() === filterType.toLowerCase())
      : sites;

    if (filteredSites && filteredSites.length > 0) {
      filteredSites.forEach((site) => {
        if (site.lat && site.lng) {
          // ✅ ✅ ✅ FIX: Use site's OWN price
          // Each site has its own price from the campground data
          const basePrice = site.basePrice || site.price || 50;
          
          let displayPrice;
          let seasonLabel = 'Standard';
          let priceNote = '';
          
          // If seasonal pricing is available and date is selected
          if (checkInDate && checkInDate.length > 0 && campground) {
            const seasonal = getSeasonalPrice(campground, checkInDate);
            displayPrice = Math.round(basePrice * seasonal.multiplier);
            seasonLabel = seasonal.label;
            priceNote = `(${seasonLabel} Season)`;
          } else {
            displayPrice = basePrice;
            priceNote = '';
          }

          // ✅ Debug log to verify each site's price
          console.log(`📍 ${site.name}: Base $${basePrice} → Display $${displayPrice}`);

          const siteParam = site.id ? `&site=${site.id}` : '';
          const dateParam = checkInDate ? `&checkIn=${checkInDate}` : '';
          const bookUrl = `/campground/${site.campgroundId || site.id}?${siteParam}${dateParam}`;

          const popupContent = `
            <div style="padding: 4px; font-family: system-ui, sans-serif; min-width: 220px;">
              <img src="${site.campgroundImage || site.image || 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=400&h=300&fit=crop'}" 
                   alt="${site.name}" 
                   style="width: 100%; height: 120px; object-fit: cover; border-radius: 8px; margin-bottom: 6px;" 
                   onerror="this.src='https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=400&h=300&fit=crop'"
              />
              <div style="display: flex; justify-content: space-between; align-items: start;">
                <div>
                  <h3 style="font-weight: 700; font-size: 15px; color: #111827; margin: 0;">${site.name}</h3>
                  <p style="font-size: 11px; color: #6b7280; margin: 2px 0;">${site.location || site.type || ''} ${site.size ? '• ' + site.size : ''}</p>
                  <p style="font-size: 10px; color: #6b7280;">Base: $${basePrice}/night</p>
                </div>
                <div style="text-align: right;">
                  <span style="font-size: 16px; font-weight: 700; color: #2C5F2D;">$${displayPrice}</span>
                  <p style="font-size: 9px; color: #6b7280; margin: 0;">${priceNote}</p>
                </div>
              </div>
              <div style="display: flex; align-items: center; gap: 6px; margin: 4px 0;">
                <span style="font-size: 11px; color: ${site.status === 'available' ? '#22c55e' : site.status === 'booked' ? '#ef4444' : '#eab308'};">
                  ${site.status === 'available' ? '✅ Available' : site.status === 'booked' ? '❌ Booked' : '⚠️ Limited'}
                </span>
                <span style="font-size: 11px; color: #f59e0b;">⭐ ${site.rating || 4.5}</span>
              </div>
              <div style="display: flex; gap: 4px; flex-wrap: wrap; margin: 4px 0;">
                ${site.amenities ? site.amenities.slice(0, 2).map(a => `
                  <span style="font-size: 10px; background: #f3f4f6; padding: 2px 8px; border-radius: 12px;">${a}</span>
                `).join('') : ''}
                ${site.amenities && site.amenities.length > 2 ? `<span style="font-size: 10px; color: #9ca3af;">+${site.amenities.length - 2}</span>` : ''}
              </div>
              <button 
                onclick="window.location.href='${bookUrl}'"
                style="width: 100%; margin-top: 6px; padding: 8px 0; background: #2C5F2D; color: white; border: none; border-radius: 8px; font-size: 13px; font-weight: 600; cursor: pointer; transition: background 0.2s;"
                onmouseover="this.style.background='#1e4a1f'"
                onmouseout="this.style.background='#2C5F2D'"
              >
                📅 Book Now
              </button>
            </div>
          `;

          const marker = L.marker([site.lat, site.lng], {
            icon: createSiteIcon(site.status, site.type),
          })
            .addTo(mapInstanceRef.current)
            .bindPopup(popupContent, {
              autoClose: true,
              closeOnClick: true,
              minWidth: 220,
              maxWidth: 280,
            });

          marker.on('click', () => {
            if (onSiteSelect) onSiteSelect(site);
          });

          markersRef.current.push(marker);
        }
      });

      if (markersRef.current.length > 0) {
        const group = L.featureGroup(markersRef.current);
        mapInstanceRef.current.fitBounds(group.getBounds(), { 
          padding: [50, 50],
          maxZoom: 12,
        });
      }
    }
  }, [sites, filterType, onSiteSelect, campground, checkInDate, refreshKey]);

  // Selected site - open popup
  useEffect(() => {
    if (selectedSite && mapInstanceRef.current) {
      markersRef.current.forEach((marker) => {
        const popup = marker.getPopup();
        if (popup && popup.getContent().includes(selectedSite.name)) {
          marker.openPopup();
        }
      });
    }
  }, [selectedSite]);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 relative z-0">
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-lg font-bold text-gray-900">
          {campgroundName ? `${campgroundName} - Campsite Map` : '🗺️ Campsite Map'}
        </h2>
        <div className="flex gap-3 text-xs">
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 bg-green-500 rounded-full"></span>
            Available
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 bg-red-500 rounded-full"></span>
            Booked
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 bg-yellow-500 rounded-full"></span>
            Limited
          </span>
        </div>
      </div>
      <div 
        ref={mapRef} 
        className="w-full rounded-xl overflow-hidden relative z-0"
        style={{ height: height, backgroundColor: '#f0f0f0' }}
      />
      <div className="flex justify-between items-center mt-2">
        <p className="text-xs text-gray-400">
          {sites?.filter(s => filterType === 'all' || s.type?.toLowerCase() === filterType?.toLowerCase()).length || 0} sites shown
        </p>
        <p className="text-xs text-gray-400">
          Click markers for details
        </p>
      </div>
    </div>
  );
}

export default CampgroundMap;