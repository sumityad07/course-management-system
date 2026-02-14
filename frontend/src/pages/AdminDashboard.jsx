import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const emptyForm = {
  title: '',
  description: '',
  instructor: '',
  duration: '',
  price: 0,
  category: '',
  image: '',
};

const AdminDashboard = () => {
  const { user } = useAuth();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const headers = { Authorization: `Bearer ${user.token}` };

  const fetchCourses = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/courses`);
      if (Array.isArray(data)) {
        setCourses(data);
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const openAdd = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowModal(true);
  };

  const openEdit = (course) => {
    setForm({
      title: course.title || '',
      description: course.description || '',
      instructor: course.instructor || '',
      duration: course.duration || '',
      price: course.price || 0,
      category: course.category || '',
      image: course.image || '',
    });
    setEditingId(course._id);
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editingId) {
        await axios.put(`${API_URL}/courses/${editingId}`, form, { headers });
      } else {
        await axios.post(`${API_URL}/courses`, form, { headers });
      }
      setShowModal(false);
      setForm(emptyForm);
      setEditingId(null);
      fetchCourses();
    } catch (error) {
      alert(error.response?.data?.message || 'Error saving course');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this course?')) return;
    try {
      await axios.delete(`${API_URL}/courses/${id}`, { headers });
      fetchCourses();
    } catch (error) {
      alert('Error deleting course');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === 'price' ? Number(value) : value,
    }));
  };

  if (loading) return <div className="loading">Loading admin dashboard...</div>;

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Admin Dashboard</h1>
        <p>Manage courses and view enrollments</p>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>{courses.length}</h3>
          <p>Total Courses</p>
        </div>
        <div className="stat-card">
          <h3>
            {courses.reduce((acc, c) => acc + (c.enrolledUsers?.length || 0), 0)}
          </h3>
          <p>Total Enrollments</p>
        </div>
      </div>

      <div className="admin-section">
        <div className="admin-section-header">
          <h2>Courses</h2>
          <button className="btn-add" onClick={openAdd}>
            + Add Course
          </button>
        </div>

        {courses.length === 0 ? (
          <div className="no-courses">
            <p>No courses yet. Click "Add Course" to create one.</p>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Instructor</th>
                  <th>Price</th>
                  <th>Enrolled</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {courses.map((course) => (
                  <tr key={course._id}>
                    <td><strong>{course.title}</strong></td>
                    <td>{course.category}</td>
                    <td>{course.instructor}</td>
                    <td>{course.price === 0 ? 'Free' : `₹${course.price}`}</td>
                    <td>{course.enrolledUsers?.length || 0}</td>
                    <td>
                      <button className="btn-edit" onClick={() => openEdit(course)}>
                        Edit
                      </button>
                      <button
                        className="btn-delete"
                        onClick={() => handleDelete(course._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{editingId ? 'Edit Course' : 'Add New Course'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Title</label>
                <input name="title" value={form.title} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea name="description" value={form.description} onChange={handleChange} rows="3" required />
              </div>
              <div className="form-group">
                <label>Instructor</label>
                <input name="instructor" value={form.instructor} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Duration</label>
                <input name="duration" value={form.duration} onChange={handleChange} placeholder="e.g. 8 weeks" required />
              </div>
              <div className="form-group">
                <label>Price (₹)</label>
                <input name="price" type="number" min="0" value={form.price} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Category</label>
                <select name="category" value={form.category} onChange={handleChange} required>
                  <option value="">Select</option>
                  <option value="Web Development">Web Development</option>
                  <option value="Mobile Development">Mobile Development</option>
                  <option value="Data Science">Data Science</option>
                  <option value="Design">Design</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <label>Image URL (optional)</label>
                <input name="image" value={form.image} onChange={handleChange} />
              </div>
              <div className="modal-buttons">
                <button type="button" className="btn-cancel" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-save" disabled={saving}>
                  {saving ? 'Saving...' : editingId ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;