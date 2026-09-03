import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { getSeasonalPrice } from '../data/sitesData';

function BookingModal({ 
  isOpen, 
  onClose, 
  campground, 
  onBookingSuccess, 
  onPaymentRequired,
  onBookingComplete // ✅ ADD THIS
}) {
  const { user, isAuthenticated } = useAuth();
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    specialRequests: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [step, setStep] = useState(1);

  if (!isOpen) return null;

  const totalPrice = campground?.totalPrice || 0;
  const nights = campground?.nights || 0;

  // ✅ Get seasonal pricing info
  const getSeasonalPriceInfo = () => {
    if (!campground || !campground.checkIn || campground.checkIn === 'Select date') {
      return null;
    }
    const result = getSeasonalPrice(campground, campground.checkIn);
    if (result) {
      return result;
    }
    return null;
  };

  const seasonalInfo = getSeasonalPriceInfo();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!isAuthenticated) {
      setError('Please login to book');
      setLoading(false);
      return;
    }

    const token = localStorage.getItem('token');
    if (!token) {
      setError('Please login again');
      setLoading(false);
      return;
    }

    const bookingData = {
      campgroundId: campground.id,
      campgroundName: campground.name,
      checkIn: campground.checkIn,
      checkOut: campground.checkOut,
      guests: {
        adults: campground.guests || 1,
        children: 0,
        pets: 0,
      },
      totalPrice: totalPrice,
      specialRequests: formData.specialRequests,
      seasonalPricing: seasonalInfo,
    };

    try {
      const response = await fetch('http://localhost:5000/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(bookingData),
      });

      const data = await response.json();

      if (response.ok) {
        setStep(2);
        
        // ✅ CALL THE REFRESH CALLBACK
        if (onBookingComplete) {
          onBookingComplete();
        }
        
        if (onPaymentRequired) {
          onPaymentRequired(data.booking);
        }
        if (onBookingSuccess) onBookingSuccess(data.booking);
      } else {
        setError(data.message || 'Booking failed');
      }
    } catch (err) {
      console.error('Booking error:', err);
      setError('Something went wrong');
    }
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Confirm Booking</h2>
            <p className="text-sm text-gray-500">{campground?.name}</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-2xl">
            ✕
          </button>
        </div>

        <div className="p-6">
          {step === 1 ? (
            <>
              <div className="bg-gray-50 rounded-xl p-4 mb-6">
                <h3 className="font-semibold text-gray-900 mb-2">Booking Summary</h3>
                <div className="space-y-1 text-sm text-gray-600">
                  <div className="flex justify-between">
                    <span>Check-in</span>
                    <span className="font-medium">{campground?.checkIn || 'Select date'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Check-out</span>
                    <span className="font-medium">{campground?.checkOut || 'Select date'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Nights</span>
                    <span className="font-medium">{nights}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Guests</span>
                    <span className="font-medium">{campground?.guests || 1}</span>
                  </div>
                  
                  {/* ✅ Seasonal Pricing Display */}
                  {seasonalInfo && (
                    <div className="mt-2 pt-2 border-t border-gray-200">
                      <div className="flex justify-between text-xs text-gray-500">
                        <span>Season</span>
                        <span className="font-medium text-primary">{seasonalInfo.label}</span>
                      </div>
                      <div className="flex justify-between text-xs text-gray-500">
                        <span>Base Price</span>
                        <span>${seasonalInfo.basePrice}/night</span>
                      </div>
                      <div className="flex justify-between text-xs text-gray-500">
                        <span>Multiplier</span>
                        <span>×{seasonalInfo.multiplier}</span>
                      </div>
                      <div className="flex justify-between text-sm font-medium text-primary mt-1">
                        <span>Seasonal Price</span>
                        <span>${seasonalInfo.finalPrice}/night</span>
                      </div>
                    </div>
                  )}
                  
                  <div className="border-t border-gray-200 mt-2 pt-2 flex justify-between font-bold text-gray-900">
                    <span>Total</span>
                    <span>${totalPrice}</span>
                  </div>
                </div>
              </div>

              <form onSubmit={handleSubmit}>
                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl text-sm mb-4">
                    ❌ {error}
                  </div>
                )}

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="+1 234 567 8900"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Special Requests (Optional)
                    </label>
                    <textarea
                      rows="2"
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                      placeholder="Any special requirements or requests..."
                      value={formData.specialRequests}
                      onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                    />
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <button
                    type="button"
                    onClick={onClose}
                    className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition disabled:opacity-50"
                  >
                    {loading ? '⏳ Processing...' : '✅ Confirm Booking'}
                  </button>
                </div>
              </form>
            </>
          ) : (
            <div className="text-center py-8">
              <div className="text-6xl mb-4">🎉</div>
              <h3 className="text-2xl font-bold text-gray-900">Booking Created!</h3>
              <p className="text-gray-500 mt-2">Redirecting to payment...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default BookingModal;