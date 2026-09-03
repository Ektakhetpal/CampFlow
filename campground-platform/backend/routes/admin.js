const express = require('express');
const router = express.Router();
const Campground = require('../models/Campground');
const Booking = require('../models/Booking');
const User = require('../models/User');
const auth = require('../middleware/auth');

// ✅ TEST ROUTE
router.get('/test', (req, res) => {
  res.json({ message: '✅ Admin route is working!' });
});

// ✅ ADMIN CHECK MIDDLEWARE
const isAdmin = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user || user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied. Admin only.' });
    }
    next();
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// ✅ DASHBOARD STATS
router.get('/stats', auth, isAdmin, async (req, res) => {
  try {
    console.log('📊 Fetching admin stats...');
    
    const totalCampgrounds = await Campground.countDocuments();
    const totalBookings = await Booking.countDocuments();
    const totalUsers = await User.countDocuments();
    
    const bookings = await Booking.find({ status: 'confirmed' });
    const totalRevenue = bookings.reduce((sum, b) => sum + b.totalPrice, 0);
    
    const recentBookings = await Booking.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .populate('userId', 'name email');
    
    res.json({
      totalCampgrounds,
      totalBookings,
      totalUsers,
      totalRevenue,
      recentBookings,
    });
  } catch (error) {
    console.error('Stats error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// ✅ CAMPGROUNDS CRUD
router.get('/campgrounds', auth, isAdmin, async (req, res) => {
  try {
    const campgrounds = await Campground.find().sort({ createdAt: -1 });
    res.json(campgrounds);
  } catch (error) {
    console.error('Error fetching campgrounds:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/campgrounds', auth, isAdmin, async (req, res) => {
  try {
    const campground = new Campground(req.body);
    await campground.save();
    res.status(201).json({ message: 'Campground created', campground });
  } catch (error) {
    console.error('Error creating campground:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.put('/campgrounds/:id', auth, isAdmin, async (req, res) => {
  try {
    const campground = await Campground.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ message: 'Campground updated', campground });
  } catch (error) {
    console.error('Error updating campground:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.delete('/campgrounds/:id', auth, isAdmin, async (req, res) => {
  try {
    await Campground.findByIdAndDelete(req.params.id);
    res.json({ message: 'Campground deleted' });
  } catch (error) {
    console.error('Error deleting campground:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// ✅ BOOKINGS
router.get('/bookings', auth, isAdmin, async (req, res) => {
  try {
    const bookings = await Booking.find()
      .sort({ createdAt: -1 })
      .populate('userId', 'name email');
    res.json(bookings);
  } catch (error) {
    console.error('Error fetching bookings:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.put('/bookings/:id/status', auth, isAdmin, async (req, res) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findByIdAndUpdate(req.params.id, { status }, { new: true });
    res.json({ message: `Booking ${status}`, booking });
  } catch (error) {
    console.error('Error updating booking:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// ✅ USERS
router.get('/users', auth, isAdmin, async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.delete('/users/:id', auth, isAdmin, async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'User deleted' });
  } catch (error) {
    console.error('Error deleting user:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;