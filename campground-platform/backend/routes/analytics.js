const express = require('express');
const router = express.Router();
const { Client } = require('pg');
require('dotenv').config();

// Database connection
const client = new Client({
  connectionString: process.env.DATABASE_URL,
});

// Connect to database if not already connected
let dbConnected = false;

const connectDB = async () => {
  if (!dbConnected) {
    await client.connect();
    dbConnected = true;
    console.log('✅ Analytics DB connected');
  }
  return client;
};

// ✅ ADMIN CHECK MIDDLEWARE (Simple version for PostgreSQL)
const isAdmin = async (req, res, next) => {
  try {
    // Get user from token (assuming user ID is in req.userId from auth middleware)
    const db = await connectDB();
    const result = await db.query('SELECT role FROM users WHERE id = $1', [req.userId]);
    
    if (result.rows.length === 0 || result.rows[0].role !== 'admin') {
      return res.status(403).json({ message: 'Access denied. Admin only.' });
    }
    next();
  } catch (error) {
    console.error('Admin check error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// ✅ GET FULL ANALYTICS DASHBOARD DATA
router.get('/dashboard', async (req, res) => {
  try {
    // Simple admin check - you can add proper auth later
    // For now, we'll skip admin check for testing
    
    console.log('📊 Fetching analytics data...');

    const db = await connectDB();
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfYear = new Date(now.getFullYear(), 0, 1);

    // 1. Total Bookings
    const totalBookingsResult = await db.query('SELECT COUNT(*) FROM bookings');
    const totalBookings = parseInt(totalBookingsResult.rows[0].count);

    // 2. Total Revenue (confirmed bookings only)
    const revenueResult = await db.query(
      "SELECT SUM(total_price) FROM bookings WHERE status = 'confirmed'"
    );
    const totalRevenue = parseFloat(revenueResult.rows[0].sum) || 0;

    // 3. Monthly Revenue
    const monthlyRevenueResult = await db.query(
      "SELECT SUM(total_price) FROM bookings WHERE status = 'confirmed' AND created_at >= $1",
      [startOfMonth]
    );
    const monthlyRevenue = parseFloat(monthlyRevenueResult.rows[0].sum) || 0;

    // 4. Yearly Revenue
    const yearlyRevenueResult = await db.query(
      "SELECT SUM(total_price) FROM bookings WHERE status = 'confirmed' AND created_at >= $1",
      [startOfYear]
    );
    const yearlyRevenue = parseFloat(yearlyRevenueResult.rows[0].sum) || 0;

    // 5. Total Users
    const totalUsersResult = await db.query('SELECT COUNT(*) FROM users');
    const totalUsers = parseInt(totalUsersResult.rows[0].count);

    // 6. Total Campgrounds
    const totalCampgroundsResult = await db.query('SELECT COUNT(*) FROM campgrounds');
    const totalCampgrounds = parseInt(totalCampgroundsResult.rows[0].count) || 4;

    // 7. Occupancy Rate
    const activeBookingsResult = await db.query(
      "SELECT COUNT(*) FROM bookings WHERE status IN ('confirmed', 'pending')"
    );
    const activeBookings = parseInt(activeBookingsResult.rows[0].count);
    
    // Get total sites from campgrounds
    const totalSitesResult = await db.query('SELECT SUM(available_sites) FROM campgrounds');
    const totalSites = parseInt(totalSitesResult.rows[0].sum) || 20;
    
    const occupancyRate = totalSites > 0 ? Math.round((activeBookings / totalSites) * 100) : 0;

    // 8. Cancellation Rate
    const cancelledResult = await db.query(
      "SELECT COUNT(*) FROM bookings WHERE status = 'cancelled'"
    );
    const totalCancelled = parseInt(cancelledResult.rows[0].count);
    const cancellationRate = totalBookings > 0 ? Math.round((totalCancelled / totalBookings) * 100) : 0;

    // 9. Average Stay Duration
    const staysResult = await db.query(
      "SELECT check_in, check_out FROM bookings WHERE status = 'confirmed'"
    );
    let totalNights = 0;
    let stayCount = 0;
    staysResult.rows.forEach(row => {
      if (row.check_in && row.check_out) {
        const diff = new Date(row.check_out) - new Date(row.check_in);
        const nights = Math.ceil(diff / (1000 * 60 * 60 * 24));
        totalNights += nights > 0 ? nights : 1;
        stayCount++;
      }
    });
    const avgStay = stayCount > 0 ? Math.round(totalNights / stayCount) : 0;

    // 10. Monthly Trends (Last 12 months)
    const monthlyTrends = [];
    for (let i = 11; i >= 0; i--) {
      const monthDate = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const nextMonth = new Date(now.getFullYear(), now.getMonth() - i + 1, 1);
      
      const monthBookingsResult = await db.query(
        "SELECT COUNT(*) as count, COALESCE(SUM(total_price), 0) as revenue FROM bookings WHERE created_at >= $1 AND created_at < $2",
        [monthDate, nextMonth]
      );
      
      monthlyTrends.push({
        month: monthDate.toLocaleString('default', { month: 'short' }),
        year: monthDate.getFullYear(),
        bookings: parseInt(monthBookingsResult.rows[0].count),
        revenue: parseFloat(monthBookingsResult.rows[0].revenue)
      });
    }

    // 11. Popular Campgrounds
    const popularResult = await db.query(
      "SELECT campground_name, COUNT(*) as bookings, COALESCE(SUM(total_price), 0) as revenue FROM bookings WHERE status = 'confirmed' GROUP BY campground_name ORDER BY bookings DESC LIMIT 5"
    );

    // 12. Recent Bookings
    const recentResult = await db.query(
      "SELECT id, campground_name, total_price, status, created_at, guests FROM bookings ORDER BY created_at DESC LIMIT 5"
    );

    // 13. Revenue by Campground
    const revenueByCampResult = await db.query(
      "SELECT campground_name, COALESCE(SUM(total_price), 0) as revenue, COUNT(*) as bookings FROM bookings WHERE status = 'confirmed' GROUP BY campground_name ORDER BY revenue DESC"
    );

    res.json({
      overview: {
        totalBookings,
        totalRevenue: Math.round(totalRevenue),
        monthlyRevenue: Math.round(monthlyRevenue),
        yearlyRevenue: Math.round(yearlyRevenue),
        totalUsers,
        totalCampgrounds,
        occupancyRate,
        cancellationRate,
        avgStayDays: avgStay
      },
      monthlyTrends,
      popularCampgrounds: popularResult.rows,
      recentBookings: recentResult.rows,
      revenueByCampground: revenueByCampResult.rows
    });

  } catch (error) {
    console.error('❌ Analytics error:', error);
    res.status(500).json({ message: 'Server error: ' + error.message });
  }
});

// ✅ GET CAMPGROUND-SPECIFIC ANALYTICS
router.get('/campground/:id', async (req, res) => {
  try {
    const campgroundId = parseInt(req.params.id);
    const db = await connectDB();

    const bookingsResult = await db.query(
      "SELECT * FROM bookings WHERE campground_id = $1 AND status = 'confirmed'",
      [campgroundId]
    );
    const bookings = bookingsResult.rows;

    const totalRevenue = bookings.reduce((sum, b) => sum + parseFloat(b.total_price || 0), 0);
    const totalBookings = bookings.length;

    // Monthly revenue for this campground
    const now = new Date();
    const monthlyRevenue = [];
    for (let i = 11; i >= 0; i--) {
      const monthDate = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const nextMonth = new Date(now.getFullYear(), now.getMonth() - i + 1, 1);
      
      const monthBookings = bookings.filter(b => {
        const bDate = new Date(b.created_at);
        return bDate >= monthDate && bDate < nextMonth;
      });
      
      monthlyRevenue.push({
        month: monthDate.toLocaleString('default', { month: 'short' }),
        bookings: monthBookings.length,
        revenue: monthBookings.reduce((sum, b) => sum + parseFloat(b.total_price || 0), 0)
      });
    }

    // Guest count
    let totalGuests = 0;
    bookings.forEach(b => {
      const guests = b.guests || {};
      totalGuests += (guests.adults || 1) + (guests.children || 0);
    });

    res.json({
      totalBookings,
      totalRevenue: Math.round(totalRevenue),
      averagePrice: totalBookings > 0 ? Math.round(totalRevenue / totalBookings) : 0,
      totalGuests,
      monthlyRevenue,
      recentBookings: bookings.slice(0, 5)
    });

  } catch (error) {
    console.error('❌ Campground analytics error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// ✅ GET REVENUE TRENDS
router.get('/revenue-trends', async (req, res) => {
  try {
    const db = await connectDB();
    const now = new Date();
    const trends = [];

    for (let i = 11; i >= 0; i--) {
      const monthDate = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const nextMonth = new Date(now.getFullYear(), now.getMonth() - i + 1, 1);
      
      const result = await db.query(
        "SELECT COALESCE(SUM(total_price), 0) as revenue, COUNT(*) as bookings FROM bookings WHERE status = 'confirmed' AND created_at >= $1 AND created_at < $2",
        [monthDate, nextMonth]
      );
      
      trends.push({
        month: monthDate.toLocaleString('default', { month: 'short' }),
        revenue: parseFloat(result.rows[0].revenue),
        bookings: parseInt(result.rows[0].bookings)
      });
    }

    res.json(trends);
  } catch (error) {
    console.error('❌ Revenue trends error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;