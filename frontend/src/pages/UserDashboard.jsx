import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import CourseCard from '../components/CourseCard';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const UserDashboard = () => {
  const { user } = useAuth();
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEnrolled = async () => {
      try {
        const { data } = await axios.get(`${API_URL}/enroll/my-courses`, {
          headers: { Authorization: `Bearer ${user.token}` },
        });
        if (Array.isArray(data)) {
          setEnrolledCourses(data.filter((c) => c && c._id));
        } else {
          setEnrolledCourses([]);
        }
      } catch (error) {
        console.error('Error:', error);
        setEnrolledCourses([]);
      } finally {
        setLoading(false);
      }
    };

    if (user?.token) {
      fetchEnrolled();
    } else {
      setLoading(false);
    }
  }, [user]);

  if (loading) return <div className="loading">Loading dashboard...</div>;

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>My Dashboard</h1>
        <p>Welcome back, {user?.name || 'User'}!</p>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>{enrolledCourses.length}</h3>
          <p>Enrolled Courses</p>
        </div>
        <div className="stat-card">
          <h3>{enrolledCourses.filter((c) => c.price === 0).length}</h3>
          <p>Free Courses</p>
        </div>
        <div className="stat-card">
          <h3>{enrolledCourses.filter((c) => c.price > 0).length}</h3>
          <p>Paid Courses</p>
        </div>
      </div>

      <div className="page-header">
        <h2>My Courses</h2>
      </div>

      {enrolledCourses.length === 0 ? (
        <div className="no-courses">
          <h3>No enrolled courses yet</h3>
          <p>Browse courses and enroll to see them here!</p>
        </div>
      ) : (
        <div className="courses-grid">
          {enrolledCourses.map((course) => (
            <CourseCard key={course._id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
};

export default UserDashboard;