import { useState } from 'react';
import { Link } from 'react-router-dom';
import { sitesData } from '../data/sitesData';

function CampsiteMap({ onSiteSelect }) {
  const [sites, setSites] = useState(sitesData);
  const [selectedSite, setSelectedSite] = useState(null);
  const [hoveredSite, setHoveredSite] = useState(null);
  const [filter, setFilter] = useState('all');

  const handleSiteSelect = (site) => {
    setSelectedSite(site);
    if (onSiteSelect) {
      onSiteSelect(site);
    }
  };

  const availableCount = sites.filter(s => s.status === 'available').length;
  const bookedCount = sites.filter(s => s.status === 'booked').length;
  
  const filteredSites = filter === 'all' 
    ? sites 
    : sites.filter(s => s.type.toLowerCase() === filter.toLowerCase());

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">🗺️ Campsite Map</h2>
          <p className="text-sm text-gray-500">View sites and book your spot</p>
        </div>
        <div className="flex gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded"></div>
            <span>{availableCount} Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-500 rounded"></div>
            <span>{bookedCount} Booked</span>
          </div>
        </div>
      </div>

      {/* Filter */}
      <div className="flex flex-wrap gap-2 mb-4">
        <button
          onClick={() => setFilter('all')}
          className={`px-3 py-1 text-sm rounded-lg transition ${
            filter === 'all' ? 'bg-primary text-white' : 'bg-gray-100 hover:bg-gray-200'
          }`}
        >
          All
        </button>
        <button
          onClick={() => setFilter('tent')}
          className={`px-3 py-1 text-sm rounded-lg transition ${
            filter === 'tent' ? 'bg-primary text-white' : 'bg-gray-100 hover:bg-gray-200'
          }`}
        >
          ⛺ Tent
        </button>
        <button
          onClick={() => setFilter('rv')}
          className={`px-3 py-1 text-sm rounded-lg transition ${
            filter === 'rv' ? 'bg-primary text-white' : 'bg-gray-100 hover:bg-gray-200'
          }`}
        >
          🚐 RV
        </button>
        <button
          onClick={() => setFilter('cabin')}
          className={`px-3 py-1 text-sm rounded-lg transition ${
            filter === 'cabin' ? 'bg-primary text-white' : 'bg-gray-100 hover:bg-gray-200'
          }`}
        >
          🏠 Cabin
        </button>
      </div>

      {/* Map + List Combined */}
      <div className="grid md:grid-cols-3 gap-6">
        {/* Map View */}
        <div className="md:col-span-1 bg-gray-50 rounded-xl p-4">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">Map View</h3>
          <div className="grid grid-cols-2 gap-2">
            {filteredSites.map((site) => (
              <div
                key={site.id}
                onClick={() => site.status === 'available' && handleSiteSelect(site)}
                onMouseEnter={() => setHoveredSite(site)}
                onMouseLeave={() => setHoveredSite(null)}
                className={`relative aspect-square rounded-lg flex items-center justify-center text-sm font-bold transition-all cursor-pointer ${
                  site.status === 'available' 
                    ? 'bg-green-500 hover:bg-green-600 text-white' 
                    : 'bg-red-400 text-white opacity-60 cursor-not-allowed'
                } ${selectedSite?.id === site.id ? 'ring-4 ring-blue-500' : ''}`}
              >
                {site.name.split(' ')[1]}
                {hoveredSite?.id === site.id && site.status === 'available' && (
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                    {site.name} • ${site.price}
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="mt-3 flex gap-3 text-xs">
            <span className="flex items-center gap-1"><span className="w-3 h-3 bg-green-500 rounded"></span> Available</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 bg-red-400 rounded"></span> Booked</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 ring-2 ring-blue-500 rounded"></span> Selected</span>
          </div>
        </div>

        {/* List View */}
        <div className="md:col-span-2">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">Site Details</h3>
          <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2">
            {filteredSites.map((site) => (
              <div
                key={site.id}
                onClick={() => site.status === 'available' && handleSiteSelect(site)}
                className={`flex items-center justify-between p-3 rounded-lg transition cursor-pointer ${
                  site.status === 'available' 
                    ? 'hover:bg-green-50 border border-green-200' 
                    : 'bg-gray-50 border border-gray-200 opacity-60'
                } ${selectedSite?.id === site.id ? 'bg-blue-50 border-blue-400' : ''}`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${site.status === 'available' ? 'bg-green-500' : 'bg-red-400'}`}></div>
                  <div>
                    <div className="font-semibold text-gray-900">{site.name}</div>
                    <div className="text-sm text-gray-500">
                      {site.type} • {site.size}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-primary">${site.price}/night</div>
                  <div className="text-xs text-gray-400">
                    {site.status === 'available' ? '✅ Available' : '❌ Booked'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Selected Site */}
      {selectedSite && (
        <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-200">
          <h3 className="font-semibold text-blue-900">Selected: {selectedSite.name}</h3>
          <div className="flex flex-wrap gap-4 mt-1 text-sm text-blue-700">
            <span>🏕️ {selectedSite.type}</span>
            <span>📐 {selectedSite.size}</span>
            <span>💰 ${selectedSite.price}/night</span>
          </div>
          <Link 
            to={`/campground/1?site=${selectedSite.id}`}
            className="inline-block mt-3 px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition text-sm"
          >
            📅 Book Now
          </Link>
        </div>
      )}
    </div>
  );
}

export default CampsiteMap;