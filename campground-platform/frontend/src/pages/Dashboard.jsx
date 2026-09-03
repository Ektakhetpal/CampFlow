import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('profile'); // ✅ Default to profile for everyone
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
  });
  const [profileMessage, setProfileMessage] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);

  const isAdmin = user?.role === 'admin';

  // ✅ FIRST: Set tab from navigation state (runs immediately)
  useEffect(() => {
    if (location.state?.tab) {
      console.log('📍 Setting tab from location state:', location.state.tab);
      setActiveTab(location.state.tab);
    } else if (isAdmin) {
      // If admin and no tab specified, default to profile
      console.log('👑 Admin with no tab, defaulting to profile');
      setActiveTab('profile');
    }
  }, [location.state?.tab, isAdmin]);

  // ✅ SECOND: Check if admin is trying to access bookings tab (redirect only if needed)
  useEffect(() => {
    // Only redirect if admin AND activeTab is 'bookings' AND we didn't come from a specific state
    if (isAdmin && activeTab === 'bookings' && !location.state?.tab) {
      console.log('🚫 Admin trying to access bookings, redirecting to admin');
      navigate('/admin');
    }
  }, [isAdmin, activeTab, location.state?.tab, navigate]);

  // ✅ Fetch data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          navigate('/login');
          return;
        }

        // ✅ Fetch bookings (only for customers)
        if (!isAdmin) {
          const bookingsRes = await fetch('http://localhost:5000/api/bookings/user', {
            headers: { 
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json',
            }
          });
          
          if (bookingsRes.ok) {
            const data = await bookingsRes.json();
            console.log('✅ Bookings data:', data);
            setBookings(data);
          } else {
            console.log('❌ Bookings error:', bookingsRes.status);
            setBookings([]);
          }
        }

        // ✅ Fetch profile (for both admin and customer)
        const profileRes = await fetch('http://localhost:5000/api/auth/profile', {
          headers: { 
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          }
        });
        
        if (profileRes.ok) {
          const data = await profileRes.json();
          console.log('✅ Profile data:', data);
          setProfileData({
            name: data.name || user?.name || '',
            email: data.email || user?.email || '',
            phone: data.phone || '',
          });
        } else {
          console.log('❌ Profile fetch error:', profileRes.status);
          // Use user data from context as fallback
          if (user) {
            setProfileData({
              name: user.name || '',
              email: user.email || '',
              phone: user.phone || '',
            });
          }
        }

      } catch (error) {
        console.error('❌ Fetch error:', error);
        if (user) {
          setProfileData({
            name: user.name || '',
            email: user.email || '',
            phone: user.phone || '',
          });
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [navigate, user, isAdmin]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const cancelBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/bookings/${bookingId}/cancel`, {
        method: 'PUT',
        headers: { 
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        setBookings(bookings.map(b => 
          b.id === bookingId ? { ...b, status: 'cancelled' } : b
        ));
        alert('✅ Booking cancelled successfully');
      } else {
        const data = await response.json();
        alert(data.message || 'Failed to cancel booking');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Something went wrong');
    }
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setProfileMessage('');
    setIsUpdating(true);

    try {
      const token = localStorage.getItem('token');
      
      if (!token) {
        setProfileMessage('❌ Please login again');
        setIsUpdating(false);
        return;
      }

      const response = await fetch('http://localhost:5000/api/auth/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: profileData.name,
          phone: profileData.phone || '',
        }),
      });

      const data = await response.json();
      console.log('📥 Profile update response:', data);

      if (response.ok) {
        setProfileMessage('✅ Profile updated successfully!');
        const updatedUser = { ...user, name: profileData.name, phone: profileData.phone };
        localStorage.setItem('user', JSON.stringify(updatedUser));
        setTimeout(() => window.location.reload(), 1500);
      } else {
        setProfileMessage('❌ ' + (data.message || 'Failed to update'));
      }
    } catch (error) {
      console.error('❌ Profile update error:', error);
      setProfileMessage('❌ Something went wrong: ' + error.message);
    } finally {
      setIsUpdating(false);
    }
  };

  // ✅ Stats calculation (only for customers)
  const totalBookings = bookings.length;
  const upcomingBookings = bookings.filter(b => 
    b.status === 'pending' || b.status === 'confirmed'
  );
  const cancelledBookings = bookings.filter(b => b.status === 'cancelled');

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-2">⏳</div>
          <p className="text-gray-500">Loading your data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="flex flex-wrap justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              {isAdmin ? 'Admin Profile' : 'My Dashboard'}
            </h1>
            <p className="text-gray-500">Welcome back, {profileData.name || user?.name || 'Guest'}!</p>
          </div>
          <div className="flex gap-3 flex-wrap">
            {/* ✅ My Bookings - ONLY FOR CUSTOMERS */}
            {!isAdmin && (
              <button
                onClick={() => setActiveTab('bookings')}
                className={`px-4 py-2 rounded-lg transition ${
                  activeTab === 'bookings'
                    ? 'bg-primary text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                📅 My Bookings
              </button>
            )}
            {/* ✅ Profile Settings - FOR BOTH */}
            <button
              onClick={() => setActiveTab('profile')}
              className={`px-4 py-2 rounded-lg transition ${
                activeTab === 'profile'
                  ? 'bg-primary text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              👤 Profile Settings
            </button>
            {/* ✅ Admin Dashboard - ONLY FOR ADMIN */}
            {isAdmin && (
              <button
                onClick={() => navigate('/admin')}
                className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
              >
                ⚙️ Admin Dashboard
              </button>
            )}
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
            >
              Logout
            </button>
          </div>
        </div>

        {/* ✅ STATS - ONLY FOR CUSTOMERS */}
        {!isAdmin && bookings.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="text-2xl font-bold text-primary">{totalBookings}</div>
              <div className="text-sm text-gray-500">Total Bookings</div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="text-2xl font-bold text-green-600">{upcomingBookings.length}</div>
              <div className="text-sm text-gray-500">Active</div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="text-2xl font-bold text-red-600">{cancelledBookings.length}</div>
              <div className="text-sm text-gray-500">Cancelled</div>
            </div>
          </div>
        )}

        {/* ============================================ */}
        {/* TAB 1: MY BOOKINGS - ONLY FOR CUSTOMERS */}
        {/* ============================================ */}
        {!isAdmin && activeTab === 'bookings' && (
          <>
            <h2 className="text-xl font-bold text-gray-900 mb-4">My Bookings</h2>
            
            {bookings.length === 0 ? (
              <div className="bg-white rounded-xl p-12 text-center border border-gray-100">
                <div className="text-6xl mb-4">🏕️</div>
                <h3 className="text-xl font-semibold text-gray-900">No Bookings Yet</h3>
                <p className="text-gray-500 mt-2">You haven't made any bookings yet.</p>
                <Link to="/campgrounds" className="inline-block mt-4 px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition">
                  Browse Campgrounds
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {bookings.map((booking) => (
                  <div key={booking.id} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition">
                    <div className="flex flex-wrap justify-between items-start gap-4">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900">
                          {booking.campground_name}
                        </h3>
                        <div className="flex flex-wrap gap-4 mt-1 text-sm text-gray-500">
                          <span>📅 {new Date(booking.check_in).toLocaleDateString()} → {new Date(booking.check_out).toLocaleDateString()}</span>
                          <span>👥 {booking.guests?.adults || 1} guests</span>
                          <span>💰 ${booking.total_price}</span>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          booking.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                          booking.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {booking.status === 'confirmed' ? '✅ Confirmed' :
                           booking.status === 'pending' ? '⏳ Pending' :
                           '❌ Cancelled'}
                        </span>
                        {booking.status !== 'cancelled' && (
                          <button
                            onClick={() => cancelBooking(booking.id)}
                            className="px-3 py-1 text-sm bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition"
                          >
                            Cancel
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* ============================================ */}
        {/* TAB 2: PROFILE SETTINGS - FOR BOTH */}
        {/* ============================================ */}
        {activeTab === 'profile' && (
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Profile Settings</h2>
            <p className="text-gray-500 text-sm mb-6">Manage your profile information</p>
            
            {profileMessage && (
              <div className={`p-3 rounded-lg mb-4 text-sm ${
                profileMessage.includes('✅') ? 'bg-green-50 text-green-700 border border-green-200' : 
                'bg-red-50 text-red-700 border border-red-200'
              }`}>
                {profileMessage}
              </div>
            )}

            <form onSubmit={handleProfileUpdate}>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition"
                    value={profileData.name}
                    onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                    placeholder="Enter your full name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg bg-gray-50 cursor-not-allowed"
                    value={profileData.email}
                    disabled
                  />
                  <p className="text-xs text-gray-400 mt-1">Email cannot be changed</p>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition"
                    value={profileData.phone || ''}
                    onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                    placeholder="+1 234 567 8900"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isUpdating}
                className="mt-6 px-6 py-2.5 bg-primary text-white rounded-lg hover:bg-primary/90 transition font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isUpdating ? '⏳ Updating...' : '💾 Save Changes'}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;