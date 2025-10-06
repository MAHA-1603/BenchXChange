// import React, { useState, useEffect } from 'react';
// import styles from './MyPosts.module.scss'; // A new stylesheet
// import { FaEdit, FaTrash } from 'react-icons/fa';

// const MySupplyPosts = () => {
//   const [posts, setPosts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');

//   useEffect(() => {
//     const fetchPosts = async () => {
//       setLoading(true);
//       setError('');
//       try {
//         const token = localStorage.getItem('token');
//         const response = await fetch('http://localhost:5000/bench/bench', {
//           headers: {
//             'Authorization': `Bearer ${token}`
//           }
//         });

//         if (!response.ok) {
//           throw new Error('Failed to fetch your posts.');
//         }

//         const data = await response.json();
//         // setPosts(data.data); // Get the posts from the 'data' property
//         setPosts(Array.isArray(data.data) ? data.data : []);

//       } catch (err) {
//         setError(err.message);
//       } finally {
//         setLoading(false);  
//       }
//     };
//     fetchPosts();
//   }, []); // The empty array ensures this runs only once

//   if (loading) return <p>Loading your posts...</p>;
//   if (error) return <p className={styles.error}>{error}</p>;

//   return (
//     <div className={styles.postsContainer}>
//       <h2>My Supply Posts</h2>
//       {posts.length === 0 ? (
//         <p>You have not created any supply posts yet.</p>
//       ) : (
//         <div className={styles.postsGrid}>
//           {posts.map(post => (
//             <div key={post._id} className={styles.postCard}>
//               <h3>{post.title}</h3>
//               <p className={styles.experience}>{post.experience} experience</p>
//               <div className={styles.skills}>
//                 {post.skills.map(skill => <span key={skill} className={styles.skillTag}>{skill}</span>)}
//               </div>
//               <p className={styles.location}>Location: {post.location}</p>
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

// export default MySupplyPosts;







// import React, { useState, useEffect } from 'react';
// import styles from './MyPosts.module.scss';
// import { FaEdit, FaTrash } from 'react-icons/fa';

// const MySupplyPosts = () => {
//   const [posts, setPosts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');
//   const [editingPost, setEditingPost] = useState(null); // Track which post is being edited
//   const [formData, setFormData] = useState({}); // Store editable fields

//   useEffect(() => {
//     const fetchPosts = async () => {
//       setLoading(true);
//       setError('');
//       try {
//         const token = localStorage.getItem('token');
//         const response = await fetch('http://localhost:5000/bench/bench', {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         });

//         if (!response.ok) throw new Error('Failed to fetch your posts.');

//         const data = await response.json();
//         const postsData = Array.isArray(data)
//           ? data
//           : Array.isArray(data.data)
//           ? data.data
//           : [];

//         setPosts(postsData);
//       } catch (err) {
//         setError(err.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchPosts();
//   }, []);

//   // 📝 Handle Update
//   const handleUpdate = async (id) => {
//     try {
//       const token = localStorage.getItem('token');
//       const response = await fetch(`http://localhost:5000/bench/bench/${id}`, {
//         method: 'PUT',
//         headers: {
//           'Content-Type': 'application/json',
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify(formData),
//       });

//       if (!response.ok) throw new Error('Failed to update post.');

//       const result = await response.json();

//       // Update UI
//       setPosts((prev) =>
//         prev.map((post) =>
//           post._id === id ? { ...post, ...result.data } : post
//         )
//       );

//       setEditingPost(null);
//       setFormData({});
//       alert('Post updated successfully!');
//     } catch (err) {
//       alert(err.message);
//     }
//   };

//   // ❌ Handle Delete
//   const handleDelete = async (id) => {
//     if (!window.confirm('Are you sure you want to delete this post?')) return;

//     try {
//       const token = localStorage.getItem('token');
//       const response = await fetch(`http://localhost:5000/bench/bench/${id}`, {
//         method: 'DELETE',
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       });

//       if (!response.ok) throw new Error('Failed to delete post.');

//       await response.json();

//       // Update UI
//       setPosts((prev) => prev.filter((post) => post._id !== id));
//       alert('Post deleted successfully!');
//     } catch (err) {
//       alert(err.message);
//     }
//   };

//   // 🖊️ Handle Input Change
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: name === 'skills' ? value.split(',').map((s) => s.trim()) : value,
//     }));
//   };

//   if (loading) return <p>Loading your posts...</p>;
//   if (error) return <p className={styles.error}>{error}</p>;

//   return (
//     <div className={styles.postsContainer}>
//       <h2>My Supply Posts</h2>
//       {posts.length === 0 ? (
//         <p>You have not created any supply posts yet.</p>
//       ) : (
//         <div className={styles.postsGrid}>
//           {posts.map((post) => (
//             <div key={post._id} className={styles.postCard}>
//               {editingPost === post._id ? (
//                 <>
//                   {/* --- Full Edit Form --- */}
//                   <input
//                     type="text"
//                     name="title"
//                     value={formData.title || ''}
//                     onChange={handleChange}
//                     placeholder="Title"
//                     className={styles.inputField}
//                   />
//                   <input
//                     type="text"
//                     name="skills"
//                     value={formData.skills ? formData.skills.join(', ') : ''}
//                     onChange={handleChange}
//                     placeholder="Skills (comma separated)"
//                     className={styles.inputField}
//                   />
//                   <input
//                     type="text"
//                     name="experience"
//                     value={formData.experience || ''}
//                     onChange={handleChange}
//                     placeholder="Experience"
//                     className={styles.inputField}
//                   />
//                   <textarea
//                     name="description"
//                     value={formData.description || ''}
//                     onChange={handleChange}
//                     placeholder="Description"
//                     className={styles.inputField}
//                   />
//                   <input
//                     type="text"
//                     name="availability"
//                     value={formData.availability || ''}
//                     onChange={handleChange}
//                     placeholder="Availability"
//                     className={styles.inputField}
//                   />
//                   <input
//                     type="text"
//                     name="location"
//                     value={formData.location || ''}
//                     onChange={handleChange}
//                     placeholder="Location"
//                     className={styles.inputField}
//                   />
//                   <input
//                     type="text"
//                     name="noticePeriod"
//                     value={formData.noticePeriod || ''}
//                     onChange={handleChange}
//                     placeholder="Notice Period"
//                     className={styles.inputField}
//                   />
//                   <input
//                     type="text"
//                     name="durationPreferred"
//                     value={formData.durationPreferred || ''}
//                     onChange={handleChange}
//                     placeholder="Duration Preferred"
//                     className={styles.inputField}
//                   />
//                   <input
//                     type="text"
//                     name="budget"
//                     value={formData.budget || ''}
//                     onChange={handleChange}
//                     placeholder="Budget"
//                     className={styles.inputField}
//                   />

//                   <div className={styles.actions}>
//                     <button
//                       className={styles.saveButton}
//                       onClick={() => handleUpdate(post._id)}
//                     >
//                       Save
//                     </button>
//                     <button
//                       className={styles.cancelButton}
//                       onClick={() => {
//                         setEditingPost(null);
//                         setFormData({});
//                       }}
//                     >
//                       Cancel
//                     </button>
//                   </div>
//                 </>
//               ) : (
//                 <>
//                   {/* --- Normal Card --- */}
//                   <h3>{post.title}</h3>
//                   <p className={styles.experience}>
//                     {post.experience} experience
//                   </p>
//                   <div className={styles.skills}>
//                     {Array.isArray(post.skills) &&
//                       post.skills.map((skill, idx) => (
//                         <span key={idx} className={styles.skillTag}>
//                           {skill}
//                         </span>
//                       ))}
//                   </div>
//                   <p>Description: {post.description}</p>
//                   <p>Availability: {post.availability}</p>
//                   <p className={styles.location}>
//                     Location: {post.location}
//                   </p>
//                   <p>Notice Period: {post.noticePeriod}</p>
//                   <p>Duration: {post.durationPreferred}</p>
//                   <div className={styles.cardFooter}>
//                     <p>Budget: {post.budget}</p>
//                     <div className={styles.actions}>
//                       <button
//                         className={styles.actionButton}
//                         title="Edit"
//                         onClick={() => {
//                           setEditingPost(post._id);
//                           setFormData(post);
//                         }}
//                       >
//                         <FaEdit />
//                       </button>
//                       <button
//                         className={`${styles.actionButton} ${styles.deleteButton}`}
//                         title="Delete"
//                         onClick={() => handleDelete(post._id)}
//                       >
//                         <FaTrash />
//                       </button>
//                     </div>
//                   </div>
//                 </>
//               )}
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default MySupplyPosts;




import React, { useState, useEffect } from "react";
import styles from "./MyPosts.module.scss";
import { FaEdit, FaTrash } from "react-icons/fa";

const MySupplyPosts = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingPost, setEditingPost] = useState(null);
  const [formData, setFormData] = useState({});
  const [isModalClosing, setIsModalClosing] = useState(false); // new state

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      setError("");
      try {
        const token = localStorage.getItem("token");
        const response = await fetch("http://localhost:5000/bench/bench", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!response.ok) throw new Error("Failed to fetch your posts.");

        const data = await response.json();
        const postsData = Array.isArray(data)
          ? data
          : Array.isArray(data.data)
          ? data.data
          : [];
        setPosts(postsData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "skills" ? value.split(",").map((s) => s.trim()) : value,
    }));
  };

  const handleUpdate = async (id) => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`http://localhost:5000/bench/bench/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error("Failed to update post.");

      const result = await response.json();
      setPosts((prev) =>
        prev.map((post) => (post._id === id ? { ...post, ...result.data } : post))
      );
      closeModal();
      alert("Post updated successfully!");
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;

    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`http://localhost:5000/bench/bench/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!response.ok) throw new Error("Failed to delete post.");
      await response.json();
      setPosts((prev) => prev.filter((post) => post._id !== id));
      alert("Post deleted successfully!");
    } catch (err) {
      alert(err.message);
    }
  };

  // Close modal with animation
  const closeModal = () => {
    setIsModalClosing(true);
    setTimeout(() => {
      setEditingPost(null);
      setFormData({});
      setIsModalClosing(false);
    }, 300); // duration matches CSS animation
  };

  if (loading) return <p>Loading your posts...</p>;
  if (error) return <p className={styles.error}>{error}</p>;

  return (
    <div className={styles.postsContainer}>
      <h2>My Supply Posts</h2>
      {posts.length === 0 ? (
        <p>You have not created any supply posts yet.</p>
      ) : (
        <div className={styles.postsGrid}>
          {posts.map((post) => (
            <div key={post._id} className={styles.postCard}>


              <div className={styles.cardFooter}>
                <div className={styles.actions}>
                  <button
                    className={styles.actionButton}
                    onClick={() => {
                      setEditingPost(post);
                      setFormData(post);
                    }}
                  >
                    <FaEdit className={styles.icon} />
                  </button>
                  <button
                    className={`${styles.actionButton} ${styles.deleteButton}`}
                    onClick={() => handleDelete(post._id)}
                  >
                    <FaTrash className={styles.icon} />
                  </button>
                </div>
              </div>


              <h3>{post.title}</h3>
              <p>{post.experience} experience</p>
              <div className={styles.skills}>
                {Array.isArray(post.skills) &&
                  post.skills.map((skill, idx) => (
                    <span key={idx} className={styles.skillTag}>{skill}</span>
                  ))}
              </div>
              <p><span>Description:</span> {post.description}</p>
              <p><span>Availability:</span> {post.availability}</p>
              <p><span>Location:</span> {post.location}</p>
              <p><span>Notice Period:</span> {post.noticePeriod}</p>
              <p><span>Duration Preferred:</span> {post.durationPreferred}</p>
              <p><span>Budget:</span> {post.budget}</p>
              {/* <div className={styles.cardFooter}>
                <div className={styles.actions}>
                  <button
                    className={styles.actionButton}
                    onClick={() => {
                      setEditingPost(post);
                      setFormData(post);
                    }}
                  >
                    <FaEdit className={styles.icon} />
                  </button>
                  <button
                    className={`${styles.actionButton} ${styles.deleteButton}`}
                    onClick={() => handleDelete(post._id)}
                  >
                    <FaTrash className={styles.icon} />
                  </button>
                </div>
              </div> */}
            </div>
          ))}
        </div>
      )}

      {/* --- True Popup Modal --- */}
      {editingPost && (
        <div
          className={`${styles.modalOverlay} ${
            isModalClosing ? styles.modalOverlayClose : ""
          }`}
          onClick={closeModal}
        >
          <div
            className={`${styles.modalContent} ${
              isModalClosing ? styles.modalContentClose : ""
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <h3>Edit Post</h3>
            <input
              name="title"
              value={formData.title || ""}
              onChange={handleChange}
              placeholder="Title"
              className={styles.inputField}
            />
            <input
              name="skills"
              value={formData.skills ? formData.skills.join(", ") : ""}
              onChange={handleChange}
              placeholder="Skills (comma separated)"
              className={styles.inputField}
            />
            <input
              name="experience"
              value={formData.experience || ""}
              onChange={handleChange}
              placeholder="Experience"
              className={styles.inputField}
            />
            <textarea
              name="description"
              value={formData.description || ""}
              onChange={handleChange}
              placeholder="Description"
              className={styles.inputField}
            />
            <input
              name="availability"
              value={formData.availability || ""}
              onChange={handleChange}
              placeholder="Availability"
              className={styles.inputField}
            />
            <input
              name="location"
              value={formData.location || ""}
              onChange={handleChange}
              placeholder="Location"
              className={styles.inputField}
            />
            <input
              name="noticePeriod"
              value={formData.noticePeriod || ""}
              onChange={handleChange}
              placeholder="Notice Period"
              className={styles.inputField}
            />
            <input
              name="durationPreferred"
              value={formData.durationPreferred || ""}
              onChange={handleChange}
              placeholder="Duration Preferred"
              className={styles.inputField}
            />
            <input
              name="budget"
              value={formData.budget || ""}
              onChange={handleChange}
              placeholder="Budget"
              className={styles.inputField}
            />
            <div className={styles.modalActions}>
              <button
                className={styles.saveButton}
                onClick={() => handleUpdate(editingPost._id)}
              >
                Save
              </button>
              <button className={styles.cancelButton} onClick={closeModal}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
      {/* --- End Modal --- */}
    </div>
  );
};

export default MySupplyPosts;

