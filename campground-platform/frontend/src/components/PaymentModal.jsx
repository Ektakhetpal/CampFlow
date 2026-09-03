import { useState } from 'react';

function PaymentModal({ 
  isOpen, 
  onClose, 
  booking, 
  onPaymentSuccess,
  onPaymentComplete
}) {
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  console.log('🔍 PaymentModal received:', booking);

  if (!isOpen) return null;

  const totalPrice = booking?.totalPrice || 0;
  const campgroundName = booking?.campgroundName || 'Green Valley Pines';
  const checkIn = booking?.checkIn || new Date().toISOString().split('T')[0];
  const checkOut = booking?.checkOut || new Date(Date.now() + 86400000).toISOString().split('T')[0];
  const guests = booking?.guests || 1;
  const nights = booking?.nights || 1;

  // ✅ Format card number with spaces after every 4 digits
  const formatCardNumber = (value) => {
    // Remove all non-digit characters
    const cleaned = value.replace(/\D/g, '');
    // Add space after every 4 digits
    const formatted = cleaned.replace(/(.{4})/g, '$1 ').trim();
    // Limit to 19 characters (16 digits + 3 spaces)
    return formatted.slice(0, 19);
  };

  // ✅ Format expiry date with slash after 2 digits
  const formatExpiry = (value) => {
    // Remove all non-digit characters
    const cleaned = value.replace(/\D/g, '');
    
    // If we have more than 2 digits, add a slash
    if (cleaned.length >= 2) {
      // Format as MM/YY
      const month = cleaned.slice(0, 2);
      const year = cleaned.slice(2, 4);
      return `${month}${year ? '/' + year : ''}`;
    }
    return cleaned;
  };

  const handleCardNumberChange = (e) => {
    const formatted = formatCardNumber(e.target.value);
    setCardNumber(formatted);
  };

  const handleExpiryChange = (e) => {
    const formatted = formatExpiry(e.target.value);
    setExpiry(formatted);
  };

  const handleCvvChange = (e) => {
    // Only allow digits, max 4 characters
    const cleaned = e.target.value.replace(/\D/g, '').slice(0, 4);
    setCvv(cleaned);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Remove spaces from card number for validation
    const cleanCard = cardNumber.replace(/\s/g, '');
    if (cleanCard.length < 16) {
      setError('Please enter a valid 16-digit card number');
      setLoading(false);
      return;
    }
    if (cvv.length < 3) {
      setError('Please enter a valid CVV (3-4 digits)');
      setLoading(false);
      return;
    }
    if (expiry.replace('/', '').length < 4) {
      setError('Please enter a valid expiry date (MM/YY)');
      setLoading(false);
      return;
    }

    try {
      const token = localStorage.getItem('token');
      
      const bookingData = {
        campgroundId: booking?.campgroundId || 1,
        campgroundName: booking?.campgroundName || 'Green Valley Pines',
        checkIn: booking?.checkIn || new Date().toISOString().split('T')[0],
        checkOut: booking?.checkOut || new Date(Date.now() + 86400000).toISOString().split('T')[0],
        guests: { adults: booking?.guests || 1, children: 0, pets: 0 },
        totalPrice: booking?.totalPrice || 100,
        specialRequests: booking?.specialRequests || '',
      };

      console.log('📤 Sending booking data:', bookingData);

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
        const bookingId = data.booking.id;
        
        const confirmResponse = await fetch(`http://localhost:5000/api/bookings/${bookingId}/confirm`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
        });

        if (confirmResponse.ok) {
          const confirmData = await confirmResponse.json();
          alert(`✅ Booking confirmed for ${bookingData.campgroundName}!`);
          
          if (onPaymentComplete) {
            onPaymentComplete();
          }
          
          onPaymentSuccess(confirmData.booking);
          onClose();
        } else {
          const errData = await confirmResponse.json();
          setError(errData.message || 'Failed to confirm booking');
        }
      } else {
        setError(data.message || 'Booking failed');
      }
    } catch (err) {
      console.error('❌ Payment error:', err);
      setError('Something went wrong: ' + err.message);
    }
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">💳 Payment</h2>
            <p className="text-sm text-gray-500">Complete your booking</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-2xl">
            ✕
          </button>
        </div>

        <div className="p-6">
          <div className="bg-gray-50 rounded-xl p-4 mb-6">
            <h3 className="font-semibold text-gray-900 mb-2">Booking Summary</h3>
            <div className="space-y-1 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Campground</span>
                <span className="font-medium">{campgroundName}</span>
              </div>
              <div className="flex justify-between">
                <span>Check-in</span>
                <span className="font-medium">{checkIn}</span>
              </div>
              <div className="flex justify-between">
                <span>Check-out</span>
                <span className="font-medium">{checkOut}</span>
              </div>
              <div className="flex justify-between">
                <span>Nights</span>
                <span className="font-medium">{nights}</span>
              </div>
              <div className="flex justify-between">
                <span>Guests</span>
                <span className="font-medium">{guests} adults</span>
              </div>
              <div className="border-t border-gray-200 mt-2 pt-2 flex justify-between font-bold text-gray-900">
                <span>Total</span>
                <span className="text-primary">${totalPrice}</span>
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
                  Card Number
                </label>
                <input
                  type="text"
                  required
                  maxLength="19"
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="4242 4242 4242 4242"
                  value={cardNumber}
                  onChange={handleCardNumberChange}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Cardholder Name
                </label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="John Doe"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Expiry Date
                  </label>
                  <input
                    type="text"
                    required
                    maxLength="5"
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="MM/YY"
                    value={expiry}
                    onChange={handleExpiryChange}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    CVV
                  </label>
                  <input
                    type="password"
                    required
                    maxLength="4"
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="123"
                    value={cvv}
                    onChange={handleCvvChange}
                  />
                </div>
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
                {loading ? '⏳ Processing...' : '💳 Pay Now'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default PaymentModal;