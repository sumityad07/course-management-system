const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');

dotenv.config();

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected');

    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: 'admin@test.com' });
    
    if (existingAdmin) {
      console.log('Admin already exists!');
      console.log('Email: admin@test.com');
      console.log('Use the password you set earlier');
      process.exit(0);
    }

    // Create Admin
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@test.com',
      password: 'admin123',
      role: 'admin',
    });

    console.log('\n=========================');
    console.log('  ADMIN CREATED!');
    console.log('=========================');
    console.log('  Email:    admin@test.com');
    console.log('  Password: admin123');
    console.log('  Role:     admin');
    console.log('=========================\n');

    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
};

createAdmin();