import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import BookingModal from '../components/BookingModal';
import PaymentModal from '../components/PaymentModal';
import CampgroundMap from '../components/CampgroundMap';
import { campgroundsData, getSeasonalPrice } from '../data/sitesData';

function CampgroundDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  
  const [campground, setCampground] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  const [guests, setGuests] = useState(1);
  const [nights, setNights] = useState(0);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [currentBooking, setCurrentBooking] = useState(null);
  
  // ✅ ADD THIS: Refresh trigger for map
  const [refreshKey, setRefreshKey] = useState(0);

  // ✅ SAFE: Always an array even if undefined
  const campgroundSites = campground?.sites || [];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Fetch campground by ID
  useEffect(() => {
    console.log('🔍 Campground ID from URL:', id);
    
    const found = campgroundsData.find(c => c.id === parseInt(id));
    console.log('🔍 Found campground:', found?.name || 'Not found');
    
    if (found) {
      setCampground(found);
    }
    setLoading(false);
  }, [id]);

  useEffect(() => {
    if (checkInDate && checkOutDate) {
      const start = new Date(checkInDate);
      const end = new Date(checkOutDate);
      const diffTime = Math.abs(end - start);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      setNights(diffDays > 0 ? diffDays : 0);
    }
  }, [checkInDate, checkOutDate]);

  // Get seasonal price
  const getCurrentPrice = () => {
    if (!campground) return 45;
    if (checkInDate) {
      const seasonal = getSeasonalPrice(campground, checkInDate);
      return seasonal.finalPrice;
    }
    return campground.basePrice || campground.price || 45;
  };

  const currentPrice = getCurrentPrice();
  const totalPrice = currentPrice * nights * guests;
  const serviceFee = guests * 5;
  const grandTotal = totalPrice + serviceFee;

  // ✅ ADD THIS: Function to refresh availability
  const refreshAvailability = () => {
    console.log('🔄 Refreshing availability...');
    // Refetch campground data
    const found = campgroundsData.find(c => c.id === parseInt(id));
    if (found) {
      setCampground(found);
    }
    // Trigger map refresh
    setRefreshKey(prev => prev + 1);
  };

  const handleBookingSuccess = (booking) => {
    console.log('📦 Booking created:', booking);
    
    const completeBooking = {
      id: booking.id,
      campgroundId: campground.id,
      campgroundName: campground.name,
      checkIn: checkInDate || new Date().toISOString().split('T')[0],
      checkOut: checkOutDate || new Date(Date.now() + 86400000).toISOString().split('T')[0],
      guests: guests,
      totalPrice: grandTotal,
      nights: nights,
      status: booking.status || 'pending',
      specialRequests: '',
    };
    
    setCurrentBooking(completeBooking);
    setShowBookingModal(false);
    setShowPayment(true);
  };

  const handlePaymentSuccess = (payment) => {
    console.log('✅ Payment successful:', payment);
    setShowPayment(false);
    alert('✅ Payment successful! Your booking is confirmed.');
    
    // ✅ REFRESH AVAILABILITY AFTER PAYMENT
    refreshAvailability();
    
    navigate('/dashboard');
  };

  const handleBookNow = () => {
    if (campground?.availableSites === 0) return;
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    setShowBookingModal(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-2">⏳</div>
          <p className="text-gray-500">Loading...</p>
        </div>
      </div>
    );
  }

  if (!campground) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🏕️</div>
          <h2 className="text-2xl font-bold text-gray-900">Campground Not Found</h2>
          <p className="text-gray-500 mt-2">The campground you're looking for doesn't exist.</p>
          <Link to="/campgrounds" className="inline-block mt-4 px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition">
            ← Back to Campgrounds
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-100 py-3">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Link to="/" className="hover:text-primary transition">Home</Link>
            <span>/</span>
            <Link to="/campgrounds" className="hover:text-primary transition">Campgrounds</Link>
            <span>/</span>
            <span className="text-primary font-medium">{campground.name}</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-500 hover:text-primary transition mb-6 text-sm font-medium"
        >
          ← Back to Campgrounds
        </button>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* MAIN CONTENT - Left Side */}
          <div className="lg:col-span-2">
            {/* Image Gallery */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 mb-6">
              <div className="h-80 md:h-96 bg-gray-100">
                <img 
                  src={campground.images?.[selectedImage] || campground.image}
                  alt={campground.name}
                  className="w-full h-full object-cover"
                />
              </div>
              {campground.images && campground.images.length > 1 && (
                <div className="flex gap-2 p-4 bg-gray-50 overflow-x-auto">
                  {campground.images.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`w-20 h-16 rounded-lg overflow-hidden border-2 transition flex-shrink-0 ${
                        selectedImage === index ? 'border-primary' : 'border-transparent'
                      }`}
                    >
                      <img src={img} alt={`Image ${index + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Title & Info */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
              <div className="flex flex-wrap justify-between items-start gap-4">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">{campground.name}</h1>
                  <p className="text-gray-500 mt-1">📍 {campground.location}</p>
                </div>
                <div className="flex items-center gap-4 bg-gray-50 px-4 py-2 rounded-xl">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">⭐ {campground.rating}</div>
                    <div className="text-xs text-gray-400">{campground.reviews} reviews</div>
                  </div>
                  <div className="w-px h-10 bg-gray-200"></div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">${campground.price}</div>
                    <div className="text-xs text-gray-400">per night</div>
                  </div>
                </div>
              </div>

              {/* Availability Badge */}
              <div className="mt-4">
                {campground.availableSites > 5 ? (
                  <span className="inline-block bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                    ✅ Available ({campground.availableSites} sites)
                  </span>
                ) : campground.availableSites > 0 ? (
                  <span className="inline-block bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-medium">
                    ⚠️ Limited ({campground.availableSites} sites left)
                  </span>
                ) : (
                  <span className="inline-block bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium">
                    ❌ Fully Booked
                  </span>
                )}
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-3">About This Campground</h2>
              <p className="text-gray-600 leading-relaxed">{campground.longDescription || campground.description}</p>
            </div>

            {/* Amenities */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-3">Amenities</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {campground.amenities && campground.amenities.map((amenity, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm text-gray-600">
                    <span className="text-green-500">✓</span> {amenity}
                  </div>
                ))}
              </div>
            </div>

            {/* Activities */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-3">Activities</h2>
              <div className="flex flex-wrap gap-2">
                {campground.activities && campground.activities.map((activity, index) => (
                  <span key={index} className="px-3 py-1 bg-accent/30 text-primary rounded-lg text-sm">
                    {activity}
                  </span>
                ))}
              </div>
            </div>

            {/* Policies */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-3">Policies</h2>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="text-primary">✓</span> Check-in: {campground.checkIn}
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="text-primary">✓</span> Check-out: {campground.checkOut}
                </li>
                {campground.policies && campground.policies.map((policy, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="text-primary">✓</span> {policy}
                  </li>
                ))}
              </ul>
            </div>

            {/* 🗺️ CAMPSITE MAP SECTION - WITH REFRESH KEY */}
            {campgroundSites && campgroundSites.length > 0 && (
              <div className="mt-8">
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">🗺️ Campsite Map</h2>
                    <p className="text-sm text-gray-500">View all campsites at {campground.name}</p>
                  </div>
                  <Link 
                    to="/campground/map" 
                    className="text-sm text-primary hover:underline font-medium"
                  >
                    View Full Map →
                  </Link>
                </div>
                <CampgroundMap
                  sites={campgroundSites.map(site => ({
                    ...site,
                    campgroundImage: campground.image,
                    campgroundId: campground.id,
                  }))}
                  height="300px"
                  filterType="all"
                  campgroundName={campground.name}
                  campground={campground}
                  checkInDate={checkInDate}
                  refreshKey={refreshKey} // ✅ PASS REFRESH KEY TO MAP
                />
              </div>
            )}
          </div>

          {/* SIDEBAR - Booking */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 sticky top-20">
              <div className="text-center mb-4">
                <span className="text-3xl font-bold text-primary">${currentPrice}</span>
                <span className="text-gray-400">/night</span>
                {checkInDate && (
                  <div className="text-xs text-blue-600 mt-1">
                    {getSeasonalPrice(campground, checkInDate).label} Season
                  </div>
                )}
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Check-in Date</label>
                  <input
                    type="date"
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    value={checkInDate}
                    onChange={(e) => setCheckInDate(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Check-out Date</label>
                  <input
                    type="date"
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    value={checkOutDate}
                    onChange={(e) => setCheckOutDate(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Guests</label>
                  <select
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    value={guests}
                    onChange={(e) => setGuests(parseInt(e.target.value))}
                  >
                    {[1, 2, 3, 4, 5, 6].map(num => (
                      <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                    ))}
                  </select>
                </div>
              </div>

              {nights > 0 && (
                <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>${currentPrice} × {nights} nights</span>
                    <span>${currentPrice * nights}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600 mt-1">
                    <span>Service fee</span>
                    <span>${serviceFee}</span>
                  </div>
                  <div className="border-t border-gray-200 mt-2 pt-2 flex justify-between font-bold text-gray-900">
                    <span>Total</span>
                    <span>${grandTotal}</span>
                  </div>
                </div>
              )}

              <button
                onClick={handleBookNow}
                disabled={campground.availableSites === 0}
                className={`w-full mt-4 py-3 rounded-lg font-semibold transition ${
                  campground.availableSites === 0
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-primary text-white hover:bg-primary/90'
                }`}
              >
                {campground.availableSites === 0 ? 'Fully Booked' : 
                 !isAuthenticated ? '🔐 Login to Book' :
                 '📅 Book Now'}
              </button>

              {!isAuthenticated && (
                <p className="text-center text-sm text-gray-500 mt-2">
                  <Link to="/login" className="text-primary hover:underline">Login</Link> to book this campground
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Similar Campgrounds */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Similar Campgrounds</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {campgroundsData
              .filter(c => c.id !== campground.id)
              .slice(0, 4)
              .map((similar) => (
                <Link to={`/campground/${similar.id}`} key={similar.id}>
                  <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition group">
                    <div className="h-32 overflow-hidden">
                      <img 
                        src={similar.image} 
                        alt={similar.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />
                    </div>
                    <div className="p-3">
                      <h4 className="font-semibold text-gray-900 text-sm">{similar.name}</h4>
                      <p className="text-xs text-gray-500">{similar.location}</p>
                      <p className="text-sm font-semibold text-primary mt-1">${similar.price}/night</p>
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </div>

      {/* Booking Modal - WITH REFRESH CALLBACK */}
      {showBookingModal && (
        <BookingModal
          isOpen={showBookingModal}
          onClose={() => setShowBookingModal(false)}
          campground={{
            ...campground,
            checkIn: checkInDate || 'Select date',
            checkOut: checkOutDate || 'Select date',
            guests: guests,
            totalPrice: grandTotal,
            nights: nights,
          }}
          onBookingSuccess={handleBookingSuccess}
          onPaymentRequired={handleBookingSuccess}
          onBookingComplete={refreshAvailability} // ✅ PASS REFRESH CALLBACK
        />
      )}

      {/* Payment Modal - WITH REFRESH CALLBACK */}
      {showPayment && (
        <PaymentModal
          isOpen={showPayment}
          onClose={() => setShowPayment(false)}
          booking={currentBooking}
          onPaymentSuccess={handlePaymentSuccess}
          onPaymentComplete={refreshAvailability} // ✅ PASS REFRESH CALLBACK
        />
      )}
    </div>
  );
}

export default CampgroundDetail;