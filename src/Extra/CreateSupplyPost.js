import { useState } from 'react';
import styles from './CreateSupplyPost.module.scss'  
const CreateSupplyPost = () => {
  const [formData, setFormData] = useState({
    verificationId: '',
    title: '',
    skills: '',
    experience: '',
    description: '',
    availability: 'Immediate',
    location: 'onsite',
    noticePeriod: '',
    durationPreferred: 'Long-term',
    budget: ''
  });
  const [loading, setLoading] =  useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const token = localStorage.getItem('token');
      // const companyId = localStorage.getItem('companyId');
      const companyDetails = JSON.parse(localStorage.getItem('company details'));
      const companyId = companyDetails?._id;

      if (!companyId) {
        throw new Error("Company ID not found. Please log in again.");
      }

      const payload = {
        ...formData,
        companyId,
        verificationId: companyId, // <-- add this line
        skills: formData.skills.split(',').map(skill => skill.trim()),
      };

      const response = await fetch('http://localhost:5000/bench/benchcreate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Failed to create post.');
      }
      setSuccess('Supply post created successfully!');
      setFormData({
        // verificationId: '',
        title: '',
        skills: '',
        experience: '',
        description: '',
        availability: 'Immediate',
        location: 'onsite',
        noticePeriod: '',
        durationPreferred: 'Long-term',
        budget: ''
      });

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.formWrapper}>
      <h2>Create a New Supply Post (Bench Provider)</h2>
      <div className={styles.formContainer}>
        {error && <p className={styles.error}>{error}</p>}
        {success && <p className={styles.success}>{success}</p>}

        <form onSubmit={handleSubmit}>
          {/* Role + Experience side by side */}
          <div className={styles.inputGrid}>
            <div className={styles.inputGroup}>
              <label>Title / Role Name</label>
              <input 
                type="text" 
                name="title" 
                value={formData.title} 
                onChange={handleChange} 
                required 
              />
            </div>
            <div className={styles.inputGroup}>
              <label>Years of Experience</label>
              <input 
                type="text" 
                name="experience" 
                value={formData.experience} 
                placeholder="e.g., 5 Years" 
                onChange={handleChange} 
                required 
              />
            </div>
          </div>

          {/* Skills */}
          <div className={styles.inputGroup}>
            <label>Skills (comma-separated)</label>
            <input 
              type="text" 
              name="skills" 
              value={formData.skills} 
              onChange={handleChange} 
              required 
            />
          </div>

          {/* Description */}
          <div className={styles.inputGroup}>
            <label>Description</label>
            <textarea 
              name="description" 
              value={formData.description} 
              onChange={handleChange} 
              required 
            />
          </div>

          {/* Availability + Location */}
          <div className={styles.inputGrid}>
            <div className={styles.inputGroup}>
              <label>Availability</label>
              <select 
                name="availability" 
                value={formData.availability} 
                onChange={handleChange}
              >
                <option value="Immediate">Immediate</option>
                <option value="Part Time">Part Time</option>
              </select>
            </div>
            <div className={styles.inputGroup}>
              <label>Location</label>
              <select 
                name="location" 
                value={formData.location} 
                onChange={handleChange}
              >
                <option value="onsite">Onsite</option>
                <option value="remote">Remote</option>
                <option value="hybrid">Hybrid</option>
              </select>
            </div>
          </div>

          {/* Notice Period + Duration */}
          <div className={styles.inputGrid}>
            <div className={styles.inputGroup}>
              <label>Notice Period</label>
              <input 
                type="text" 
                name="noticePeriod" 
                value={formData.noticePeriod} 
                placeholder="e.g., 15 Days" 
                onChange={handleChange} 
                required 
              />
            </div>
            <div className={styles.inputGroup}>
              <label>Duration Preferred</label>
              <select 
                name="durationPreferred" 
                value={formData.durationPreferred} 
                onChange={handleChange}
              >
                <option value="Long-term">Long-term</option>
                <option value="Short-term">Short-term</option>
                <option value="1 Month">1 Month</option>
              </select>
            </div>
          </div>

          {/* Budget */}
          <div className={styles.inputGroup}>
            <label>Budget</label>
            <input 
              type="text" 
              name="budget" 
              value={formData.budget} 
              placeholder="e.g., 10 LPA" 
              onChange={handleChange} 
              required 
            />
          </div>

          {/* Submit */}
          <button type="submit" disabled={loading} className={styles.subbutton}>
            {loading ? 'Submitting...' : 'Submit Post'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateSupplyPost;