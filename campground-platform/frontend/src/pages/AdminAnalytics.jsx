import { useState, useEffect } from 'react';
import AdminSidebar from '../components/AdminSidebar';
import { useAuth } from '../context/AuthContext';

function AdminAnalytics() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [analytics, setAnalytics] = useState({
    overview: {},
    monthlyTrends: [],
    popularCampgrounds: [],
    recentBookings: [],
    revenueByCampground: []
  });

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      
      if (!token) {
        setError('Please login to view analytics');
        setLoading(false);
        return;
      }

      const response = await fetch('http://localhost:5000/api/analytics/dashboard', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.status === 403) {
        setError('❌ Admin access required');
        setLoading(false);
        return;
      }

      if (response.ok) {
        const data = await response.json();
        console.log('📊 Analytics data:', data);
        setAnalytics(data);
        setError('');
      } else {
        setError('Failed to load analytics data');
      }
    } catch (err) {
      console.error('❌ Analytics fetch error:', err);
      setError('Connection error: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen">
        <AdminSidebar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="text-4xl mb-2">📊</div>
            <p className="text-gray-500">Loading analytics...</p>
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
              onClick={() => window.location.href = '/admin'}
              className="mt-4 px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  const { overview, monthlyTrends, popularCampgrounds, recentBookings, revenueByCampground } = analytics;

  // Overview Cards
  const statCards = [
    { 
      label: 'Total Revenue', 
      value: `$${overview.totalRevenue?.toLocaleString() || 0}`, 
      icon: '💰', 
      color: 'text-green-600',
      sub: `Monthly: $${overview.monthlyRevenue?.toLocaleString() || 0}`
    },
    { 
      label: 'Total Bookings', 
      value: overview.totalBookings || 0, 
      icon: '📅', 
      color: 'text-blue-600',
      sub: `${overview.totalUsers || 0} total users`
    },
    { 
      label: 'Occupancy Rate', 
      value: `${overview.occupancyRate || 0}%`, 
      icon: '🏕️', 
      color: 'text-purple-600',
      sub: `${overview.totalCampgrounds || 0} campgrounds`
    },
    { 
      label: 'Cancellation Rate', 
      value: `${overview.cancellationRate || 0}%`, 
      icon: '❌', 
      color: 'text-red-600',
      sub: `Avg stay: ${overview.avgStayDays || 0} days`
    },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      <AdminSidebar />
      <div className="flex-1 p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">📊 Analytics Dashboard</h1>
            <p className="text-gray-500">Welcome back, {user?.name || 'Admin'}!</p>
          </div>
          <button
            onClick={fetchAnalytics}
            className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition flex items-center gap-2"
          >
            <span>🔄</span> Refresh Data
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {statCards.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{stat.icon}</span>
                <div>
                  <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
                  <div className="text-sm text-gray-500">{stat.label}</div>
                  <div className="text-xs text-gray-400">{stat.sub}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Monthly Trends Chart */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">📈 Monthly Trends</h2>
          {monthlyTrends && monthlyTrends.length > 0 ? (
            <div className="overflow-x-auto">
              <div className="flex gap-4 min-w-[600px] items-end">
                {monthlyTrends.map((month, index) => {
                  const maxBookings = Math.max(...monthlyTrends.map(m => m.bookings), 1);
                  const height = Math.max(20, (month.bookings / maxBookings) * 150);
                  
                  return (
                    <div key={index} className="flex-1 text-center">
                      <div className="text-xs text-gray-500 mb-1">{month.month}</div>
                      <div 
                        className="bg-primary/80 rounded-t-lg mx-auto transition-all hover:bg-primary"
                        style={{ 
                          height: `${height}px`,
                          width: '100%',
                          maxWidth: '40px',
                          minHeight: '20px'
                        }}
                      >
                        <div className="text-white text-xs pt-1 font-semibold">
                          {month.bookings > 0 ? month.bookings : ''}
                        </div>
                      </div>
                      <div className="text-xs text-gray-400 mt-1">
                        ${month.revenue || 0}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <p className="text-gray-500 text-center py-4">No data available yet</p>
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Popular Campgrounds */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-lg font-bold text-gray-900 mb-4">🔥 Popular Campgrounds</h2>
            {popularCampgrounds && popularCampgrounds.length > 0 ? (
              <div className="space-y-3">
                {popularCampgrounds.map((camp, index) => (
                  <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                    <div>
                      <span className="font-medium text-gray-900">{camp.campground_name || 'Unknown'}</span>
                      <div className="text-xs text-gray-500">{camp.bookings} bookings</div>
                    </div>
                    <div className="text-sm font-semibold text-primary">
                      ${(camp.revenue || 0).toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-4">No data yet</p>
            )}
          </div>

          {/* Revenue by Campground */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-lg font-bold text-gray-900 mb-4">💰 Revenue by Campground</h2>
            {revenueByCampground && revenueByCampground.length > 0 ? (
              <div className="space-y-3">
                {revenueByCampground.slice(0, 5).map((camp, index) => (
                  <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                    <div>
                      <span className="font-medium text-gray-900">{camp.campground_name || 'Unknown'}</span>
                      <div className="text-xs text-gray-500">{camp.bookings} bookings</div>
                    </div>
                    <div className="text-sm font-semibold text-green-600">
                      ${(camp.revenue || 0).toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-4">No revenue data yet</p>
            )}
          </div>
        </div>

        {/* Recent Bookings */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mt-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold text-gray-900">📋 Recent Bookings</h2>
            <span className="text-xs text-gray-400">Latest 5 bookings</span>
          </div>
          {recentBookings && recentBookings.length > 0 ? (
            <div className="space-y-2">
              {recentBookings.map((booking, index) => (
                <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition text-sm">
                  <div>
                    <span className="font-medium text-gray-900">{booking.campground_name}</span>
                    <div className="text-xs text-gray-500">
                      {booking.guests?.adults || 1} guests • ${booking.total_price || 0}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-gray-400">
                      {booking.created_at ? new Date(booking.created_at).toLocaleDateString() : ''}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      booking.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                      booking.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {booking.status || 'pending'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-4">No recent bookings</p>
          )}
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-4 mt-6">
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-4 border border-blue-200">
            <h3 className="font-semibold text-blue-900">📊 Export Report</h3>
            <p className="text-sm text-blue-700">Download monthly report as CSV</p>
            <button 
              onClick={() => alert('📊 Exporting report... (CSV download would work here)')}
              className="mt-2 px-4 py-1.5 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition"
            >
              Download CSV
            </button>
          </div>
          <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-xl p-4 border border-green-200">
            <h3 className="font-semibold text-green-900">📈 Revenue Goals</h3>
            <p className="text-sm text-green-700">Set monthly revenue targets</p>
            <button 
              onClick={() => alert('🎯 Set a revenue goal!')}
              className="mt-2 px-4 py-1.5 bg-green-600 text-white rounded-lg text-sm hover:bg-green-700 transition"
            >
              Set Goal
            </button>
          </div>
          <div className="bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl p-4 border border-purple-200">
            <h3 className="font-semibold text-purple-900">📧 Send Report</h3>
            <p className="text-sm text-purple-700">Email analytics to management</p>
            <button 
              onClick={() => alert('📧 Send report to management!')}
              className="mt-2 px-4 py-1.5 bg-purple-600 text-white rounded-lg text-sm hover:bg-purple-700 transition"
            >
              Send Email
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminAnalytics;