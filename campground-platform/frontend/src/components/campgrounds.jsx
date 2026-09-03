import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom'; // ✅ FIXED
import CampgroundMap from './CampgroundMap';

// Coordinates for each campground
const campgroundCoordinates = {
  1: { lat: 39.5501, lng: -105.7821 }, // Colorado
  2: { lat: 44.3148, lng: -85.6024 },  // Michigan
  3: { lat: 33.4484, lng: -112.0740 }, // Arizona
  4: { lat: 36.7783, lng: -119.4179 }, // California
};

const campgroundsData = [
  {
    id: 1,
    name: 'Green Valley Pines',
    location: 'Colorado',
    image: '🏔️',
    description: 'Nestled in the pine forests with mountain views',
    price: 45,
    rating: 4.8,
    reviews: 124,
    amenities: ['RV Hookups', 'Tent Sites', 'Hiking Trails', 'Fire Pits'],
    availableSites: 12,
    lat: 39.5501,
    lng: -105.7821,
  },
  {
    id: 2,
    name: 'Lakeview Retreat',
    location: 'Michigan',
    image: '🌊',
    description: 'Peaceful lakeside camping with water activities',
    price: 55,
    rating: 4.9,
    reviews: 98,
    amenities: ['Kayaking', 'Fishing', 'Beach Access', 'Swimming'],
    availableSites: 3,
    lat: 44.3148,
    lng: -85.6024,
  },
  {
    id: 3,
    name: 'Desert Oasis Camp',
    location: 'Arizona',
    image: '🌵',
    description: 'Unique desert camping under starlit skies',
    price: 40,
    rating: 4.6,
    reviews: 76,
    amenities: ['Stargazing', 'Hiking', 'Sunsets', 'Photography'],
    availableSites: 0,
    lat: 33.4484,
    lng: -112.0740,
  },
  {
    id: 4,
    name: 'Coastal Pines Resort',
    location: 'California',
    image: '🌲',
    description: 'Camping with ocean views and redwood forests',
    price: 65,
    rating: 4.7,
    reviews: 112,
    amenities: ['Beach Access', 'Redwoods', 'Surfing', 'Wildlife'],
    availableSites: 8,
    lat: 36.7783,
    lng: -119.4179,
  },
];

function Campgrounds() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedPrice, setSelectedPrice] = useState('all');
  const [showMap, setShowMap] = useState(false);

  const locations = [...new Set(campgroundsData.map(c => c.location))];

  const filteredCampgrounds = campgroundsData.filter(campground => {
    const matchSearch = campground.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        campground.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        campground.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchLocation = selectedLocation === '' || campground.location === selectedLocation;
    let matchPrice = true;
    if (selectedPrice === 'low') matchPrice = campground.price < 50;
    else if (selectedPrice === 'medium') matchPrice = campground.price >= 50 && campground.price <= 60;
    else if (selectedPrice === 'high') matchPrice = campground.price > 60;
    return matchSearch && matchLocation && matchPrice;
  });

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5 ? 1 : 0;
    const emptyStars = 5 - fullStars - halfStar;
    return '⭐'.repeat(fullStars) + (halfStar ? '⭐' : '') + '☆'.repeat(emptyStars);
  };

  // ✅ Map data with each campground's own price
  const mapData = filteredCampgrounds.map(camp => ({
    id: camp.id,
    name: camp.name,
    location: camp.location,
    lat: camp.lat || campgroundCoordinates[camp.id]?.lat || 39.8283,
    lng: camp.lng || campgroundCoordinates[camp.id]?.lng || -98.5795,
    image: camp.image || '🏕️',
    campgroundImage: camp.image || '🏕️',
    campgroundId: camp.id,
    campgroundName: camp.name,
    status: camp.availableSites > 0 ? 'available' : 'booked',
    type: 'Campground',
    size: 'Various',
    price: camp.price,
    basePrice: camp.price,
    rating: camp.rating,
    reviews: camp.reviews,
    amenities: camp.amenities || [],
    availableSites: camp.availableSites,
    description: camp.description,
  }));

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-wrap justify-between items-center mb-6">
        <div>
          <span className="inline-block bg-accent/30 text-primary px-4 py-1 rounded-full text-sm font-medium mb-2">
            🏕️ Find Your Spot
          </span>
          <h1 className="text-3xl md:text-4xl font-bold text-primary">Explore Campgrounds</h1>
          <p className="text-gray-500 mt-1">Discover the perfect camping experience across the US</p>
        </div>
        <button
          onClick={() => setShowMap(!showMap)}
          className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition flex items-center gap-2"
        >
          {showMap ? '📋 Show List' : '🗺️ Show Map'}
        </button>
      </div>
      
      {/* Search and Filters */}
      <div className="bg-white p-4 md:p-6 rounded-2xl shadow-soft border border-pink-100 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-1">
            <label className="block text-sm font-medium text-primary mb-1.5">🔍 Search</label>
            <input
              type="text"
              placeholder="Search by name or location..."
              className="w-full px-4 py-2.5 border border-pink-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent transition-all bg-light text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-primary mb-1.5">📍 Location</label>
            <select
              className="w-full px-4 py-2.5 border border-pink-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent transition-all bg-light text-sm text-primary"
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
            >
              <option value="">All Locations</option>
              {locations.map(location => (
                <option key={location} value={location}>{location}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-primary mb-1.5">💰 Price Range</label>
            <select
              className="w-full px-4 py-2.5 border border-pink-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent transition-all bg-light text-sm text-primary"
              value={selectedPrice}
              onChange={(e) => setSelectedPrice(e.target.value)}
            >
              <option value="all">All Prices</option>
              <option value="low">Under $50</option>
              <option value="medium">$50 - $60</option>
              <option value="high">Over $60</option>
            </select>
          </div>
        </div>

        {(searchTerm || selectedLocation || selectedPrice !== 'all') && (
          <div className="mt-4 text-center">
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedLocation('');
                setSelectedPrice('all');
              }}
              className="text-sm text-secondary hover:text-primary transition font-medium"
            >
              ✕ Clear all filters
            </button>
          </div>
        )}
      </div>

      {/* Results Count */}
      <div className="mb-6 flex justify-between items-center">
        <p className="text-sm text-gray-500">
          Showing <span className="font-semibold text-primary">{filteredCampgrounds.length}</span> campgrounds
        </p>
      </div>

      {/* Map View */}
      {showMap ? (
        <div className="mb-6">
          <CampgroundMap 
            sites={mapData}
            height="500px"
            campgroundName="All Campgrounds"
          />
        </div>
      ) : (
        /* List View */
        filteredCampgrounds.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredCampgrounds.map((campground) => (
              <div key={campground.id} className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all group overflow-hidden">
                {/* Image */}
                <div className="relative h-40 flex items-center justify-center text-6xl bg-gradient-to-br from-accent to-light">
                  {campground.image}
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full text-xs font-semibold text-primary shadow-sm">
                    ⭐ {campground.rating}
                  </div>
                  <div className="absolute bottom-3 left-3 bg-primary/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-white shadow-sm">
                    ${campground.price}/night
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  <h3 className="text-lg font-bold text-primary group-hover:text-secondary transition">
                    {campground.name}
                  </h3>
                  <p className="text-sm text-gray-500 flex items-center gap-1 mt-0.5">
                    📍 {campground.location}
                  </p>
                  <p className="text-sm text-gray-600 mt-2 line-clamp-2">
                    {campground.description}
                  </p>

                  {/* Availability Badge */}
                  <div className="mt-2">
                    {campground.availableSites > 5 ? (
                      <span className="inline-block bg-green-100 text-green-700 px-2 py-0.5 rounded-full text-xs font-medium">
                        ✅ {campground.availableSites} sites available
                      </span>
                    ) : campground.availableSites > 0 ? (
                      <span className="inline-block bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full text-xs font-medium">
                        ⚠️ Only {campground.availableSites} sites left
                      </span>
                    ) : (
                      <span className="inline-block bg-red-100 text-red-700 px-2 py-0.5 rounded-full text-xs font-medium">
                        ❌ Fully Booked
                      </span>
                    )}
                  </div>

                  {/* Amenities */}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {campground.amenities.slice(0, 3).map((amenity, index) => (
                      <span key={index} className="text-xs bg-accent/30 text-primary px-2.5 py-1 rounded-full border border-pink-100">
                        {amenity}
                      </span>
                    ))}
                    {campground.amenities.length > 3 && (
                      <span className="text-xs text-gray-400 px-2 py-1">
                        +{campground.amenities.length - 3} more
                      </span>
                    )}
                  </div>

                  {/* Rating Stars */}
                  <div className="mt-3 flex items-center gap-2">
                    <span className="text-sm">{renderStars(campground.rating)}</span>
                    <span className="text-xs text-gray-400">({campground.reviews} reviews)</span>
                  </div>

                  {/* Buttons */}
                  <div className="mt-4 flex gap-2">
                    <Link to={`/campground/${campground.id}`} className="flex-1">
                      <button className="w-full bg-primary text-white py-2 px-2 rounded-lg hover:bg-primary/90 transition text-sm font-medium">
                        View Details
                      </button>
                    </Link>
                    <button 
                      onClick={() => navigate(`/campground/${campground.id}`)}
                      className="flex-1 bg-accent text-primary py-2 px-2 rounded-lg hover:bg-pink-300 transition text-sm font-medium"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-2xl shadow-soft border border-pink-100">
            <div className="text-6xl mb-4">🏕️</div>
            <h3 className="text-xl font-semibold text-primary mb-2">No Campgrounds Found</h3>
            <p className="text-gray-500 mb-4">
              We couldn't find any campgrounds matching your search.
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedLocation('');
                setSelectedPrice('all');
              }}
              className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition"
            >
              Clear Filters
            </button>
          </div>
        )
      )}
    </div>
  );
}

export default Campgrounds;