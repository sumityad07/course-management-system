const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const User = require('./models/User');
const Course = require('./models/Course');

const seedDB = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected');

    // Check if models are working
    console.log('User model:', typeof User);
    console.log('Course model:', typeof Course);

    // Clear existing data
    await mongoose.connection.collection('users').deleteMany({});
    await mongoose.connection.collection('courses').deleteMany({});
    console.log('Database cleared');

    // Create Admin
    const admin = new User({
      name: 'Admin User',
      email: 'admin@test.com',
      password: 'admin123',
      role: 'admin',
      enrolledCourses: [],
    });
    await admin.save();
    console.log('Admin created');

    // Create User
    const user = new User({
      name: 'John Doe',
      email: 'user@test.com',
      password: 'user123',
      role: 'user',
      enrolledCourses: [],
    });
    await user.save();
    console.log('User created');

    // Create Courses
    const course1 = new Course({
      title: 'Complete React Course 2024',
      description: 'Learn React from scratch including Hooks, Context API, Redux, and build 5 real-world projects. Perfect for beginners and intermediate developers.',
      instructor: 'John Smith',
      duration: '8 weeks',
      price: 499,
      category: 'Web Development',
      enrolledUsers: [],
      createdBy: admin._id,
    });
    await course1.save();

    const course2 = new Course({
      title: 'Node.js Backend Masterclass',
      description: 'Master backend development with Node.js and Express. Build RESTful APIs, implement authentication, work with MongoDB.',
      instructor: 'Jane Doe',
      duration: '6 weeks',
      price: 0,
      category: 'Web Development',
      enrolledUsers: [],
      createdBy: admin._id,
    });
    await course2.save();

    const course3 = new Course({
      title: 'Python for Data Science',
      description: 'Learn Python programming for data analysis and visualization. Covers NumPy, Pandas, Matplotlib, and machine learning basics.',
      instructor: 'Mike Johnson',
      duration: '10 weeks',
      price: 599,
      category: 'Data Science',
      enrolledUsers: [],
      createdBy: admin._id,
    });
    await course3.save();

    const course4 = new Course({
      title: 'UI/UX Design Fundamentals',
      description: 'Master user interface and user experience design principles. Learn Figma, wireframing, prototyping, and design systems.',
      instructor: 'Sarah Wilson',
      duration: '4 weeks',
      price: 299,
      category: 'Design',
      enrolledUsers: [],
      createdBy: admin._id,
    });
    await course4.save();

    const course5 = new Course({
      title: 'MongoDB Complete Guide',
      description: 'Deep dive into MongoDB database. Learn schema design, CRUD operations, aggregation pipeline, and indexing.',
      instructor: 'Alex Brown',
      duration: '5 weeks',
      price: 0,
      category: 'Web Development',
      enrolledUsers: [],
      createdBy: admin._id,
    });
    await course5.save();

    console.log('5 courses created');

    console.log('\n================================');
    console.log('   DATABASE SEEDED SUCCESSFULLY!');
    console.log('================================');
    console.log('');
    console.log('   Admin:  admin@test.com / admin123');
    console.log('   User:   user@test.com  / user123');
    console.log('   Courses: 5 courses added');
    console.log('');
    console.log('================================\n');

    process.exit(0);
  } catch (error) {
    console.error('Seed Error:', error.message);
    process.exit(1);
  }
};

seedDB();