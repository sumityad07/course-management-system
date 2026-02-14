const User = require('../models/User');
const Course = require('../models/Course');

// @desc    Enroll in a course
// @route   POST /api/enroll/:courseId
const enrollCourse = async (req, res) => {
  try {
    const courseId = req.params.courseId;
    const userId = req.user._id;

    console.log('Enrolling user:', userId, 'in course:', courseId);

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Check if already enrolled
    const alreadyEnrolled = user.enrolledCourses.includes(courseId);
    if (alreadyEnrolled) {
      return res.status(400).json({ message: 'Already enrolled in this course' });
    }

    // Add enrollment
    user.enrolledCourses.push(courseId);
    await user.save();

    if (!course.enrolledUsers) {
      course.enrolledUsers = [];
    }
    course.enrolledUsers.push(userId);
    await course.save();

    console.log('Enrollment successful');
    res.json({ message: 'Successfully enrolled!' });
  } catch (error) {
    console.error('Enroll error:', error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Unenroll from a course
// @route   DELETE /api/enroll/:courseId
const unenrollCourse = async (req, res) => {
  try {
    const courseId = req.params.courseId;
    const userId = req.user._id;

    const user = await User.findById(userId);
    const course = await Course.findById(courseId);

    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    user.enrolledCourses = user.enrolledCourses.filter(
      id => id.toString() !== courseId
    );
    await user.save();

    course.enrolledUsers = course.enrolledUsers.filter(
      id => id.toString() !== userId.toString()
    );
    await course.save();

    res.json({ message: 'Successfully unenrolled' });
  } catch (error) {
    console.error('Unenroll error:', error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get enrolled courses
// @route   GET /api/enroll/my-courses
const getEnrolledCourses = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate('enrolledCourses');
    res.json(user.enrolledCourses || []);
  } catch (error) {
    console.error('Get enrolled error:', error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = { enrollCourse, unenrollCourse, getEnrolledCourses };