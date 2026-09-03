const express = require('express');
const router = express.Router();
const Payment = require('../models/Payment');
const Booking = require('../models/Booking');
const auth = require('../middleware/auth');

// Create payment
router.post('/', auth, async (req, res) => {
  try {
    console.log('📝 Payment request received:', req.body);

    const { bookingId, amount, cardLast4, cardBrand } = req.body;

    // Check if booking exists
    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Check if user owns this booking
    if (booking.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    // Generate transaction ID
    const transactionId = 'TXN-' + Date.now() + '-' + Math.random().toString(36).substring(2, 8).toUpperCase();

    // Create payment
    const payment = new Payment({
      bookingId,
      userId: req.user.id,
      amount,
      transactionId,
      cardLast4: cardLast4 || '4242',
      cardBrand: cardBrand || 'Visa',
      status: 'completed',
    });

    await payment.save();
    console.log('✅ Payment saved:', payment._id);

    // Update booking status
    booking.status = 'confirmed';
    await booking.save();

    res.status(201).json({
      success: true,
      message: 'Payment successful',
      payment,
    });
  } catch (error) {
    console.error('❌ Payment error:', error);
    res.status(500).json({
      message: 'Server error',
      error: error.message,
    });
  }
});

// Get payment by booking ID
router.get('/booking/:bookingId', auth, async (req, res) => {
  try {
    const payment = await Payment.findOne({ bookingId: req.params.bookingId });
    if (!payment) {
      return res.status(404).json({ message: 'Payment not found' });
    }
    if (payment.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Unauthorized' });
    }
    res.json(payment);
  } catch (error) {
    console.error('Error fetching payment:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all payments for a user
router.get('/user', auth, async (req, res) => {
  try {
    const payments = await Payment.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(payments);
  } catch (error) {
    console.error('Error fetching payments:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;