import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsDropdownOpen(false);
  };

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/campgrounds', label: 'Campgrounds' },
    { path: '/about', label: 'About' },
    { path: '/faq', label: 'FAQ' },
    { path: '/contact', label: 'Contact' },
    // Add in navLinks array
{ path: '/campground/map', label: 'Map' },
  ];

  const getInitials = (name) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const isAdmin = user?.role === 'admin';

  return (
    <nav className="bg-gradient-to-r from-primary to-secondary shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition">
            <span className="text-2xl">🏕️</span>
            <span className="text-xl font-bold text-white">CampFlow</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="px-4 py-2 text-sm font-medium text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition"
              >
                {link.label}
              </Link>
            ))}

            {isAuthenticated ? (
              <div className="relative ml-2">
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-white hover:bg-white/10 rounded-lg transition"
                >
                  <span className="w-8 h-8 rounded-full bg-accent text-primary flex items-center justify-center text-xs font-semibold">
                    {getInitials(user?.name)}
                  </span>
                  <span className="text-white">{user?.name?.split(' ')[0]}</span>
                  <svg className={`w-4 h-4 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {/* Dropdown Menu */}
                {isDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-100 py-1 z-50">
                    <div className="px-4 py-3 border-b border-gray-100">
                      <p className="text-sm font-semibold text-gray-900">{user?.name}</p>
                      <p className="text-xs text-gray-500 truncate">{user?.email}</p>
                    </div>

                    {isAdmin ? (
                      <>
                        {/* Admin Dashboard */}
                        <Link
                          to="/admin"
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-yellow-600 hover:bg-yellow-50 transition"
                          onClick={() => setIsDropdownOpen(false)}
                        >
                          <span>⚙️</span> Admin Dashboard
                        </Link>
                        {/* Profile Settings */}
                        <Link
                          to="/dashboard"
                          state={{ tab: 'profile' }}
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition"
                          onClick={() => setIsDropdownOpen(false)}
                        >
                          <span>👤</span> Profile Settings
                        </Link>
                        {/* My Bookings - Removed for Admin */}
                      </>
                    ) : (
                      <>
                        {/* Customer Dashboard */}
                        <Link
                          to="/dashboard"
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition"
                          onClick={() => setIsDropdownOpen(false)}
                        >
                          <span>📊</span> Dashboard
                        </Link>
                        {/* Profile Settings */}
                        <Link
                          to="/dashboard"
                          state={{ tab: 'profile' }}
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition"
                          onClick={() => setIsDropdownOpen(false)}
                        >
                          <span>👤</span> Profile Settings
                        </Link>
                        {/* My Bookings */}
                        <Link
                          to="/dashboard"
                          state={{ tab: 'bookings' }}
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition"
                          onClick={() => setIsDropdownOpen(false)}
                        >
                          <span>📅</span> My Bookings
                        </Link>
                      </>
                    )}

                    <hr className="my-1" />
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-3 w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition"
                    >
                      <span>🚪</span> Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2 ml-2">
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-medium text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition"
                >
                  Log In
                </Link>
                <Link
                  to="/register"
                  className="px-5 py-2 text-sm font-medium text-primary bg-accent hover:bg-pink-300 rounded-lg transition"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-white hover:text-accent rounded-lg hover:bg-white/10 transition"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-white/20 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="block px-4 py-2.5 text-sm font-medium text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}

            {isAuthenticated ? (
              <>
                <div className="px-4 py-3 mt-2 bg-white/10 rounded-lg">
                  <p className="text-sm font-semibold text-white">{user?.name}</p>
                  <p className="text-xs text-white/60 truncate">{user?.email}</p>
                </div>

                {isAdmin ? (
                  <>
                    {/* Admin Dashboard */}
                    <Link
                      to="/admin"
                      className="block px-4 py-2.5 text-sm font-medium text-yellow-300 hover:text-yellow-200 hover:bg-white/10 rounded-lg transition"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      ⚙️ Admin Dashboard
                    </Link>
                    {/* Profile Settings */}
                    <Link
                      to="/dashboard"
                      state={{ tab: 'profile' }}
                      className="block px-4 py-2.5 text-sm font-medium text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      👤 Profile Settings
                    </Link>
                    {/* My Bookings - Removed for Admin */}
                  </>
                ) : (
                  <>
                    <Link
                      to="/dashboard"
                      className="block px-4 py-2.5 text-sm font-medium text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      📊 Dashboard
                    </Link>
                    <Link
                      to="/dashboard"
                      state={{ tab: 'profile' }}
                      className="block px-4 py-2.5 text-sm font-medium text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      👤 Profile Settings
                    </Link>
                    <Link
                      to="/dashboard"
                      state={{ tab: 'bookings' }}
                      className="block px-4 py-2.5 text-sm font-medium text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      📅 My Bookings
                    </Link>
                  </>
                )}

                <button
                  onClick={() => {
                    handleLogout();
                    setIsMenuOpen(false);
                  }}
                  className="block w-full text-left px-4 py-2.5 text-sm font-medium text-red-300 hover:bg-white/10 rounded-lg transition"
                >
                  🚪 Sign Out
                </button>
              </>
            ) : (
              <div className="flex flex-col gap-2 px-4 pt-2">
                <Link
                  to="/login"
                  className="block text-center px-4 py-2.5 text-sm font-medium text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Log In
                </Link>
                <Link
                  to="/register"
                  className="block text-center px-4 py-2.5 text-sm font-medium text-primary bg-accent hover:bg-pink-300 rounded-lg transition"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;