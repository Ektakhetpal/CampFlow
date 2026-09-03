import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function AdminSidebar() {
  const location = useLocation();
  const { logout } = useAuth();

  const menuItems = [
    { path: '/admin', icon: '📊', label: 'Dashboard' },
    { path: '/admin/analytics', icon: '📈', label: 'Analytics' }, // ✅ ADDED
    { path: '/admin/campgrounds', icon: '🏕️', label: 'Campgrounds' },
    { path: '/admin/bookings', icon: '📅', label: 'Bookings' },
    { path: '/admin/users', icon: '👤', label: 'Users' },
  ];

  const isActive = (path) => {
    if (path === '/admin') {
      return location.pathname === '/admin';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="w-64 bg-white border-r border-gray-200 min-h-screen p-4 sticky top-0 flex flex-col shadow-sm">
      {/* Logo */}
      <div className="flex items-center gap-2 mb-8 px-2">
        <span className="text-2xl">🏕️</span>
        <span className="text-xl font-bold text-gray-800">Admin Panel</span>
      </div>

      {/* Menu */}
      <nav className="space-y-1 flex-1">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
              isActive(item.path)
                ? 'bg-primary text-white'
                : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
            }`}
          >
            <span>{item.icon}</span>
            <span className="font-medium">{item.label}</span>
          </Link>
        ))}
      </nav>

      {/* Bottom */}
      <div className="border-t border-gray-200 pt-4 space-y-2">
        <Link
          to="/dashboard"
          state={{ tab: 'profile' }}
          className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition"
        >
          <span>👤</span> Profile Settings
        </Link>
        <Link
          to="/"
          className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition"
        >
          <span>🏠</span> Back to Site
        </Link>
        <button
          onClick={logout}
          className="flex items-center gap-3 w-full px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition"
        >
          <span>🚪</span> Logout
        </button>
      </div>
    </div>
  );
}

export default AdminSidebar;