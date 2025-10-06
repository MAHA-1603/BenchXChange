import { useState, useEffect } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import styles from "./MyPosts.module.scss"; // reuse same SCSS
// import styles from "./MergedSupplyPosts.module.scss"
import { useNavigate } from "react-router-dom";

const AllSupplyPosts = () => {
  const [posts, setPosts] = useState([]);
  const [loadingPosts, setLoadingPosts] = useState(true);
  const [postsError, setPostsError] = useState("");
  const [editingPost, setEditingPost] = useState(null);
  const [editingForm, setEditingForm] = useState({});
  const [isModalClosing, setIsModalClosing] = useState(false);
  const [postsVisible, setPostsVisible] = useState(false);

  const navigate = useNavigate();

  // --- Fetch all posts ---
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
      setTimeout(() => setPostsVisible(true), 100); // trigger animation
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
      const response = await fetch(`h https://benchbackend-194z.onrender.com/bench/bench/${id}`, {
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
      <div className={`${styles.rightPosts} ${postsVisible ? styles.slideUp : ""}`} style={{ flex: 1 }}>
        <h2>All Supply Posts</h2>
        <button
          style={{ marginBottom: "1rem", cursor: "pointer" }}
          onClick={() => navigate("/dashboard/supply")}
        >
          ← Back
        </button>
        {loadingPosts ? (
          <p>Loading posts...</p>
        ) : postsError ? (
          <p className={styles.error}>{postsError}</p>
        ) : posts.length === 0 ? (
          <p>No supply posts yet.</p>
        ) : (
          <div className={styles.postsGrid}>
            {posts.map((post, idx) => (
              <div
                key={post._id}
                className={styles.postCard}
                style={{ animationDelay: `${0.2 + idx * 0.05}s` }}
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

export default AllSupplyPosts;
