const mongoose = require('mongoose');

const campgroundSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  location: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    default: '🏕️',
  },
  images: {
    type: [String],
    default: [],
  },
  description: {
    type: String,
    required: true,
  },
  longDescription: {
    type: String,
  },
  price: {
    type: Number,
    required: true,
  },
  rating: {
    type: Number,
    default: 4.5,
  },
  reviews: {
    type: Number,
    default: 0,
  },
  amenities: {
    type: [String],
    default: [],
  },
  activities: {
    type: [String],
    default: [],
  },
  checkIn: {
    type: String,
    default: '3:00 PM',
  },
  checkOut: {
    type: String,
    default: '11:00 AM',
  },
  policies: {
    type: [String],
    default: [],
  },
  availableSites: {
    type: Number,
    default: 10,
  },
  isFeatured: {
    type: Boolean,
    default: false,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Campground', campgroundSchema);