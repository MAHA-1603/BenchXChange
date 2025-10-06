import { useState, useEffect } from 'react';
import styles from '../Extra/CreateSupplyPost.module.scss'; // Reuse your existing form styles

const CreateDemandPost = () => {
  const [formData, setFormData] = useState({
    jobTitle: '',
    location: '',
    experienceRequired: '',
    skills: '', // Will be a comma-separated string in the form
    jobDescription: '',
    responsibilities: '', // Will also be a comma-separated string
    contractType: 'Full-Time',
    budget: '',
    availability: 'Immediate',
    duration: '',
    companyName: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Pre-fill company name from the user's details in localStorage
  useEffect(() => {
    const userDetails = JSON.parse(localStorage.getItem('user'));
    if (userDetails && userDetails.companyName) {
      setFormData(prev => ({ ...prev, companyName: userDetails.companyName }));
    }
  }, []);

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
      // Prepare the payload to match your API structure
      const payload = {
        ...formData,
        skills: formData.skills.split(',').map(skill => skill.trim()),
        responsibilities: formData.responsibilities.split(',').map(resp => resp.trim()),
        images: [], // Sending an empty array for images for now
      };

      const response = await fetch('http://localhost:5000/seeker/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Failed to create demand post.');
      }
      setSuccess('Demand post created successfully!');
      // Reset the form, but keep the company name
      setFormData({
        jobTitle: '', location: '', experienceRequired: '', skills: '',
        jobDescription: '', responsibilities: '', contractType: 'Full-Time',
        budget: '', availability: 'Immediate', duration: '',
        companyName: formData.companyName
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.formWrapper}>
      <h2>Create a New Demand Post (Talent Seeker)</h2>
      <p className={styles.subtitle}>Define your project requirements to find talent from our network.</p>
      
      <div className={styles.formContainer}>
        {error && <p className={styles.error}>{error}</p>}
        {success && <p className={styles.success}>{success}</p>}
        <form onSubmit={handleSubmit}>
          <div className={styles.inputGroup}>
            <label>Company Name</label>
            <input type="text" name="companyName" value={formData.companyName} disabled />
          </div>
          <div className={styles.inputGroup}>
            <label>Job Title / Role</label>
            <input type="text" name="jobTitle" value={formData.jobTitle} onChange={handleChange} required />
          </div>
          <div className={styles.inputGroup}>
            <label>Job Description</label>
            <textarea name="jobDescription" value={formData.jobDescription} onChange={handleChange} required />
          </div>
          <div className={styles.inputGroup}>
            <label>Responsibilities (comma-separated)</label>
            <textarea name="responsibilities" value={formData.responsibilities} onChange={handleChange} required />
          </div>
          <div className={styles.inputGroup}>
            <label>Required Skills (comma-separated)</label>
            <input type="text" name="skills" value={formData.skills} onChange={handleChange} required />
          </div>
          <div className={styles.inputGrid}>
            <div className={styles.inputGroup}>
              <label>Location</label>
              <input type="text" name="location" value={formData.location} placeholder="e.g., Hyderabad, Remote" onChange={handleChange} required />
            </div>
            <div className={styles.inputGroup}>
              <label>Experience Required</label>
              <input type="text" name="experienceRequired" value={formData.experienceRequired} placeholder="e.g., 2-4 years" onChange={handleChange} required />
            </div>
          </div>
          <div className={styles.inputGrid}>
            <div className={styles.inputGroup}>
              <label>Contract Type</label>
              <select name="contractType" value={formData.contractType} onChange={handleChange}>
                <option value="Full-Time">Full-Time</option>
                <option value="Part-Time">Part-Time</option>
                <option value="Contract">Contract</option>
              </select>
            </div>
            <div className={styles.inputGroup}>
              <label>Availability Needed</label>
              <select name="availability" value={formData.availability} onChange={handleChange}>
                <option value="Immediate">Immediate</option>
                <option value="Within 2 weeks">Within 2 weeks</option>
                <option value="Within 1 month">Within 1 month</option>
              </select>
            </div>
          </div>
          <div className={styles.inputGrid}>
            <div className={styles.inputGroup}>
              <label>Project Duration</label>
              <input type="text" name="duration" value={formData.duration} placeholder="e.g., 6 months" onChange={handleChange} required />
            </div>
            <div className={styles.inputGroup}>
              <label>Budget</label>
              <input type="text" name="budget" value={formData.budget} placeholder="e.g., ₹75,000/month" onChange={handleChange} required />
            </div>
          </div>
          <button type="submit" disabled={loading}>
            {loading ? 'Submitting...' : 'Submit Demand Post'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateDemandPost;