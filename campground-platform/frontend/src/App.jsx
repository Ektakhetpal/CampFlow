import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Homepage from './components/Homepage';
import Campgrounds from './components/Campgrounds';
import CampgroundDetail from './pages/CampgroundDetail';
import Login from './pages/Login';
import Register from './pages/Register';
import About from './pages/About';
import FAQ from './pages/FAQ';
import Contact from './pages/Contact';
import Dashboard from './pages/Dashboard';
import AdminDashboard from './pages/AdminDashboard';
import AdminCampgrounds from './pages/AdminCampgrounds';
import AdminBookings from './pages/AdminBookings';
import AdminUsers from './pages/AdminUsers';
import AdminAnalytics from './pages/AdminAnalytics'; // ✅ ADDED
import ProtectedRoute from './components/ProtectedRoute';
import RoleBasedRoute from './components/RoleBasedRoute';
import CampsiteMapPage from './pages/CampsiteMapPage';
import './App.css';

// ✅ GLOBAL SCROLL TO TOP
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <AuthProvider>
        <div className="min-h-screen bg-gray-50 flex flex-col">
          <Navbar />
          <main className="flex-1">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Homepage />} />
              <Route path="/campgrounds" element={<Campgrounds />} />
              <Route path="/campground/:id" element={<CampgroundDetail />} />
              <Route path="/about" element={<About />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/campground/map" element={<CampsiteMapPage />} />
              <Route path="/campground/map/:id" element={<CampsiteMapPage />} />

              {/* Dashboard */}
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <RoleBasedRoute allowedRoles={['customer', 'admin']}>
                      <Dashboard />
                    </RoleBasedRoute>
                  </ProtectedRoute>
                }
              />

              {/* Admin Routes */}
              <Route
                path="/admin"
                element={
                  <ProtectedRoute>
                    <RoleBasedRoute allowedRoles={['admin']}>
                      <AdminDashboard />
                    </RoleBasedRoute>
                  </ProtectedRoute>
                }
              />

              {/* ✅ ADDED - Analytics Route */}
              <Route
                path="/admin/analytics"
                element={
                  <ProtectedRoute>
                    <RoleBasedRoute allowedRoles={['admin']}>
                      <AdminAnalytics />
                    </RoleBasedRoute>
                  </ProtectedRoute>
                }
              />

              <Route
                path="/admin/campgrounds"
                element={
                  <ProtectedRoute>
                    <RoleBasedRoute allowedRoles={['admin']}>
                      <AdminCampgrounds />
                    </RoleBasedRoute>
                  </ProtectedRoute>
                }
              />

              <Route
                path="/admin/bookings"
                element={
                  <ProtectedRoute>
                    <RoleBasedRoute allowedRoles={['admin']}>
                      <AdminBookings />
                    </RoleBasedRoute>
                  </ProtectedRoute>
                }
              />

              <Route
                path="/admin/users"
                element={
                  <ProtectedRoute>
                    <RoleBasedRoute allowedRoles={['admin']}>
                      <AdminUsers />
                    </RoleBasedRoute>
                  </ProtectedRoute>
                }
              />
            </Routes>
          </main>
          <Footer />
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;