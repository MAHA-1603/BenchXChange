// import { useState, useEffect } from "react";
// import { FaEdit, FaTrash } from "react-icons/fa";
// import styles from "./MergedSupplyPosts.module.scss";

// const MergedSupplyPosts = () => {
//   // --- Form state ---
//   const [formData, setFormData] = useState({
//     verificationId: "",
//     title: "",
//     skills: "",
//     experience: "",
//     description: "",
//     availability: "Immediate",
//     location: "onsite",
//     noticePeriod: "",
//     durationPreferred: "Long-term",
//     budget: "",
//   });
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");

//   // --- Posts state ---
//   const [posts, setPosts] = useState([]);
//   const [loadingPosts, setLoadingPosts] = useState(true);
//   const [postsError, setPostsError] = useState("");
//   const [editingPost, setEditingPost] = useState(null);
//   const [editingForm, setEditingForm] = useState({});
//   const [isModalClosing, setIsModalClosing] = useState(false);

//   // --- Handle form change ---
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   };

//   // --- Submit new post ---
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError("");
//     setSuccess("");

//     try {
//       const token = localStorage.getItem("token");
//       const companyDetails = JSON.parse(localStorage.getItem("company details"));
//       const companyId = companyDetails?._id;

//       if (!companyId) throw new Error("Company ID not found. Please log in again.");

//       const payload = {
//         ...formData,
//         companyId,
//         verificationId: companyId,
//         skills: formData.skills.split(",").map((s) => s.trim()),
//       };

//       const response = await fetch("http://localhost:5000/bench/benchcreate", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify(payload),
//       });

//       const data = await response.json();
//       if (!response.ok) throw new Error(data.message || "Failed to create post.");

//       setSuccess("Supply post created successfully!");
//       setFormData({
//         title: "",
//         skills: "",
//         experience: "",
//         description: "",
//         availability: "Immediate",
//         location: "onsite",
//         noticePeriod: "",
//         durationPreferred: "Long-term",
//         budget: "",
//       });

//       fetchPosts(); // refresh posts after creation
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // --- Fetch posts ---
//   const fetchPosts = async () => {
//     setLoadingPosts(true);
//     setPostsError("");
//     try {
//       const token = localStorage.getItem("token");
//       const response = await fetch("http://localhost:5000/bench/bench", {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       if (!response.ok) throw new Error("Failed to fetch posts.");
//       const data = await response.json();
//       const postsData = Array.isArray(data)
//         ? data
//         : Array.isArray(data.data)
//         ? data.data
//         : [];
//       setPosts(postsData);
//     } catch (err) {
//       setPostsError(err.message);
//     } finally {
//       setLoadingPosts(false);
//     }
//   };

//   useEffect(() => {
//     fetchPosts();
//   }, []);

//   // --- Handle post edit ---
//   const handleEditClick = (post) => {
//     setEditingPost(post);
//     setEditingForm({ ...post });
//   };

//   const handleEditChange = (e) => {
//     const { name, value } = e.target;
//     setEditingForm((prev) => ({
//       ...prev,
//       [name]: name === "skills" ? value.split(",").map((s) => s.trim()) : value,
//     }));
//   };

//   const handleUpdate = async (id) => {
//     try {
//       const token = localStorage.getItem("token");
//       const response = await fetch(`http://localhost:5000/bench/bench/${id}`, {
//         method: "PUT",
//         headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
//         body: JSON.stringify(editingForm),
//       });
//       if (!response.ok) throw new Error("Failed to update post.");
//       await response.json();
//       fetchPosts();
//       closeModal();
//       alert("Post updated successfully!");
//     } catch (err) {
//       alert(err.message);
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this post?")) return;
//     try {
//       const token = localStorage.getItem("token");
//       const response = await fetch(`http://localhost:5000/bench/bench/${id}`, {
//         method: "DELETE",
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       if (!response.ok) throw new Error("Failed to delete post.");
//       await response.json();
//       fetchPosts();
//       alert("Post deleted successfully!");
//     } catch (err) {
//       alert(err.message);
//     }
//   };

//   const closeModal = () => {
//     setIsModalClosing(true);
//     setTimeout(() => {
//       setEditingPost(null);
//       setEditingForm({});
//       setIsModalClosing(false);
//     }, 300);
//   };

//   return (
//     <div className={styles.pageWrapper}>
//       {/* --- Form Section --- */}
//       <div className={styles.leftForm}>
//         <h2>Create Supply Post</h2>
//         {error && <p className={styles.error}>{error}</p>}
//         {success && <p className={styles.success}>{success}</p>}
//         <form onSubmit={handleSubmit}>
//           <div className={styles.inputGrid}>
//             <div className={styles.inputGroup}>
//               <label>Title / Role Name</label>
//               <input name="title" value={formData.title} onChange={handleChange} required />
//             </div>
//             <div className={styles.inputGroup}>
//               <label>Experience</label>
//               <input name="experience" value={formData.experience} onChange={handleChange} required />
//             </div>
//           </div>

//           <div className={styles.inputGroup}>
//             <label>Skills (comma-separated)</label>
//             <input name="skills" value={formData.skills} onChange={handleChange} required />
//           </div>

//           <div className={styles.inputGroup}>
//             <label>Description</label>
//             <textarea name="description" value={formData.description} onChange={handleChange} required />
//           </div>

//           <div className={styles.inputGrid}>
//             <div className={styles.inputGroup}>
//               <label>Availability</label>
//               <select name="availability" value={formData.availability} onChange={handleChange}>
//                 <option value="Immediate">Immediate</option>
//                 <option value="Part Time">Part Time</option>
//               </select>
//             </div>
//             <div className={styles.inputGroup}>
//               <label>Location</label>
//               <select name="location" value={formData.location} onChange={handleChange}>
//                 <option value="onsite">Onsite</option>
//                 <option value="remote">Remote</option>
//                 <option value="hybrid">Hybrid</option>
//               </select>
//             </div>
//           </div>

//           <div className={styles.inputGrid}>
//             <div className={styles.inputGroup}>
//               <label>Notice Period</label>
//               <input name="noticePeriod" value={formData.noticePeriod} onChange={handleChange} />
//             </div>
//             <div className={styles.inputGroup}>
//               <label>Duration Preferred</label>
//               <select name="durationPreferred" value={formData.durationPreferred} onChange={handleChange}>
//                 <option value="Long-term">Long-term</option>
//                 <option value="Short-term">Short-term</option>
//                 <option value="1 Month">1 Month</option>
//               </select>
//             </div>
//           </div>

//           <div className={styles.inputGroup}>
//             <label>Budget</label>
//             <input name="budget" value={formData.budget} onChange={handleChange} />
//           </div>

//           <button type="submit" disabled={loading} className={styles.subbutton}>
//             {loading ? "Submitting..." : "Submit Post"}
//           </button>
//         </form>
//       </div>

//       {/* --- Posts Section --- */}
//       <div className={styles.rightPosts}>
//         <h2>My Supply Posts</h2>
//         {loadingPosts ? (
//           <p>Loading posts...</p>
//         ) : postsError ? (
//           <p className={styles.error}>{postsError}</p>
//         ) : posts.length === 0 ? (
//           <p>No supply posts yet.</p>
//         ) : (
//           <>
//             <div className={styles.postsGrid}>
//               {posts.slice(0, 3).map((post) => (
//                 <div key={post._id} className={styles.postCard}>
//                   <h3>{post.title}</h3>
//                   <p>{post.experience} experience</p>
//                   <div className={styles.skills}>
//                     {post.skills?.map((skill, idx) => (
//                       <span key={idx} className={styles.skillTag}>{skill}</span>
//                     ))}
//                   </div>
//                   <p>{post.description}</p>
//                   <p>{post.availability} | {post.location}</p>
//                   <p><span>Notice:</span> {post.noticePeriod}</p>
//                   <p><span>Duration:</span> {post.durationPreferred}</p>
//                   <p><span>Budget:</span> {post.budget}</p>

//                   <div className={styles.actions}>
//                     <button onClick={() => handleEditClick(post)} className={`${styles.actionButton} ${styles.edit}`}><FaEdit/></button>
//                     <button onClick={() => handleDelete(post._id)} className={`${styles.actionButton} ${styles.deleteButton}`}><FaTrash /></button>
//                   </div>
//                 </div>
//               ))}
//             </div>
//             {posts.length > 3 && <p className={styles.viewAll}>Click here to view all posts</p>}
//           </>
//         )}
//       </div>

//       {/* --- Modal --- */}
//       {editingPost && (
//         <div className={`${styles.modalOverlay} ${isModalClosing ? styles.modalOverlayClose : ""}`} onClick={closeModal}>
//           <div className={`${styles.modalContent} ${isModalClosing ? styles.modalContentClose : ""}`} onClick={(e) => e.stopPropagation()}>
//             <h3>Edit Post</h3>
//             <input name="title" value={editingForm.title || ""} onChange={handleEditChange} placeholder="Title" className={styles.inputField} />
//             <input name="skills" value={editingForm.skills?.join(", ") || ""} onChange={handleEditChange} placeholder="Skills" className={styles.inputField} />
//             <input name="experience" value={editingForm.experience || ""} onChange={handleEditChange} placeholder="Experience" className={styles.inputField} />
//             <textarea name="description" value={editingForm.description || ""} onChange={handleEditChange} placeholder="Description" className={styles.inputField} />
//             <input name="availability" value={editingForm.availability || ""} onChange={handleEditChange} placeholder="Availability" className={styles.inputField} />
//             <input name="location" value={editingForm.location || ""} onChange={handleEditChange} placeholder="Location" className={styles.inputField} />
//             <input name="noticePeriod" value={editingForm.noticePeriod || ""} onChange={handleEditChange} placeholder="Notice Period" className={styles.inputField} />
//             <input name="durationPreferred" value={editingForm.durationPreferred || ""} onChange={handleEditChange} placeholder="Duration" className={styles.inputField} />
//             <input name="budget" value={editingForm.budget || ""} onChange={handleEditChange} placeholder="Budget" className={styles.inputField} />
//             <div className={styles.modalActions}>
//               <button className={styles.saveButton} onClick={() => handleUpdate(editingPost._id)}>Save</button>
//               <button className={styles.cancelButton} onClick={closeModal}>Cancel</button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default MergedSupplyPosts;






import { useState, useEffect } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import { Link, Outlet } from "react-router-dom";
import styles from "./MergedSupplyPosts.module.scss";

const MergedSupplyPosts = () => {
  const [formData, setFormData] = useState({
    verificationId: "",
    title: "",
    skills: "",
    experience: "",
    description: "",
    availability: "Immediate",
    location: "onsite",
    noticePeriod: "",
    durationPreferred: "Long-term",
    budget: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [posts, setPosts] = useState([]);
  const [loadingPosts, setLoadingPosts] = useState(true);
  const [postsError, setPostsError] = useState("");
  const [editingPost, setEditingPost] = useState(null);
  const [editingForm, setEditingForm] = useState({});
  const [isModalClosing, setIsModalClosing] = useState(false);
  const [formVisible, setFormVisible] = useState(false);

  // --- Handle form change ---
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // --- Submit new post ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const token = localStorage.getItem("token");
      const companyDetails = JSON.parse(localStorage.getItem("company details"));
      const companyId = companyDetails?._id;

      if (!companyId) throw new Error("Company ID not found. Please log in again.");

      const payload = {
        ...formData,
        companyId,
        verificationId: companyId,
        skills: formData.skills.split(",").map((s) => s.trim()),
      };

      const response = await fetch(" https://benchbackend-194z.onrender.com/bench/benchcreate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Failed to create post.");

      setSuccess("Supply post created successfully!");
      setFormData({
        title: "",
        skills: "",
        experience: "",
        description: "",
        availability: "Immediate",
        location: "onsite",
        noticePeriod: "",
        durationPreferred: "Long-term",
        budget: "",
      });

      fetchPosts();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // --- Fetch posts ---
  const fetchPosts = async () => {
    setLoadingPosts(true);
    setPostsError("");
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(" https://benchbackend-194z.onrender.com/bench/bench", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) throw new Error("Failed to fetch posts.");
      const data = await response.json();
      const postsData = Array.isArray(data)
        ? data
        : Array.isArray(data.data)
        ? data.data
        : [];
      setPosts(postsData);
      setTimeout(() => setFormVisible(true), 100); // trigger form animation
    } catch (err) {
      setPostsError(err.message);
    } finally {
      setLoadingPosts(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // --- Handle post edit ---
  const handleEditClick = (post) => {
    setEditingPost(post);
    setEditingForm({ ...post });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditingForm((prev) => ({
      ...prev,
      [name]: name === "skills" ? value.split(",").map((s) => s.trim()) : value,
    }));
  };

  const handleUpdate = async (id) => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(` https://benchbackend-194z.onrender.com/bench/bench/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify(editingForm),
      });
      if (!response.ok) throw new Error("Failed to update post.");
      await response.json();
      fetchPosts();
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
      const response = await fetch(` https://benchbackend-194z.onrender.com/bench/bench/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) throw new Error("Failed to delete post.");
      await response.json();
      fetchPosts();
      alert("Post deleted successfully!");
    } catch (err) {
      alert(err.message);
    }
  };

  const closeModal = () => {
    setIsModalClosing(true);
    setTimeout(() => {
      setEditingPost(null);
      setEditingForm({});
      setIsModalClosing(false);
    }, 300);
  };

  return (
    <div className={styles.pageWrapper}>
      {/* --- Form Section --- */}
      <div className={`${styles.leftForm} ${formVisible ? styles.slideUp : ""}`}>
        <h2>Create Supply Post</h2>
        {error && <p className={styles.error}>{error}</p>}
        {success && <p className={styles.success}>{success}</p>}
        <form onSubmit={handleSubmit}>
          {/* Input fields */}
          <div className={styles.inputGrid}>
            <div className={styles.inputGroup}>
              <label>Title / Role Name</label>
              <input name="title" value={formData.title} onChange={handleChange} required />
            </div>
            <div className={styles.inputGroup}>
              <label>Experience</label>
              <input name="experience" value={formData.experience} onChange={handleChange} required />
            </div>
          </div>
          <div className={styles.inputGroup}>
            <label>Skills (comma-separated)</label>
            <input name="skills" value={formData.skills} onChange={handleChange} required />
          </div>
          <div className={styles.inputGroup}>
            <label>Description</label>
            <textarea name="description" value={formData.description} onChange={handleChange} required />
          </div>
          <div className={styles.inputGrid}>
            <div className={styles.inputGroup}>
              <label>Availability</label>
              <select name="availability" value={formData.availability} onChange={handleChange}>
                <option value="Immediate">Immediate</option>
                <option value="Part Time">Part Time</option>
              </select>
            </div>
            <div className={styles.inputGroup}>
              <label>Location</label>
              <select name="location" value={formData.location} onChange={handleChange}>
                <option value="onsite">Onsite</option>
                <option value="remote">Remote</option>
                <option value="hybrid">Hybrid</option>
              </select>
            </div>
          </div>
          <div className={styles.inputGrid}>
            <div className={styles.inputGroup}>
              <label>Notice Period</label>
              <input name="noticePeriod" value={formData.noticePeriod} onChange={handleChange} />
            </div>
            <div className={styles.inputGroup}>
              <label>Duration Preferred</label>
              <select name="durationPreferred" value={formData.durationPreferred} onChange={handleChange}>
                <option value="Long-term">Long-term</option>
                <option value="Short-term">Short-term</option>
                <option value="1 Month">1 Month</option>
              </select>
            </div>
          </div>
          <div className={styles.inputGroup}>
            <label>Budget</label>
            <input name="budget" value={formData.budget} onChange={handleChange} />
          </div>
          <button type="submit" disabled={loading} className={styles.subbutton}>
            {loading ? "Submitting..." : "Submit Post"}
          </button>
        </form>
      </div>

      {/* --- Posts Section --- */}
      <div className={`${styles.rightPosts} ${formVisible ? styles.slideUp : ""}`}>
        <h2>My Supply Posts</h2>
        {loadingPosts ? (
          <p>Loading posts...</p>
        ) : postsError ? (
          <p className={styles.error}>{postsError}</p>
        ) : posts.length === 0 ? (
          <p>No supply posts yet.</p>
        ) : (
          <>
            <div className={styles.postsGrid}>
              {posts.slice(0, 3).map((post, idx) => (
                <div
                  key={post._id}
                  className={styles.postCard}
                  style={{ animationDelay: `${0.2 + idx * 0.1}s` }}
                >
                  <h3>{post.title}</h3>
                  <p>{post.experience} experience</p>
                  <div className={styles.skills}>
                    {post.skills?.map((skill, idx) => (
                      <span key={idx} className={styles.skillTag}>{skill}</span>
                    ))}
                  </div>
                  <p>{post.description}</p>
                  <p>{post.availability} | {post.location}</p>
                  <p><span>Notice:</span> {post.noticePeriod}</p>
                  <p><span>Duration:</span> {post.durationPreferred}</p>
                  <p><span>Budget:</span> {post.budget}</p>

                  <div className={styles.actions}>
                    <button onClick={() => handleEditClick(post)} className={`${styles.actionButton} ${styles.edit}`}><FaEdit/></button>
                    <button onClick={() => handleDelete(post._id)} className={`${styles.actionButton} ${styles.deleteButton}`}><FaTrash /></button>
                  </div>
                </div>
              ))}
            </div>
            {posts.length > 3 && (
                <p>
                <Link to="/dashboard/all-posts"  className={styles.viewAll}>
                    Click here to view all posts
                </Link>
                </p>
            )}
          </>
        )}
      </div>

      {/* --- Modal --- */}
      {editingPost && (
        <div className={`${styles.modalOverlay} ${isModalClosing ? styles.modalOverlayClose : ""}`} onClick={closeModal}>
          <div className={`${styles.modalContent} ${isModalClosing ? styles.modalContentClose : ""}`} onClick={(e) => e.stopPropagation()}>
            <h3>Edit Post</h3>
            <input name="title" value={editingForm.title || ""} onChange={handleEditChange} placeholder="Title" className={styles.inputField} />
            <input name="skills" value={editingForm.skills?.join(", ") || ""} onChange={handleEditChange} placeholder="Skills" className={styles.inputField} />
            <input name="experience" value={editingForm.experience || ""} onChange={handleEditChange} placeholder="Experience" className={styles.inputField} />
            <textarea name="description" value={editingForm.description || ""} onChange={handleEditChange} placeholder="Description" className={styles.inputField} />
            <input name="availability" value={editingForm.availability || ""} onChange={handleEditChange} placeholder="Availability" className={styles.inputField} />
            <input name="location" value={editingForm.location || ""} onChange={handleEditChange} placeholder="Location" className={styles.inputField} />
            <input name="noticePeriod" value={editingForm.noticePeriod || ""} onChange={handleEditChange} placeholder="Notice Period" className={styles.inputField} />
            <input name="durationPreferred" value={editingForm.durationPreferred || ""} onChange={handleEditChange} placeholder="Duration" className={styles.inputField} />
            <input name="budget" value={editingForm.budget || ""} onChange={handleEditChange} placeholder="Budget" className={styles.inputField} />
            <div className={styles.modalActions}>
              <button className={styles.saveButton} onClick={() => handleUpdate(editingPost._id)}>Save</button>
              <button className={styles.cancelButton} onClick={closeModal}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default MergedSupplyPosts;