import { useNavigate } from 'react-router-dom';

const CourseCard = ({ course }) => {
  const navigate = useNavigate();

  // SAFETY: if course is undefined or null, render nothing
  if (!course) {
    return null;
  }

  const handleClick = () => {
    if (course._id) {
      navigate(`/courses/${course._id}`);
    }
  };

  const imageUrl = course.image || '';
  const isPlaceholder =
    !imageUrl ||
    imageUrl === '' ||
    imageUrl === 'https://via.placeholder.com/400x250?text=Course+Image';

  return (
    <div className="course-card" onClick={handleClick}>
      <div className="course-card-image">
        {!isPlaceholder ? (
          <img
            src={imageUrl}
            alt={course.title || 'Course'}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        ) : (
          <span>📘 {course.title || 'Course'}</span>
        )}
      </div>
      <div className="course-card-body">
        <span className="category">{course.category || 'General'}</span>
        <h3>{course.title || 'Untitled Course'}</h3>
        <p className="description">
          {course.description || 'No description available'}
        </p>
        <div className="course-card-footer">
          <span className={`price ${!course.price ? 'free' : ''}`}>
            {!course.price || course.price === 0 ? 'Free' : `₹${course.price}`}
          </span>
          <span className="duration">⏱ {course.duration || 'N/A'}</span>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;