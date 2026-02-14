import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const CourseDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const { data } = await axios.get(`${API_URL}/courses/${id}`);
        setCourse(data);

        if (user && user.token) {
          try {
            const profileRes = await axios.get(`${API_URL}/auth/profile`, {
              headers: { Authorization: `Bearer ${user.token}` },
            });
            const enrolledIds = profileRes.data.enrolledCourses.map((c) => c._id);
            setIsEnrolled(enrolledIds.includes(id));
          } catch (err) {
            console.error('Profile fetch error:', err);
          }
        }
      } catch (error) {
        console.error('Error fetching course:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchCourse();
  }, [id, user]);

  const handleEnroll = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    setEnrolling(true);
    setMessage('');
    try {
      await axios.post(
        `${API_URL}/enroll/${id}`,
        {},
        { headers: { Authorization: `Bearer ${user.token}` } }
      );
      setIsEnrolled(true);
      setMessage('Successfully enrolled!');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Enrollment failed');
    } finally {
      setEnrolling(false);
    }
  };

  const handleUnenroll = async () => {
    setEnrolling(true);
    setMessage('');
    try {
      await axios.delete(`${API_URL}/enroll/${id}`, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      setIsEnrolled(false);
      setMessage('Successfully unenrolled');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed');
    } finally {
      setEnrolling(false);
    }
  };

  if (loading) return <div className="loading">Loading course details...</div>;
  if (!course) return <div className="loading">Course not found</div>;

  return (
    <div className="course-detail">
      <div className="course-detail-header">
        <span className="category">{course.category || 'General'}</span>
        <h1>{course.title}</h1>
        <div className="course-detail-meta">
          <span>👨‍🏫 {course.instructor || 'Unknown'}</span>
          <span>⏱ {course.duration || 'N/A'}</span>
          <span>
            💰 {!course.price || course.price === 0 ? 'Free' : `₹${course.price}`}
          </span>
          <span>👥 {course.enrolledUsers?.length || 0} enrolled</span>
        </div>
      </div>

      <div className="course-detail-body">
        <h2>About This Course</h2>
        <p>{course.description}</p>

        {message && (
          <div
            style={{
              padding: '0.75rem',
              borderRadius: '8px',
              marginBottom: '1rem',
              background: message.includes('Success') ? '#f0fdf4' : '#fef2f2',
              color: message.includes('Success') ? '#16a34a' : '#dc2626',
              textAlign: 'center',
              fontWeight: 600,
            }}
          >
            {message}
          </div>
        )}

        {user?.role !== 'admin' && (
          <>
            {isEnrolled ? (
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <button className="btn-enroll enrolled" disabled>
                  ✅ Enrolled
                </button>
                <button
                  className="btn-enroll"
                  onClick={handleUnenroll}
                  disabled={enrolling}
                  style={{ background: '#ef4444' }}
                >
                  {enrolling ? 'Processing...' : 'Unenroll'}
                </button>
              </div>
            ) : (
              <button className="btn-enroll" onClick={handleEnroll} disabled={enrolling}>
                {enrolling ? 'Enrolling...' : 'Enroll Now'}
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default CourseDetail;