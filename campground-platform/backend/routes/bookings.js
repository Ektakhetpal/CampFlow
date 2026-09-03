const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const auth = require('../middleware/auth');

// Get all bookings for a user
// Get all bookings for a user
router.get('/user', auth, async (req, res) => {
  try {
    console.log('📊 Fetching bookings for user:', req.user.id);
    const bookings = await Booking.find({ userId: req.user.id }).sort({ createdAt: -1 });
    console.log(`📊 Found ${bookings.length} bookings`);
    res.json(bookings);
  } catch (error) {
    console.error('Error fetching bookings:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get booking by ID
router.get('/:id', auth, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    if (booking.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Unauthorized' });
    }
    res.json(booking);
  } catch (error) {
    console.error('Error fetching booking:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create a new booking
router.post('/', auth, async (req, res) => {
  try {
    console.log('📝 Booking request received');
    console.log('📦 Request body:', req.body);
    console.log('👤 User from token:', req.user);

    const {
      campgroundId,
      campgroundName,
      checkIn,
      checkOut,
      guests,
      totalPrice,
      specialRequests,
    } = req.body;

    // Validate required fields
    if (!campgroundId || !campgroundName || !checkIn || !checkOut || !guests) {
      console.log('❌ Missing required fields');
      return res.status(400).json({ 
        message: 'Missing required fields',
        required: ['campgroundId', 'campgroundName', 'checkIn', 'checkOut', 'guests']
      });
    }

    // Validate dates
    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);
    if (isNaN(checkInDate.getTime()) || isNaN(checkOutDate.getTime())) {
      console.log('❌ Invalid date format');
      return res.status(400).json({ message: 'Invalid date format' });
    }
    if (checkInDate >= checkOutDate) {
      console.log('❌ Check-out must be after check-in');
      return res.status(400).json({ message: 'Check-out must be after check-in' });
    }

    const booking = new Booking({
      campgroundId,
      campgroundName,
      userId: req.user.id,
      userEmail: req.user.email,
      checkIn: checkInDate,
      checkOut: checkOutDate,
      guests,
      totalPrice,
      specialRequests: specialRequests || '',
    });

    await booking.save();
    console.log('✅ Booking saved successfully:', booking._id);

    res.status(201).json({
      success: true,
      message: 'Booking created successfully',
      booking,
    });
  } catch (error) {
    console.error('❌ Error creating booking:', error);
    res.status(500).json({ 
      message: 'Server error', 
      error: error.message 
    });
  }
});

// Cancel booking
router.put('/:id/cancel', auth, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    if (booking.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Unauthorized' });
    }
    if (booking.status === 'cancelled') {
      return res.status(400).json({ message: 'Booking already cancelled' });
    }

    booking.status = 'cancelled';
    await booking.save();

    res.json({ message: 'Booking cancelled successfully', booking });
  } catch (error) {
    console.error('Error cancelling booking:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;