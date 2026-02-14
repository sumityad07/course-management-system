var express = require('express');
var router = express.Router();
var { enrollCourse, unenrollCourse, getEnrolledCourses } = require('../controllers/enrollController');
var { protect } = require('../middleware/auth');


router.get('/my-courses', protect, getEnrolledCourses);
router.post('/:courseId', protect, enrollCourse);
router.delete('/:courseId', protect, unenrollCourse);

module.exports = router;