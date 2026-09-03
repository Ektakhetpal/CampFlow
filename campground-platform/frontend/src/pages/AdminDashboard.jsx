import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import AdminSidebar from '../components/AdminSidebar';
import { Link } from 'react-router-dom';

function AdminDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalCampgrounds: 0,
    totalBookings: 0,
    totalUsers: 0,
    totalRevenue: 0,
    activeBookings: 0,
    cancelledBookings: 0,
  });
  const [recentBookings, setRecentBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem('token');
        console.log('🔑 Token:', token);

        if (!token) {
          setError('No token found. Please login again.');
          setLoading(false);
          return;
        }

        console.log('📤 Fetching admin stats...');
        const response = await fetch('http://localhost:5000/api/admin/stats', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        });

        console.log('📥 Response status:', response.status);

        if (response.ok) {
          const data = await response.json();
          console.log('✅ Stats data:', data);
          setStats({
            totalCampgrounds: data.totalCampgrounds || 4,
            totalBookings: data.totalBookings || 0,
            totalUsers: data.totalUsers || 0,
            totalRevenue: data.totalRevenue || 0,
            activeBookings: data.activeBookings || 0,
            cancelledBookings: data.cancelledBookings || 0,
          });
          setRecentBookings(data.recentBookings || []);
        } else if (response.status === 403) {
          setError('❌ Admin access required. Your account is not admin.');
        } else {
          const err = await response.json();
          setError(err.message || 'Failed to load stats');
        }
      } catch (err) {
        console.error('❌ Fetch error:', err);
        setError('Connection error: ' + err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen">
        <AdminSidebar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="text-4xl mb-2">⏳</div>
            <p className="text-gray-500">Loading dashboard...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen">
        <AdminSidebar />
        <div className="flex-1 flex items-center justify-center">
          <div className="bg-white p-8 rounded-2xl shadow-lg max-w-md w-full text-center">
            <div className="text-4xl mb-4">🚫</div>
            <h2 className="text-xl font-bold text-red-600 mb-2">Access Denied</h2>
            <p className="text-gray-500">{error}</p>
            <button
              onClick={() => window.location.href = '/'}
              className="mt-4 px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90"
            >
              Go Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  const statCards = [
    { label: 'Total Campgrounds', value: stats.totalCampgrounds, icon: '🏕️', color: 'text-blue-600', link: '/admin/campgrounds' },
    { label: 'Total Bookings', value: stats.totalBookings, icon: '📅', color: 'text-green-600', link: '/admin/bookings' },
    { label: 'Active Bookings', value: stats.activeBookings, icon: '✅', color: 'text-emerald-600', link: '/admin/bookings' },
    { label: 'Cancelled Bookings', value: stats.cancelledBookings, icon: '❌', color: 'text-red-600', link: '/admin/bookings' },
    { label: 'Total Users', value: stats.totalUsers, icon: '👤', color: 'text-purple-600', link: '/admin/users' },
    { label: 'Total Revenue', value: `$${stats.totalRevenue}`, icon: '💰', color: 'text-yellow-600', link: '#' },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      <AdminSidebar />
      
      <div className="flex-1 p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-gray-500">Welcome back, {user?.name}!</p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          {statCards.map((stat, index) => (
            <Link to={stat.link} key={index}>
              <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition cursor-pointer">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{stat.icon}</span>
                  <div>
                    <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
                    <div className="text-sm text-gray-500">{stat.label}</div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-4 gap-4 mb-6">
          {/* ✅ ADDED - Analytics Card */}
          <Link to="/admin/analytics" className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 shadow-sm border border-blue-200 hover:shadow-md transition text-center group">
            <div className="text-4xl mb-2 group-hover:scale-110 transition">📈</div>
            <h3 className="font-semibold text-blue-900">Analytics</h3>
            <p className="text-sm text-blue-700">View insights & reports</p>
            <span className="inline-block mt-2 text-xs bg-blue-200 text-blue-800 px-2 py-0.5 rounded-full">New</span>
          </Link>
          
          <Link to="/admin/campgrounds" className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition text-center">
            <div className="text-4xl mb-2">➕</div>
            <h3 className="font-semibold text-gray-900">Add Campground</h3>
            <p className="text-sm text-gray-500">Create a new campground</p>
          </Link>
          <Link to="/admin/bookings" className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition text-center">
            <div className="text-4xl mb-2">📋</div>
            <h3 className="font-semibold text-gray-900">View All Bookings</h3>
            <p className="text-sm text-gray-500">Manage all reservations</p>
          </Link>
          <Link to="/admin/users" className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition text-center">
            <div className="text-4xl mb-2">👥</div>
            <h3 className="font-semibold text-gray-900">Manage Users</h3>
            <p className="text-sm text-gray-500">View and manage users</p>
          </Link>
        </div>

        {/* Recent Bookings */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold text-gray-900">Recent Bookings</h2>
            <Link to="/admin/bookings" className="text-sm text-primary hover:underline">
              View All →
            </Link>
          </div>
          
          {recentBookings.length === 0 ? (
            <p className="text-gray-500">No bookings yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-2 text-left text-gray-600">#</th>
                    <th className="px-4 py-2 text-left text-gray-600">Campground</th>
                    <th className="px-4 py-2 text-left text-gray-600">Check In</th>
                    <th className="px-4 py-2 text-left text-gray-600">Check Out</th>
                    <th className="px-4 py-2 text-left text-gray-600">Guests</th>
                    <th className="px-4 py-2 text-left text-gray-600">Amount</th>
                    <th className="px-4 py-2 text-left text-gray-600">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentBookings.map((booking, index) => (
                    <tr key={booking.id} className="border-t border-gray-100 hover:bg-gray-50 transition">
                      <td className="px-4 py-2 text-gray-500">{index + 1}</td>
                      <td className="px-4 py-2 font-medium">{booking.campground_name}</td>
                      <td className="px-4 py-2">
                        {booking.check_in ? new Date(booking.check_in).toLocaleDateString() : 'N/A'}
                      </td>
                      <td className="px-4 py-2">
                        {booking.check_out ? new Date(booking.check_out).toLocaleDateString() : 'N/A'}
                      </td>
                      <td className="px-4 py-2">{booking.guests?.adults || 1} adults</td>
                      <td className="px-4 py-2 font-semibold">${booking.total_price || 0}</td>
                      <td className="px-4 py-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          booking.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                          booking.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {booking.status === 'confirmed' ? '✅ Confirmed' :
                           booking.status === 'pending' ? '⏳ Pending' :
                           '❌ Cancelled'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;