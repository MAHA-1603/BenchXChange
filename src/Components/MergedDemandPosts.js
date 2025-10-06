// // MergedDemandPosts.js
// import { useEffect, useState } from "react";
// import styles from "./MergedSupplyPosts.module.scss"; // your SCSS
// import { Link, Outlet } from "react-router-dom";
// import { FaEdit, FaTrash } from "react-icons/fa";


// const API_BASE = "http://localhost:5000/seeker"; // your seeker base

// const MergedDemandPosts = () => {
//   const [posts, setPosts] = useState([]);
//   const [loadingPosts, setLoadingPosts] = useState(true);
//   const [postsError, setPostsError] = useState("");
//   const [formVisible, setFormVisible] = useState(false);

//   const [formData, setFormData] = useState({
//     jobTitle: "",
//     location: "",
//     experienceRequired: "",
//     skills: "", // comma-separated in form
//     jobDescription: "",
//     responsibilities: "", // comma-separated in form
//     contractType: "Full-Time",
//     budget: "",
//     availability: "Immediate",
//     duration: "",
//     images: "", // comma-separated urls
//     companyName:""
//   });

//   const [editingId, setEditingId] = useState(null);
//   const [submitting, setSubmitting] = useState(false);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");

//   // prefill companyName if available in localStorage (matches your CreateDemandPost earlier)
//   useEffect(() => {
//     try {
//       const user = JSON.parse(localStorage.getItem("user"));
//       const companyDetails = JSON.parse(localStorage.getItem("company details"));
//       const companyName = user?.companyName || companyDetails?.companyName || "";
//       if (companyName) setFormData((p) => ({ ...p, companyName }));
//     } catch (e) {
//       // ignore parse errors
//     }
//   }, []);

//   // fetch posts
//   const fetchPosts = async () => {
//     setLoadingPosts(true);
//     setPostsError("");
//     try {
//       const token = localStorage.getItem("token");
//       const res = await fetch(`${API_BASE}/getall`, {
//         headers: token ? { Authorization: `Bearer ${token}` } : {}
//       });
//       if (!res.ok) {
//         const err = await res.json().catch(() => ({}));
//         throw new Error(err.message || "Failed to fetch demand posts.");
//       }
//       const data = await res.json();
//       setPosts(Array.isArray(data) ? data : []);
//       // trigger left/right animations (optional)
//       setTimeout(() => setFormVisible(true), 80);
//     } catch (err) {
//       setPostsError(err.message);
//     } finally {
//       setLoadingPosts(false);
//     }
//   };

//   useEffect(() => {
//     fetchPosts();
//   }, []);

//   // form input handler
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((p) => ({ ...p, [name]: value }));
//   };

//   // submit (create or update)
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setError("");
//     setSuccess("");

//     try {
//       const token = localStorage.getItem("token");

//       // Build payload shape expected by your API
//       const payload = {
//         jobTitle: formData.jobTitle,
//         location: formData.location,
//         experienceRequired: formData.experienceRequired,
//         skills: formData.skills
//           .split(",")
//           .map((s) => s.trim())
//           .filter(Boolean),
//         jobDescription: formData.jobDescription,
//         responsibilities: formData.responsibilities
//           .split(",")
//           .map((r) => r.trim())
//           .filter(Boolean),
//         contractType: formData.contractType,
//         budget: formData.budget,
//         availability: formData.availability,
//         duration: formData.duration,
//         images: formData.images
//           .split(",")
//           .map((i) => i.trim())
//           .filter(Boolean),
//         companyName: formData.companyName
//       };

//       let res, data;
//       if (editingId) {
//         res = await fetch(`${API_BASE}/update/${editingId}`, {
//           method: "PUT",
//           headers: {
//             "Content-Type": "application/json",
//             ...(token ? { Authorization: `Bearer ${token}` } : {})
//           },
//           body: JSON.stringify(payload)
//         });
//         data = await res.json();
//         if (!res.ok) throw new Error(data.message || "Failed to update post.");
//         setSuccess("Post updated successfully.");
//       } else {
//         res = await fetch(`${API_BASE}/create`, {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//             ...(token ? { Authorization: `Bearer ${token}` } : {})
//           },
//           body: JSON.stringify(payload)
//         });
//         data = await res.json();
//         if (!res.ok) throw new Error(data.message || "Failed to create post.");
//         setSuccess("Demand post created successfully.");
//       }

//       // refresh and reset form
//       await fetchPosts();
//       setEditingId(null);
//       // keep companyName after reset if it existed
//       const keepCompany = formData.companyName || "";
//       setFormData({
//         jobTitle: "",
//         location: "",
//         experienceRequired: "",
//         skills: "",
//         jobDescription: "",
//         responsibilities: "",
//         contractType: "Full-Time",
//         budget: "",
//         availability: "Immediate",
//         duration: "",
//         images: "",
//         companyName: keepCompany
//       });
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   // when user clicks "Edit" on a post -> populate the LEFT form for inline editing
//   const handleEdit = async (post) => {
//     // If we only have the minimal post in list, that's fine: use fields directly
//     setEditingId(post._id);
//     setFormData({
//       jobTitle: post.jobTitle || "",
//       location: post.location || "",
//       experienceRequired: post.experienceRequired || "",
//       skills: Array.isArray(post.skills) ? post.skills.join(", ") : (post.skills || ""),
//       jobDescription: post.jobDescription || "",
//       responsibilities: Array.isArray(post.responsibilities) ? post.responsibilities.join(", ") : (post.responsibilities || ""),
//       contractType: post.contractType || "Full-Time",
//       budget: post.budget || "",
//       availability: post.availability || "Immediate",
//       duration: post.duration || "",
//       images: Array.isArray(post.images) ? post.images.join(", ") : (post.images || ""),
//       companyName: (post.companyId && post.companyId.companyName) || post.companyName || ""
//     });

//     // scroll to top of page to show form (optional)
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   // delete post
//   const handleDelete = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this post?")) return;
//     setError("");
//     try {
//       const token = localStorage.getItem("token");
//       const res = await fetch(`${API_BASE}/delete/${id}`, {
//         method: "DELETE",
//         headers: {
//           ...(token ? { Authorization: `Bearer ${token}` } : {})
//         }
//       });
//       const data = await res.json().catch(() => ({}));
//       if (!res.ok) throw new Error(data.message || "Failed to delete post.");
//       setSuccess("Post deleted.");
//       await fetchPosts();
//     } catch (err) {
//       setError(err.message);
//     }
//   };

//   return (
//     <div className={styles.pageWrapper}>
//       {/* --- Left: Form (same look as your supply merged) --- */}
//       <div className={`${styles.leftForm} ${formVisible ? styles.slideUp : ""}`}>
//         <h2>{editingId ? "Edit Demand Post" : "Create Demand Post"}</h2>

//         {error && <div className={styles.error}>{error}</div>}
//         {success && <div className={styles.success}>{success}</div>}

//         <form onSubmit={handleSubmit}>
//           <div className={styles.inputGrid}>
//             <div className={styles.inputGroup}>
//               <label>Job Title / Role</label>
//               <input name="jobTitle" value={formData.jobTitle} onChange={handleChange} required />
//             </div>

//             <div className={styles.inputGroup}>
//               <label>Location</label>
//               <input name="location" value={formData.location} onChange={handleChange} placeholder="e.g., Hyderabad, Remote" />
//             </div>
//           </div>

//           <div className={styles.inputGroup}>
//             <label>Job Description</label>
//             <textarea name="jobDescription" value={formData.jobDescription} onChange={handleChange} required />
//           </div>

//           <div className={styles.inputGroup}>
//             <label>Responsibilities (comma-separated)</label>
//             <textarea name="responsibilities" value={formData.responsibilities} onChange={handleChange} />
//           </div>

//           <div className={styles.inputGroup}>
//             <label>Required Skills (comma-separated)</label>
//             <input name="skills" value={formData.skills} onChange={handleChange} required />
//           </div>

//           <div className={styles.inputGrid}>
//             <div className={styles.inputGroup}>
//               <label>Experience Required</label>
//               <input name="experienceRequired" value={formData.experienceRequired} onChange={handleChange} placeholder="e.g., 2-4 years" />
//             </div>

//             <div className={styles.inputGroup}>
//               <label>Contract Type</label>
//               <select name="contractType" value={formData.contractType} onChange={handleChange}>
//                 <option value="Full-Time">Full-Time</option>
//                 <option value="Part-Time">Part-Time</option>
//                 <option value="Contract">Contract</option>
//               </select>
//             </div>
//           </div>

//           <div className={styles.inputGrid}>
//             <div className={styles.inputGroup}>
//               <label>Duration</label>
//               <input name="duration" value={formData.duration} onChange={handleChange} placeholder="e.g., 6 months" />
//             </div>

//             <div className={styles.inputGroup}>
//               <label>Budget</label>
//               <input name="budget" value={formData.budget} onChange={handleChange} placeholder="e.g., ₹75,000/month" />
//             </div>
//           </div>

//           <div className={styles.inputGrid}>
//             <div className={styles.inputGroup}>
//               <label>Availability</label>
//               <select name="availability" value={formData.availability} onChange={handleChange}>
//                 <option value="Immediate">Immediate</option>
//                 <option value="Within 2 weeks">Within 2 weeks</option>
//                 <option value="Within 1 month">Within 1 month</option>
//               </select>
//             </div>

//             <div className={styles.inputGroup}>
//               <label>Images (comma-separated URLs)</label>
//               <input name="images" value={formData.images} onChange={handleChange} />
//             </div>
//           </div>

//           <div className={styles.inputGroup}>
//             <label>Company Name</label>
//             <input name="companyName" value={formData.companyName} onChange={handleChange} disabled style={{cursor:"not-allowed"}} />
//           </div>

//           <button type="submit" disabled={submitting} className={styles.subbutton}>
//             {submitting ? (editingId ? "Updating..." : "Submitting...") : (editingId ? "Update Post" : "Submit Post")}
//           </button>

//           {editingId && (
//             <button
//               type="button"
//               onClick={() => {
//                 // cancel editing
//                 const keepCompany = formData.companyName || "";
//                 setEditingId(null);
//                 setFormData({
//                   jobTitle: "",
//                   location: "",
//                   experienceRequired: "",
//                   skills: "",
//                   jobDescription: "",
//                   responsibilities: "",
//                   contractType: "Full-Time",
//                   budget: "",
//                   availability: "Immediate",
//                   duration: "",
//                   images: "",
//                   companyName: keepCompany
//                 });
//                 setError("");
//                 setSuccess("");
//               }}
//               style={{ marginLeft: 8 }}
//             >
//               Cancel
//             </button>
//           )}
//         </form>
//       </div>

//       {/* --- Right: Posts list (same layout as supply posts) --- */}
//       <div className={`${styles.rightPosts} ${formVisible ? styles.slideUp : ""}`}>
//         <h2>My Demand Posts</h2>

//         {loadingPosts ? (
//           <p>Loading posts...</p>
//         ) : postsError ? (
//           <p className={styles.error}>{postsError}</p>
//         ) : posts.length === 0 ? (
//           <p>No demand posts yet.</p>
//         ) : (
//           <>
//             <div className={styles.postsGrid}>
//               {posts.slice(0, 2).map((post, idx) => (
//                 <div key={post._id} className={styles.postCard} style={{ animationDelay: `${0.2 + idx * 0.08}s` }}>
//                   <p className={styles.companyName}>{post.companyId?.companyName || post.companyName || "CompanyName"}</p>
//                   <h3>{post.jobTitle}</h3>
//                   <p className={styles.experience}>{post.experienceRequired} experience required</p>

//                   <div className={styles.skills}>
//                     {(post.skills || []).map((skill, i) => (
//                       <span key={i} className={styles.skillTag}>{skill}</span>
//                     ))}
//                   </div>

//                   <p className={styles.description}>{post.jobDescription}</p>

//                   <div className={styles.responsibilities}>
//                     <h4>Responsibilities:</h4>
//                     <ul>
//                       {(post.responsibilities || []).map((r, i) => <li key={i}>{r}</li>)}
//                     </ul>
//                   </div>

//                   <div className={styles.details}>
//                     <p><span>Contract:</span> {post.contractType}</p>
//                     <p><strong>Duration:</strong> {post.duration}</p>
//                     <p><strong>Availability:</strong> {post.availability}</p>
//                     <p><strong>Location:</strong> {post.location}</p>
//                   </div>

//                   <div className={styles.cardFooter}>
//                     <p>Budget: {post.budget}</p>
//                     <div className={styles.actions}>
//                       <button className={`${styles.actionButton} ${styles.edit}`} onClick={() => handleEdit(post)}>Edit</button>
//                       <button className={`${styles.actionButton} ${styles.deleteButton}`} onClick={() => handleDelete(post._id)}>Delete</button>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>

//             {posts.length >= 2 && (
//               <p style={{ marginTop: 12 }}>
//                 {/* adjust route as you need */}
//                 <Link to="all-demand-posts" className={styles.viewAll}>Click here to view all posts</Link>
//               </p>
//             )}
//           </>
//         )}
//       </div>
//     </div>
//   );
// };
// export default MergedDemandPosts;






// MergedDemandPosts.js
import { useEffect, useState } from "react";
import styles from "./MergedDemandPosts.module.scss"; // your SCSS
import { Link, Outlet } from "react-router-dom";
import { FaEdit, FaTrash } from "react-icons/fa";

const API_BASE = " https://benchbackend-194z.onrender.com/seeker"; // your seeker base

const MergedDemandPosts = () => {
  const [posts, setPosts] = useState([]);
  const [loadingPosts, setLoadingPosts] = useState(true);
  const [postsError, setPostsError] = useState("");
  const [formVisible, setFormVisible] = useState(false);

  const [formData, setFormData] = useState({
    jobTitle: "",
    location: "",
    experienceRequired: "",
    skills: "", // comma-separated in form
    jobDescription: "",
    responsibilities: "", // comma-separated in form
    contractType: "Full-Time",
    budget: "",
    availability: "Immediate",
    duration: "",
    images: "", // comma-separated urls
    companyName: "",
  });

  // modal edit state
  const [editingPost, setEditingPost] = useState(null);
  const [editingForm, setEditingForm] = useState({});

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  // const [success, setSuccess] = useState("");

  const [createSuccess, setCreateSuccess] = useState("");
  const [editSuccess, setEditSuccess] = useState("");

  const [deleteSuccess, setDeleteSuccess] = useState("");



  // prefill companyName if available in localStorage (matches your CreateDemandPost earlier)
  useEffect(() => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      const companyDetails = JSON.parse(localStorage.getItem("company details"));
      const companyName = user?.companyName || companyDetails?.companyName || "";
      if (companyName) setFormData((p) => ({ ...p, companyName }));
    } catch (e) {
      // ignore parse errors
    }
  }, []);

  // fetch posts
  const fetchPosts = async () => {
    setLoadingPosts(true);
    setPostsError("");
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE}/getall`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {}
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || "Failed to fetch demand posts.");
      }
      const data = await res.json();
      setPosts(Array.isArray(data) ? data : []);
      // trigger left/right animations (optional)
      setTimeout(() => setFormVisible(true), 80);
    } catch (err) {
      setPostsError(err.message);
    } finally {
      setLoadingPosts(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // form input handler (left form - create)
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
  };

  // create new demand post (left form)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    setCreateSuccess("");
    try {
      const token = localStorage.getItem("token");

      // Build payload shape expected by your API
      const payload = {
        jobTitle: formData.jobTitle,
        location: formData.location,
        experienceRequired: formData.experienceRequired,
        skills: formData.skills
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        jobDescription: formData.jobDescription,
        responsibilities: formData.responsibilities
          .split(",")
          .map((r) => r.trim())
          .filter(Boolean),
        contractType: formData.contractType,
        budget: formData.budget,
        availability: formData.availability,
        duration: formData.duration,
        // images: formData.images
        //   .split(",")
        //   .map((i) => i.trim())
        //   .filter(Boolean),
          images: formData.images
    ? formData.images.startsWith("data:image")
      ? [formData.images] // store as a single-item array
      : formData.images.split(",").map(i => i.trim()).filter(Boolean)
    : [],
        companyName: formData.companyName
      };

      const res = await fetch(`${API_BASE}/create`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {})
        },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to create post.");

      setCreateSuccess("Demand post created successfully.");
      setTimeout(() => setCreateSuccess(""), 3000) //disappears after 3 seconds
      await fetchPosts();

      // reset create form but keep companyName
      const keepCompany = formData.companyName || "";
      setFormData({
        jobTitle: "",
        location: "",
        experienceRequired: "",
        skills: "",
        jobDescription: "",
        responsibilities: "",
        contractType: "Full-Time",
        budget: "",
        availability: "Immediate",
        duration: "",
        images: "",
        companyName: keepCompany
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  // open edit modal (populate modal form)
  const handleEditClick = (post) => {
    setEditingPost(post);
    setEditingForm({
      jobTitle: post.jobTitle || "",
      location: post.location || "",
      experienceRequired: post.experienceRequired || "",
      skills: Array.isArray(post.skills) ? post.skills.join(", ") : (post.skills || ""),
      jobDescription: post.jobDescription || "",
      responsibilities: Array.isArray(post.responsibilities) ? post.responsibilities.join(", ") : (post.responsibilities || ""),
      contractType: post.contractType || "Full-Time",
      budget: post.budget || "",
      availability: post.availability || "Immediate",
      duration: post.duration || "",
      images: Array.isArray(post.images) ? post.images.join(", ") : (post.images || ""),
      companyName: (post.companyId && post.companyId.companyName) || post.companyName || formData.companyName || ""
    });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditingForm((p) => ({ ...p, [name]: value }));
  };

  const closeModal = () => {
    setEditingPost(null);
    setEditingForm({});
  };

  // update post from modal
  const handleUpdate = async () => {
    if (!editingPost) return;
    setSubmitting(true);
    setError("");
    setEditSuccess("");
    try {
      const token = localStorage.getItem("token");
      const payload = {
        jobTitle: editingForm.jobTitle,
        location: editingForm.location,
        experienceRequired: editingForm.experienceRequired,
        skills: (editingForm.skills || "").split(",").map((s) => s.trim()).filter(Boolean),
        jobDescription: editingForm.jobDescription,
        responsibilities: (editingForm.responsibilities || "").split(",").map((r) => r.trim()).filter(Boolean),
        contractType: editingForm.contractType,
        budget: editingForm.budget,
        availability: editingForm.availability,
        duration: editingForm.duration,
        images: (editingForm.images || "").split(",").map((i) => i.trim()).filter(Boolean),
        companyName: editingForm.companyName || formData.companyName
      };

      const res = await fetch(`${API_BASE}/update/${editingPost._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {})
        },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to update post.");

      setEditSuccess((prev) => ({ ... prev, [editingPost._id]: "Post updated successfully."}));
      setTimeout(() => setEditSuccess(""), 3000) //disappears after 3 seconds
      await fetchPosts();
      closeModal();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  // delete post
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;
    setError("");
    setDeleteSuccess("");
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE}/delete/${id}`, {
        method: "DELETE",
        headers: {
          ...(token ? { Authorization: `Bearer ${token}` } : {})
        }
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message || "Failed to delete post.");
      setDeleteSuccess("Post deleted successfully.");
      setTimeout(() => setDeleteSuccess(""), 3000);

      await fetchPosts();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className={styles.pageWrapper}>
      {/* --- Left: Form (same look as your supply merged) --- */}
      <div className={`${styles.leftForm} ${formVisible ? styles.slideUp : ""}`}>
        <h2>Create Demand Post</h2>

        {error && <div className={styles.error}>{error}</div>}
        {createSuccess && <div className={styles.success}>{createSuccess}</div>}

        <form onSubmit={handleSubmit}>
          <div className={styles.inputGrid}>
            <div className={styles.inputGroup}>
              <label>Job Title / Role</label>
              <input name="jobTitle" value={formData.jobTitle} onChange={handleChange} required />
            </div>

            <div className={styles.inputGroup}>
              <label>Location</label>
              <input name="location" value={formData.location} onChange={handleChange} placeholder="e.g., Hyderabad, Remote" />
            </div>
          </div>


          <div className={styles.inputGroup}>
            <label>Job Description</label>
            <textarea name="jobDescription" value={formData.jobDescription} onChange={handleChange} required />
          </div>

          <div className={styles.inputGroup}>
            <label>Responsibilities (comma-separated)</label>
            <textarea name="responsibilities" value={formData.responsibilities} onChange={handleChange} />
          </div>

          <div className={styles.inputGroup}>
            <label>Required Skills (comma-separated)</label>
            <input name="skills" value={formData.skills} onChange={handleChange} required />
          </div>

          <div className={styles.inputGrid}>
            <div className={styles.inputGroup}>
              <label>Experience Required</label>
              <input name="experienceRequired" value={formData.experienceRequired} onChange={handleChange} placeholder="e.g., 2-4 years" />
            </div>

            <div className={styles.inputGroup}>
              <label>Contract Type</label>
              <select name="contractType" value={formData.contractType} onChange={handleChange}>
                <option value="Full-Time">Full-Time</option>
                <option value="Part-Time">Part-Time</option>
                <option value="Contract">Contract</option>
              </select>
            </div>
          </div>

          <div className={styles.inputGrid}>
            <div className={styles.inputGroup}>
              <label>Duration</label>
              <input name="duration" value={formData.duration} onChange={handleChange} placeholder="e.g., 6 months" />
            </div>

            <div className={styles.inputGroup}>
              <label>Budget</label>
              <input name="budget" value={formData.budget} onChange={handleChange} placeholder="e.g., ₹75,000/month" />
            </div>
          </div>

          <div className={styles.inputGrid}>
            <div className={styles.inputGroup}>
              <label>Availability</label>
              <select name="availability" value={formData.availability} onChange={handleChange}>
                <option value="Immediate">Immediate</option>
                <option value="Within 2 weeks">Within 2 weeks</option>
                <option value="Within 1 month">Within 1 month</option>
              </select>
            </div>

            {/* <div className={styles.inputGroup}>
              <label>Images (comma-separated URLs)</label>
              <input name="images" value={formData.images} onChange={handleChange} />
            </div> */}
          </div>

          <div className={styles.inputGroup}>
            <label>Company Name</label>
            <input name="companyName" value={formData.companyName} onChange={handleChange} disabled style={{ cursor: "not-allowed" }} />
          </div>

          <button type="submit" disabled={submitting} className={styles.subbutton}>
            {submitting ? "Submitting..." : "Submit Post"}
          </button>
        </form>
      </div>

      {/* --- Right: Posts list (same layout as supply posts) --- */}
      <div className={`${styles.rightPosts} ${formVisible ? styles.slideUp : ""}`}>
        <h2>My Demand Posts</h2>

        {/* delete post*/}
        {deleteSuccess && <p className={styles.success}>{deleteSuccess}</p>}


        {loadingPosts ? (
          <p>Loading posts...</p>
        ) : postsError ? (
          <p className={styles.error}>{postsError}</p>
        ) : posts.length === 0 ? (
          <p>No demand posts yet.</p>
        ) : (
          <>
            <div className={styles.postsGrid}>
              {posts.slice(0, 2).map((post, idx) => (
                <div key={post._id} className={styles.postCard} style={{ animationDelay: `${0.2 + idx * 0.08}s` }}>
                  <p className={styles.companyName}>{post.companyId?.companyName || post.companyName || "CompanyName"}</p>


                  {/* Render images */}
{/* {(post.images || []).map((img, idx) => (
  <img
    key={idx}
    src={img}
    alt={`Post Image ${idx}`}
    style={{ width: 100, height: 100, objectFit: "cover" }}
  />
))} */}
                  <h3>{post.jobTitle}</h3>
                  <p className={styles.experience}>{post.experienceRequired} experience required</p>

                  <div className={styles.skills}>
                    {(post.skills || []).map((skill, i) => (
                      <span key={i} className={styles.skillTag}>{skill}</span>
                    ))}
                  </div>

                  <p className={styles.description}>{post.jobDescription}</p>

                  <div className={styles.responsibilities}>
                    <h4>Responsibilities:</h4>
                    <ul>
                      {(post.responsibilities || []).map((r, i) => <li key={i}>{r}</li>)}
                    </ul>
                  </div>

                  <div className={styles.details}>
                    <p><span>Contract:</span> {post.contractType}</p>
                    <p><span>Duration:</span> {post.duration}</p>
                    <p><span>Availability:</span> {post.availability}</p>
                    <p><span>Location:</span> {post.location}</p>
                  </div>

                  <div className={styles.cardFooter}>
                    <p><span>Budget:</span> {post.budget}</p>
                    <div className={styles.actions}>
                      <button className={`${styles.actionButton} ${styles.edit}`} onClick={() => handleEditClick(post)}>
                        <FaEdit />
                      </button>
                      <button className={`${styles.actionButton} ${styles.deleteButton}`} onClick={() => handleDelete(post._id)}>
                        <FaTrash />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {posts.length > 2 && (
              <p style={{ marginTop: 12 }}>
                {/* adjust route as you need */}
                <Link to="/dashboard/all-demand-posts" className={styles.viewAll}>Click here to view all posts</Link>
              </p>
            )}
          </>
        )}
      </div>

      


      {/* --- Edit Modal --- */}
      {editingPost && (
        <div className={styles.modalOverlay} onClick={closeModal}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <h3>Edit Demand Post</h3>
            {error && <p className={styles.error}>{error}</p>}
            {editingPost && editSuccess[editingPost._id] && (
              <p className={styles.success}>{editSuccess[editingPost._id]}</p>
            )}

            <input name="jobTitle" value={editingForm.jobTitle || ""} onChange={handleEditChange} placeholder="Job Title" className={styles.inputField} />
            <textarea name="jobDescription" value={editingForm.jobDescription || ""} onChange={handleEditChange} placeholder="Job Description" className={styles.inputField} />
            <input name="skills" value={editingForm.skills || ""} onChange={handleEditChange} placeholder="Skills (comma-separated)" className={styles.inputField} />
            <input name="responsibilities" value={editingForm.responsibilities || ""} onChange={handleEditChange} placeholder="Responsibilities (comma-separated)" className={styles.inputField} />
            <input name="experienceRequired" value={editingForm.experienceRequired || ""} onChange={handleEditChange} placeholder="Experience Required" className={styles.inputField} />
            <input name="contractType" value={editingForm.contractType || ""} onChange={handleEditChange} placeholder="Contract Type" className={styles.inputField} />
            <input name="budget" value={editingForm.budget || ""} onChange={handleEditChange} placeholder="Budget" className={styles.inputField} />
            <input name="duration" value={editingForm.duration || ""} onChange={handleEditChange} placeholder="Duration" className={styles.inputField} />
            <input name="availability" value={editingForm.availability || ""} onChange={handleEditChange} placeholder="Availability" className={styles.inputField} />
            <input name="images" value={editingForm.images || ""} onChange={handleEditChange} placeholder="Images URLs (comma-separated)" className={styles.inputField} />
            <input name="companyName" value={editingForm.companyName || formData.companyName} disabled style={{ cursor: "not-allowed" }} className={styles.inputField} />

            <div className={styles.modalActions}>
              <button className={styles.saveButton} onClick={handleUpdate} disabled={submitting}>{submitting ? "Updating..." : "Save"}</button>
              <button className={styles.cancelButton} onClick={closeModal}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* optional outlet if you want nested routes */}
      <Outlet />

    </div>
  );
};
export default MergedDemandPosts;