const { MongoClient, ServerApiVersion } = require('mongodb');
const { generatePDF } = require('./reportGenerator');
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// ── MongoDB connection (ONE connection used everywhere) ────────────────────
const uri = "mongodb+srv://zahranigar916_db_user:zahranigar916@cluster0.gt7gkcq.mongodb.net/?appName=Cluster0";
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
  tls: true,
  tlsAllowInvalidCertificates: false,
  tlsAllowInvalidHostnames: false,
});

const app = express();
app.use(cors());
app.use(express.json());

// ── REGISTRATION ──────────────────────────────────────────────────────────
app.post('/api/register', async (req, res) => {
  const {
    fullName, cnic, phone, email,
    city, province, address,
    farmName, farmSize, numberOfPonds,
    experience, password, confirmPassword
  } = req.body;

  if (!fullName || !email || !password || !confirmPassword) {
    return res.status(400).json({ error: 'Please fill all required fields' });
  }
  if (password !== confirmPassword) {
    return res.status(400).json({ error: 'Passwords do not match' });
  }
  if (password.length < 6) {
    return res.status(400).json({ error: 'Password must be at least 6 characters' });
  }

  try {
    const db = client.db('PisciCareDB');
    const farmers = db.collection('farmers');

    const existing = await farmers.findOne({ email });
    if (existing) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    const count = await farmers.countDocuments();
    const farmerId = `FARM${String(count + 1).padStart(3, '0')}`;
    const password_hash = await bcrypt.hash(password, 10);

    const newFarmer = {
      farmer_id: farmerId,
      full_name: fullName,
      cnic, phone, email,
      city, province, address,
      farm_name: farmName,
      farm_size: farmSize,
      number_of_ponds: numberOfPonds,
      experience,
      password_hash,
      created_at: new Date()
    };

    await farmers.insertOne(newFarmer);
    res.json({ success: true, message: 'Account created successfully', farmerId });

  } catch (err) {
    console.error('Registration error:', err);
    res.status(500).json({ error: 'Server error. Please try again.' });
  }
});

// ── LOGIN ─────────────────────────────────────────────────────────────────
app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  try {
    const db = client.db('PisciCareDB');
    const farmers = db.collection('farmers');

    const farmer = await farmers.findOne({ email });
    if (!farmer) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const isMatch = await bcrypt.compare(password, farmer.password_hash);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    res.json({
      success: true,
      message: 'Login successful',
      farmer: {
        id: farmer._id,
        farmerId: farmer.farmer_id,
        fullName: farmer.full_name,
        email: farmer.email,
        farmName: farmer.farm_name
      }
    });

  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Server error. Please try again.' });
  }
});

// ── REPORT GENERATION ─────────────────────────────────────────────────────
app.get('/api/report/generate', async (req, res) => {
  const { farmerId, pondId } = req.query;

  if (!farmerId) {
    return res.status(400).json({ error: 'farmerId is required' });
  }

  try {
    // Pass existing db connection — no new connection created
    const db = client.db('PisciCareDB');
    await generatePDF(res, db, farmerId, pondId || 'all');
  } catch (err) {
    console.error('Report Error:', err.message);
    res.status(500).json({ error: 'Failed to generate report: ' + err.message });
  }
});

// ── START SERVER + CONNECT MONGODB ────────────────────────────────────────
async function startServer() {
  try {
    await client.connect();
    await client.db('admin').command({ ping: 1 });
    console.log('✅ MongoDB Atlas connected successfully');

    // Only start server AFTER successful connection
    app.listen(3002, () => {
      console.log('✅ Main backend running on http://localhost:3002');
    });

  } catch (err) {
    console.error('❌ MongoDB connection failed:', err.message);
    process.exit(1);
  }
}


startServer();