import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Landing = () => {
  const { user } = useAuth();

  return (
    <div className="landing">
      <div className="landing-content">
        <h1>Learn Without Limits</h1>
        <p>
          Discover courses taught by industry experts. Build skills, earn
          certificates, and advance your career.
        </p>
        <div className="landing-buttons">
          <Link to="/courses" className="btn-primary">
            Explore Courses
          </Link>
          {!user && (
            <Link to="/register" className="btn-secondary">
              Get Started Free
            </Link>
          )}
          {user && user.role === 'admin' && (
            <Link to="/admin" className="btn-secondary">
              Admin Dashboard
            </Link>
          )}
          {user && user.role === 'user' && (
            <Link to="/dashboard" className="btn-secondary">
              My Dashboard
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default Landing;