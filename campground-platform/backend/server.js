const express = require('express');
const { Client } = require('pg');
const cors = require('cors');
require('dotenv').config();

// ✅ Import routes
const analyticsRoutes = require('./routes/analytics');

const app = express();
app.use(cors());
app.use(express.json());

const client = new Client({
  connectionString: process.env.DATABASE_URL,
});

// Database connection and table creation
client.connect()
  .then(() => {
    console.log('✅ PostgreSQL connected');
    
    return client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        phone TEXT,
        role TEXT DEFAULT 'customer',
        created_at TIMESTAMP DEFAULT NOW()
      )
    `);
  })
  .then(() => {
    console.log('✅ Users table ready');
    return client.query(`
      CREATE TABLE IF NOT EXISTS bookings (
        id SERIAL PRIMARY KEY,
        campground_id INTEGER NOT NULL,
        campground_name TEXT NOT NULL,
        user_id INTEGER NOT NULL DEFAULT 1,
        check_in DATE NOT NULL,
        check_out DATE NOT NULL,
        guests JSONB,
        total_price DECIMAL(10,2) NOT NULL,
        special_requests TEXT,
        status TEXT DEFAULT 'pending',
        created_at TIMESTAMP DEFAULT NOW()
      )
    `);
  })
  .then(() => {
    console.log('✅ Bookings table ready');
    return client.query(`
      CREATE TABLE IF NOT EXISTS campgrounds (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        location TEXT NOT NULL,
        image TEXT,
        description TEXT,
        price DECIMAL(10,2) NOT NULL,
        available_sites INTEGER DEFAULT 10,
        rating DECIMAL(3,2) DEFAULT 4.5,
        reviews INTEGER DEFAULT 0,
        amenities TEXT[],
        activities TEXT[],
        policies TEXT[],
        check_in TEXT DEFAULT '3:00 PM',
        check_out TEXT DEFAULT '11:00 AM',
        is_featured BOOLEAN DEFAULT FALSE,
        is_active BOOLEAN DEFAULT TRUE,
        created_at TIMESTAMP DEFAULT NOW()
      )
    `);
  })
  .then(() => {
    console.log('✅ Campgrounds table ready');
    return client.query('SELECT COUNT(*) FROM campgrounds');
  })
  .then((result) => {
    const count = parseInt(result.rows[0].count);
    if (count === 0) {
      console.log('📝 Inserting sample campgrounds...');
      return client.query(`
        INSERT INTO campgrounds (name, location, image, description, price, available_sites, rating, reviews, amenities, activities, policies, check_in, check_out, is_featured, is_active) VALUES
        ('Green Valley Pines', 'Colorado', '🏔️', 'Nestled in the pine forests with breathtaking mountain views', 45, 12, 4.8, 124, ARRAY['RV Hookups', 'Tent Sites', 'Hiking Trails', 'Fire Pits'], ARRAY['Hiking', 'Fishing', 'Bird Watching', 'Photography'], ARRAY['Free cancellation up to 48 hours before check-in', 'Pets allowed with additional fee', 'Quiet hours 10 PM - 7 AM'], '3:00 PM', '11:00 AM', true, true),
        ('Lakeview Retreat', 'Michigan', '🌊', 'Peaceful lakeside camping with crystal clear waters', 55, 8, 4.9, 98, ARRAY['Kayaking', 'Fishing', 'Beach Access', 'Swimming'], ARRAY['Kayaking', 'Fishing', 'Swimming', 'Bird Watching'], ARRAY['Free cancellation up to 48 hours before check-in', 'No pets allowed', 'Quiet hours 9 PM - 8 AM'], '3:00 PM', '11:00 AM', true, true),
        ('Desert Oasis Camp', 'Arizona', '🌵', 'Unique desert camping experience under starlit skies', 40, 6, 4.6, 76, ARRAY['Stargazing', 'Hiking', 'Sunsets', 'Photography'], ARRAY['Stargazing', 'Photography', 'Hiking', 'Desert Exploration'], ARRAY['Free cancellation up to 48 hours before check-in', 'Pets allowed', 'No campfires during summer months'], '3:00 PM', '11:00 AM', false, true),
        ('Coastal Pines Resort', 'California', '🌲', 'Camping with stunning ocean views and majestic redwood forests', 65, 10, 4.7, 112, ARRAY['Beach Access', 'Redwoods', 'Surfing', 'Wildlife'], ARRAY['Surfing', 'Hiking', 'Wildlife Watching', 'Photography'], ARRAY['Free cancellation up to 48 hours before check-in', 'Pets allowed in designated areas', 'Beach access closes at sunset'], '3:00 PM', '11:00 AM', true, true)
      `);
    }
    return Promise.resolve();
  })
  .then(() => {
    console.log('✅ Campgrounds ready');
    
    // ✅ Register routes
    app.use('/api/analytics', analyticsRoutes);
    
    // Start server
    app.listen(5000, () => console.log('✅ Server running on port 5000'));
  })
  .catch(err => console.error('❌ Database error:', err.message));

// ============================================
// TEST ROUTE
// ============================================
app.get('/api/test', (req, res) => {
  res.json({ message: 'Server is running! 🚀' });
});

// ============================================
// ✅ AUTH ROUTES - FIXED
// ============================================

// ✅ REGISTER
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password, phone, role } = req.body;
    
    const check = await client.query('SELECT * FROM users WHERE email = $1', [email]);
    if (check.rows.length > 0) {
      return res.status(400).json({ message: 'User already exists' });
    }
    
    const result = await client.query(
      'INSERT INTO users (name, email, password, phone, role) VALUES ($1, $2, $3, $4, $5) RETURNING id, name, email, role',
      [name, email, password, phone || '', role || 'customer']
    );
    
    const user = result.rows[0];
    
    // ✅ Store email in token (simpler, no integer overflow)
    const token = `dummy-token-${email}`;
    
    res.json({ 
      success: true,
      token: token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role }
    });
  } catch (error) {
    console.error('❌ Register error:', error);
    res.status(400).json({ message: error.message });
  }
});

// ✅ LOGIN
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const result = await client.query(
      'SELECT id, name, email, role FROM users WHERE email = $1 AND password = $2',
      [email, password]
    );
    
    if (result.rows.length === 0) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    
    const user = result.rows[0];
    
    // ✅ Store email in token (simpler, no integer overflow)
    const token = `dummy-token-${email}`;
    
    res.json({ 
      success: true,
      token: token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role }
    });
  } catch (error) {
    console.error('❌ Login error:', error);
    res.status(400).json({ message: error.message });
  }
});

// ✅ GET PROFILE - Get user by email from token
app.get('/api/auth/profile', async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'No token provided' });
    }

    const token = authHeader.split(' ')[1];
    console.log('🔑 Token for profile:', token);

    // ✅ Extract email from token (dummy-token-{email})
    let email = null;
    if (token && token.includes('dummy-token-')) {
      email = token.replace('dummy-token-', '');
      console.log('👤 Email from token:', email);
    }

    if (!email) {
      return res.status(401).json({ message: 'Invalid token' });
    }

    const result = await client.query(
      'SELECT id, name, email, phone, role FROM users WHERE email = $1',
      [email]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    console.log('✅ Profile found:', result.rows[0].name);
    res.json(result.rows[0]);

  } catch (error) {
    console.error('❌ Profile fetch error:', error);
    res.status(500).json({ message: 'Server error: ' + error.message });
  }
});

// ✅ UPDATE PROFILE - Update user by email from token
app.put('/api/auth/profile', async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'No token provided' });
    }

    const token = authHeader.split(' ')[1];
    console.log('🔑 Token for profile update:', token);

    // ✅ Extract email from token (dummy-token-{email})
    let email = null;
    if (token && token.includes('dummy-token-')) {
      email = token.replace('dummy-token-', '');
      console.log('👤 Email from token:', email);
    }

    if (!email) {
      return res.status(401).json({ message: 'Invalid token' });
    }

    const { name, phone } = req.body;
    
    if (!name) {
      return res.status(400).json({ message: 'Name is required' });
    }

    console.log('📝 Updating profile for email:', email);
    console.log('📝 New name:', name);

    const result = await client.query(
      'UPDATE users SET name = $1, phone = $2 WHERE email = $3 RETURNING id, name, email, phone, role',
      [name, phone || '', email]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    console.log('✅ Profile updated:', result.rows[0]);

    res.json({
      success: true,
      user: result.rows[0],
      message: 'Profile updated successfully'
    });

  } catch (error) {
    console.error('❌ Profile update error:', error);
    res.status(500).json({ 
      message: 'Server error: ' + error.message 
    });
  }
});

// ============================================
// BOOKING ROUTES
// ============================================
app.post('/api/bookings', async (req, res) => {
  try {
    console.log('📝 Booking request:', req.body);
    
    const { campgroundId, campgroundName, checkIn, checkOut, guests, totalPrice, specialRequests } = req.body;
    
    if (!campgroundId || !campgroundName || !checkIn || !checkOut) {
      return res.status(400).json({ message: 'Missing required fields' });
    }
    
    const result = await client.query(
      `INSERT INTO bookings (campground_id, campground_name, user_id, check_in, check_out, guests, total_price, special_requests, status) 
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 'pending') RETURNING *`,
      [campgroundId, campgroundName, 1, checkIn, checkOut, JSON.stringify(guests), totalPrice, specialRequests || '']
    );
    
    console.log('✅ Booking saved:', result.rows[0]);
    res.status(201).json({ 
      success: true, 
      message: 'Booking created', 
      booking: result.rows[0] 
    });
  } catch (error) {
    console.error('❌ Booking error:', error);
    res.status(500).json({ message: 'Server error: ' + error.message });
  }
});

app.put('/api/bookings/:id/confirm', async (req, res) => {
  try {
    const { id } = req.params;
    console.log('📝 Confirming booking:', id);
    
    const result = await client.query(
      'UPDATE bookings SET status = $1 WHERE id = $2 RETURNING *',
      ['confirmed', id]
    );
    
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    
    console.log('✅ Booking confirmed:', result.rows[0]);
    res.json({ 
      success: true, 
      message: 'Booking confirmed', 
      booking: result.rows[0] 
    });
  } catch (error) {
    console.error('❌ Confirm error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

app.put('/api/bookings/:id/cancel', async (req, res) => {
  try {
    const { id } = req.params;
    await client.query('UPDATE bookings SET status = $1 WHERE id = $2', ['cancelled', id]);
    res.json({ message: 'Booking cancelled' });
  } catch (error) {
    console.error('❌ Cancel error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

app.get('/api/bookings/user', async (req, res) => {
  try {
    const result = await client.query('SELECT * FROM bookings ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (error) {
    console.error('❌ Error fetching bookings:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// ============================================
// ✅ ADMIN ROUTES
// ============================================

// Get admin stats
app.get('/api/admin/stats', async (req, res) => {
  try {
    console.log('📊 Fetching admin stats...');
    
    const totalCampgrounds = 4;
    const totalBookings = await client.query('SELECT COUNT(*) FROM bookings');
    const totalUsers = await client.query('SELECT COUNT(*) FROM users');
    const activeBookings = await client.query("SELECT COUNT(*) FROM bookings WHERE status = 'confirmed'");
    const cancelledBookings = await client.query("SELECT COUNT(*) FROM bookings WHERE status = 'cancelled'");
    
    const revenueResult = await client.query("SELECT SUM(total_price) FROM bookings WHERE status = 'confirmed'");
    const totalRevenue = revenueResult.rows[0].sum || 0;
    
    const recentBookings = await client.query(
      'SELECT * FROM bookings ORDER BY created_at DESC LIMIT 5'
    );
    
    res.json({
      totalCampgrounds,
      totalBookings: parseInt(totalBookings.rows[0].count),
      totalUsers: parseInt(totalUsers.rows[0].count),
      totalRevenue: parseFloat(totalRevenue),
      activeBookings: parseInt(activeBookings.rows[0].count),
      cancelledBookings: parseInt(cancelledBookings.rows[0].count),
      recentBookings: recentBookings.rows,
    });
  } catch (error) {
    console.error('❌ Stats error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all campgrounds (admin)
app.get('/api/admin/campgrounds', async (req, res) => {
  try {
    const result = await client.query('SELECT * FROM campgrounds ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (error) {
    console.error('❌ Error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create campground (admin)
app.post('/api/admin/campgrounds', async (req, res) => {
  try {
    const { name, location, image, description, price, availableSites, amenities, activities, policies, checkIn, checkOut, isFeatured, isActive } = req.body;
    
    const result = await client.query(
      `INSERT INTO campgrounds (name, location, image, description, price, available_sites, amenities, activities, policies, check_in, check_out, is_featured, is_active)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13) RETURNING *`,
      [name, location, image || '🏕️', description, price, availableSites || 10, amenities || [], activities || [], policies || [], checkIn || '3:00 PM', checkOut || '11:00 AM', isFeatured || false, isActive !== undefined ? isActive : true]
    );
    
    res.status(201).json({ message: 'Campground created', campground: result.rows[0] });
  } catch (error) {
    console.error('❌ Error creating campground:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update campground (admin)
app.put('/api/admin/campgrounds/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, location, image, description, price, availableSites, amenities, activities, policies, checkIn, checkOut, isFeatured, isActive } = req.body;
    
    const result = await client.query(
      `UPDATE campgrounds SET 
        name = COALESCE($1, name),
        location = COALESCE($2, location),
        image = COALESCE($3, image),
        description = COALESCE($4, description),
        price = COALESCE($5, price),
        available_sites = COALESCE($6, available_sites),
        amenities = COALESCE($7, amenities),
        activities = COALESCE($8, activities),
        policies = COALESCE($9, policies),
        check_in = COALESCE($10, check_in),
        check_out = COALESCE($11, check_out),
        is_featured = COALESCE($12, is_featured),
        is_active = COALESCE($13, is_active)
       WHERE id = $14 RETURNING *`,
      [name, location, image, description, price, availableSites, amenities, activities, policies, checkIn, checkOut, isFeatured, isActive, id]
    );
    
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Campground not found' });
    }
    
    res.json({ message: 'Campground updated', campground: result.rows[0] });
  } catch (error) {
    console.error('❌ Error updating campground:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete campground (admin)
app.delete('/api/admin/campgrounds/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await client.query('DELETE FROM campgrounds WHERE id = $1', [id]);
    res.json({ message: 'Campground deleted' });
  } catch (error) {
    console.error('❌ Error deleting campground:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all bookings (admin)
app.get('/api/admin/bookings', async (req, res) => {
  try {
    const result = await client.query('SELECT * FROM bookings ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (error) {
    console.error('❌ Error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update booking status (admin)
app.put('/api/admin/bookings/:id/status', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    await client.query('UPDATE bookings SET status = $1 WHERE id = $2', [status, id]);
    res.json({ message: `Booking ${status}` });
  } catch (error) {
    console.error('❌ Error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all users (admin)
app.get('/api/admin/users', async (req, res) => {
  try {
    const result = await client.query('SELECT id, name, email, role, phone, created_at FROM users ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (error) {
    console.error('❌ Error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete user (admin)
app.delete('/api/admin/users/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await client.query('DELETE FROM users WHERE id = $1', [id]);
    res.json({ message: 'User deleted' });
  } catch (error) {
    console.error('❌ Error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});