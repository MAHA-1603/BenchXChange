// import React, { useState, useEffect } from 'react';
// import styles from './MyPosts.module.scss';
// import { FaEdit, FaTrash } from 'react-icons/fa';

// const MyDemandPosts = () => {
//   const [posts, setPosts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');

//   useEffect(() => {
//     const fetchPosts = async () => {
//       setLoading(true);
//       setError('');
//       try {
//         const token = localStorage.getItem('token');
//         const response = await fetch('http://localhost:5000/seeker/getall', {
//           headers: {
//             'Authorization': `Bearer ${token}`
//           }
//         });

//         if (!response.ok) {
//           throw new Error('Failed to fetch your demand posts.');
//         }

//         const data = await response.json();
//         setPosts(data);
//       } catch (err) {
//         setError(err.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchPosts();
//   }, []);

//   if (loading) return <p>Loading your posts...</p>;
//   if (error) return <p className={styles.error}>{error}</p>;

//   return (
//     <div className={styles.postsContainer}>
//       <h2>My Demand Posts</h2>
      
//       {posts.length === 0 ? (
//         <p>You have not created any demand posts yet.</p>
//       ) : (
//         <div className={styles.postsGrid}>
//           {posts.map(post => (
//             <div key={post._id} className={styles.postCard}>
//               {/* Added company name from the nested object */}
//               <p className={styles.companyName}>{post.companyId?.companyName}</p>
//               <h3>{post.jobTitle}</h3>
//               <p className={styles.experience}>{post.experienceRequired} experience required</p>
              
//               <div className={styles.skills}>
//                 {post.skills.map(skill => <span key={skill} className={styles.skillTag}>{skill}</span>)}
//               </div>
              
//               <p className={styles.description}>{post.jobDescription}</p>

//               {/* Added Responsibilities list */}
//               <div className={styles.responsibilities}>
//                 <h4>Responsibilities:</h4>
//                 <ul>
//                   {post.responsibilities.map((resp, index) => <li key={index}>{resp}</li>)}
//                 </ul>
//               </div>

//               <div className={styles.details}>
//                 <p><span>Contract:</span> {post.contractType}</p>
//                 <p><strong>Duration:</strong> {post.duration}</p>
//                 <p><strong>Availability:</strong> {post.availability}</p>
//                 <p><strong>Location:</strong> {post.location}</p>
//               </div>
              
//               <div className={styles.cardFooter}>
//                 <p>Budget: {post.budget}</p>
//                 <div className={styles.actions}>
//                   <button className={styles.actionButton} title="Edit"><FaEdit /></button>
//                   <button className={`${styles.actionButton} ${styles.deleteButton}`} title="Delete"><FaTrash /></button>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default MyDemandPosts;







import React, { useState, useEffect } from 'react';
import styles from './MyPosts.module.scss';
import { FaEdit, FaTrash } from 'react-icons/fa';

const MyDemandPosts = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    jobTitle: '',
    jobDescription: '',
    responsibilities: '',
    skills: '',
    location: '',
    experienceRequired: '',
    duration: '',
    budget: '',
    availability: '',
    contractType: ''
  });

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    setLoading(true);
    setError('');
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/seeker/getall', {
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (!response.ok) throw new Error('Failed to fetch your demand posts.');
      const data = await response.json();
      setPosts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Create or Update post
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const payload = {
        ...formData,
        skills: formData.skills.split(',').map(s => s.trim()),
        responsibilities: formData.responsibilities.split(',').map(r => r.trim())
      };

      let url, method;
      if (editingId) {
        url = `http://localhost:5000/seeker/update/${editingId}`;
        method = 'PUT';
      } else {
        url = 'http://localhost:5000/seeker/demandcreate';
        method = 'POST';
      }

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Request failed');

      fetchPosts(); // refresh list
      setFormData({
        jobTitle: '',
        jobDescription: '',
        responsibilities: '',
        skills: '',
        location: '',
        experienceRequired: '',
        duration: '',
        budget: '',
        availability: '',
        contractType: ''
      });
      setEditingId(null); // reset editing
    } catch (err) {
      alert(err.message);
    }
  };

  const handleEdit = (post) => {
    setEditingId(post._id);
    setFormData({
      ...post,
      skills: post.skills.join(', '),
      responsibilities: post.responsibilities.join(', ')
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this post?')) return;
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:5000/seeker/delete/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Delete failed');
      setPosts(posts.filter(p => p._id !== id));
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) return <p>Loading your posts...</p>;
  if (error) return <p className={styles.error}>{error}</p>;

  return (
    <div className={styles.postsContainer}>
      <h2>Manage Demand Posts</h2>

      {/* --- Form --- */}
      <form className={styles.postForm} onSubmit={handleSubmit}>
        <input name="jobTitle" value={formData.jobTitle} onChange={handleChange} placeholder="Job Title" required />
        <textarea name="jobDescription" value={formData.jobDescription} onChange={handleChange} placeholder="Job Description" required />
        <textarea name="responsibilities" value={formData.responsibilities} onChange={handleChange} placeholder="Responsibilities (comma separated)" />
        <input name="skills" value={formData.skills} onChange={handleChange} placeholder="Skills (comma separated)" />
        <input name="location" value={formData.location} onChange={handleChange} placeholder="Location" />
        <input name="experienceRequired" value={formData.experienceRequired} onChange={handleChange} placeholder="Experience Required" />
        <input name="duration" value={formData.duration} onChange={handleChange} placeholder="Duration" />
        <input name="budget" value={formData.budget} onChange={handleChange} placeholder="Budget" />
        <input name="availability" value={formData.availability} onChange={handleChange} placeholder="Availability" />
        <input name="contractType" value={formData.contractType} onChange={handleChange} placeholder="Contract Type" />

        <button type="submit">{editingId ? 'Update Post' : 'Create Post'}</button>
        {editingId && (
          <button type="button" onClick={() => {
            setEditingId(null);
            setFormData({
              jobTitle: '',
              jobDescription: '',
              responsibilities: '',
              skills: '',
              location: '',
              experienceRequired: '',
              duration: '',
              budget: '',
              availability: '',
              contractType: ''
            });
          }}>
            Cancel
          </button>
        )}
      </form>

      {/* --- Posts List --- */}
      <div className={styles.postsGrid}>
        {posts.map(post => (
          <div key={post._id} className={styles.postCard}>
            <p className={styles.companyName}>{post.companyId?.companyName || 'N/A'}</p>
            <h3>{post.jobTitle}</h3>
            <p className={styles.experience}>{post.experienceRequired} experience required</p>

            <div className={styles.skills}>
              {post.skills.map(skill => <span key={skill} className={styles.skillTag}>{skill}</span>)}
            </div>

            <p className={styles.description}>{post.jobDescription}</p>

            <div className={styles.responsibilities}>
              <h4>Responsibilities:</h4>
              <ul>
                {post.responsibilities.map((resp, idx) => <li key={idx}>{resp}</li>)}
              </ul>
            </div>

            <div className={styles.details}>
              <p><span>Contract:</span> {post.contractType}</p>
              <p><strong>Duration:</strong> {post.duration}</p>
              <p><strong>Availability:</strong> {post.availability}</p>
              <p><strong>Location:</strong> {post.location}</p>
            </div>

            <div className={styles.cardFooter}>
              <p>Budget: {post.budget}</p>
              <div className={styles.actions}>
                <button className={styles.actionButton} onClick={() => handleEdit(post)}><FaEdit /></button>
                <button className={`${styles.actionButton} ${styles.deleteButton}`} onClick={() => handleDelete(post._id)}><FaTrash /></button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyDemandPosts;