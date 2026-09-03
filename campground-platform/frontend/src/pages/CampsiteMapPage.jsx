import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import CampgroundMap from '../components/CampgroundMap';
import { campgroundsData, getCampgroundById, getSeasonalPrice } from '../data/sitesData';

function CampsiteMapPage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [selectedCampground, setSelectedCampground] = useState(campgroundsData[0]);
  const [filterType, setFilterType] = useState('all');
  const [selectedSite, setSelectedSite] = useState(null);
  const [viewMode, setViewMode] = useState('map');

  const switchCampground = (campId) => {
    const camp = getCampgroundById(campId);
    if (camp) {
      setSelectedCampground(camp);
      setSelectedSite(null);
    }
  };

  const filteredSites = selectedCampground.sites.filter(s => 
    filterType === 'all' || s.type.toLowerCase() === filterType.toLowerCase()
  );

  const availableCount = selectedCampground.sites.filter(s => s.status === 'available').length;
  const bookedCount = selectedCampground.sites.filter(s => s.status === 'booked').length;
  const limitedCount = selectedCampground.sites.filter(s => s.status === 'limited').length;

  const handleSiteSelect = (site) => {
    setSelectedSite(site);
  };

  const zoomToSite = (site) => {
    setSelectedSite(site);
    setViewMode('map');
  };

  // ✅ Calculate seasonal prices
  const getSeasonalPriceDisplay = (camp) => {
    if (!camp || !camp.seasonalPricing) return null;
    const base = camp.basePrice || 50;
    return {
      peak: Math.round(base * camp.seasonalPricing.peak.multiplier),
      standard: base,
      off: Math.round(base * camp.seasonalPricing.off.multiplier),
    };
  };

  const seasonalPrices = getSeasonalPriceDisplay(selectedCampground);

  // ✅ Helper: Get site price (using campground basePrice)
  const getSiteDisplayPrice = (site, camp) => {
    const basePrice = camp?.basePrice || camp?.price || 50;
    // Use current date for seasonal pricing display
    const seasonal = getSeasonalPrice(camp, new Date());
    return {
      price: seasonal.finalPrice,
      label: seasonal.label,
      basePrice: basePrice
    };
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link to="/" className="hover:text-primary">Home</Link>
          <span>/</span>
          <Link to="/campgrounds" className="hover:text-primary">Campgrounds</Link>
          <span>/</span>
          <span className="text-primary font-medium">🗺️ Campsite Map</span>
        </div>

        {/* Campground Switcher */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm font-medium text-gray-500">Select Campground:</span>
            {campgroundsData.map((camp) => (
              <button
                key={camp.id}
                onClick={() => switchCampground(camp.id)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition flex items-center gap-2 ${
                  selectedCampground.id === camp.id 
                    ? 'bg-primary text-white shadow-md' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <span>{camp.location}</span>
                <span className="text-xs opacity-70">{camp.sites.length} sites</span>
              </button>
            ))}
          </div>
        </div>

        {/* Header */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-4">
          <div className="flex flex-wrap justify-between items-center">
            <div className="flex items-center gap-4">
              <img 
                src={selectedCampground.image} 
                alt={selectedCampground.name}
                className="w-16 h-16 rounded-xl object-cover"
              />
              <div>
                <h1 className="text-3xl font-bold text-gray-900">{selectedCampground.name}</h1>
                <p className="text-gray-500">📍 {selectedCampground.location}</p>
              </div>
            </div>
            <div className="flex gap-4 text-sm bg-gray-50 px-4 py-2 rounded-xl">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-green-500 rounded-full"></span>
                <span className="font-medium text-green-700">{availableCount} Available</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-red-500 rounded-full"></span>
                <span className="font-medium text-red-700">{bookedCount} Booked</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-yellow-500 rounded-full"></span>
                <span className="font-medium text-yellow-700">{limitedCount} Limited</span>
              </div>
            </div>
          </div>
        </div>

        {/* ✅ Seasonal Pricing Display */}
        {seasonalPrices && (
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 mb-4 border border-blue-200">
            <div className="flex flex-wrap items-center gap-4 text-sm">
              <span className="font-medium text-blue-900">💰 Seasonal Pricing:</span>
              <span className="inline-flex items-center gap-1 bg-green-100 text-green-700 px-3 py-1 rounded-full">
                🔥 Peak: ${seasonalPrices.peak}/night
              </span>
              <span className="inline-flex items-center gap-1 bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
                📅 Standard: ${seasonalPrices.standard}/night
              </span>
              <span className="inline-flex items-center gap-1 bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
                ❄️ Off: ${seasonalPrices.off}/night
              </span>
              <span className="text-xs text-gray-400">
                {selectedCampground.seasonalPricing?.peak.months} • {selectedCampground.seasonalPricing?.standard.months} • {selectedCampground.seasonalPricing?.off.months}
              </span>
            </div>
          </div>
        )}

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-4">
          <button
            onClick={() => setFilterType('all')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
              filterType === 'all' ? 'bg-primary text-white shadow-md' : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            All Types
          </button>
          <button
            onClick={() => setFilterType('tent')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
              filterType === 'tent' ? 'bg-primary text-white shadow-md' : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            ⛺ Tent
          </button>
          <button
            onClick={() => setFilterType('rv')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
              filterType === 'rv' ? 'bg-primary text-white shadow-md' : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            🚐 RV
          </button>
          <button
            onClick={() => setFilterType('cabin')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
              filterType === 'cabin' ? 'bg-primary text-white shadow-md' : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            🏠 Cabin
          </button>
          <span className="text-sm text-gray-400 flex items-center ml-2">
            {filteredSites.length} sites found
          </span>
        </div>

        {/* View Mode Toggle */}
        <div className="flex gap-2 mb-4">
          <button
            onClick={() => setViewMode('map')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
              viewMode === 'map' ? 'bg-primary text-white shadow-md' : 'bg-white text-gray-700 border border-gray-200'
            }`}
          >
            🗺️ Map View
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
              viewMode === 'list' ? 'bg-primary text-white shadow-md' : 'bg-white text-gray-700 border border-gray-200'
            }`}
          >
            📋 List View
          </button>
        </div>

        {/* Map View */}
        {viewMode === 'map' && (
          <>
            <CampgroundMap
              sites={selectedCampground.sites.map(site => ({
                ...site,
                campgroundImage: selectedCampground.image,
                campgroundId: selectedCampground.id,
              }))}
              height="500px"
              onSiteSelect={handleSiteSelect}
              selectedSite={selectedSite}
              filterType={filterType}
              campgroundName={selectedCampground.name}
              campground={selectedCampground} // ✅ Pass campground for pricing
            />
            
            {selectedSite && (
              <div className="mt-4 bg-white rounded-2xl shadow-sm border border-primary/30 p-4">
                <div className="flex flex-wrap justify-between items-center">
                  <div className="flex items-center gap-4">
                    <img 
                      src={selectedCampground.image} 
                      alt={selectedSite.name}
                      className="w-16 h-16 rounded-lg object-cover"
                    />
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">{selectedSite.name}</h3>
                      <p className="text-sm text-gray-500">
                        {selectedSite.type} • {selectedSite.size}
                      </p>
                      {/* ✅ FIXED: Use campground price instead of site.price */}
                      <p className="text-sm font-medium text-primary">
                        ${selectedCampground.basePrice || selectedCampground.price || 50}/night
                      </p>
                      {seasonalPrices && (
                        <p className="text-xs text-blue-600">
                          Seasonal: ${seasonalPrices.peak} peak / ${seasonalPrices.standard} standard
                        </p>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={() => navigate(`/campground/${selectedCampground.id}`)}
                    className="px-6 py-2 bg-primary text-white rounded-xl hover:bg-primary/90 transition"
                  >
                    📅 Book Now
                  </button>
                </div>
              </div>
            )}
          </>
        )}

        {/* List View - FIXED */}
        {viewMode === 'list' && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-gray-900">📋 Site List</h3>
              {seasonalPrices && (
                <span className="text-xs text-gray-400">
                  💰 Peak: ${seasonalPrices.peak} | Standard: ${seasonalPrices.standard}
                </span>
              )}
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {filteredSites.map((site) => {
                // ✅ FIXED: Get price from campground, not site
                const basePrice = selectedCampground?.basePrice || selectedCampground?.price || 50;
                // Use current date for seasonal pricing display
                const seasonal = getSeasonalPrice(selectedCampground, new Date());
                const displayPrice = seasonal.finalPrice;
                
                return (
                  <div 
                    key={site.id}
                    className="flex items-center justify-between p-3 border border-gray-100 rounded-xl hover:bg-gray-50 cursor-pointer transition"
                    onClick={() => zoomToSite(site)}
                  >
                    <div className="flex items-center gap-3">
                      <img 
                        src={selectedCampground.image} 
                        alt={site.name}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                      <div>
                        <h4 className="font-semibold text-gray-900">{site.name}</h4>
                        <p className="text-xs text-gray-500">{site.type} • {site.size}</p>
                        <p className="text-xs font-medium text-primary">${displayPrice}/night</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                        site.status === 'available' ? 'bg-green-100 text-green-700' :
                        site.status === 'booked' ? 'bg-red-100 text-red-700' :
                        'bg-yellow-100 text-yellow-700'
                      }`}>
                        {site.status}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default CampsiteMapPage;