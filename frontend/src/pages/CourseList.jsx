import { useState, useEffect } from 'react';
import axios from 'axios';
import CourseCard from '../components/CourseCard';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const CourseList = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const { data } = await axios.get(`${API_URL}/courses`);
        console.log('Courses API response:', data);

        if (Array.isArray(data)) {
          setCourses(data.filter((c) => c && c._id));
        } else {
          setCourses([]);
        }
      } catch (error) {
        console.error('Error fetching courses:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  if (loading) return <div className="loading">Loading courses...</div>;

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>All Courses</h1>
        <p>Browse our collection of courses and start learning today</p>
      </div>
      {courses.length === 0 ? (
        <div className="no-courses">
          <h3>No courses available yet</h3>
          <p>Check back soon for new courses!</p>
        </div>
      ) : (
        <div className="courses-grid">
          {courses.map((course) => (
            <CourseCard key={course._id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
};

export default CourseList;