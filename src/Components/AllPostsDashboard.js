import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaEdit, FaTrash } from "react-icons/fa";
import styles from "./MyPosts.module.scss"; // reuse your SCSS

const AllPostsDashboard = () => {
  const [supplyPosts, setSupplyPosts] = useState([]);
  const [demandPosts, setDemandPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingPost, setEditingPost] = useState(null);
  const [editingForm, setEditingForm] = useState({});
  const [isModalClosing, setIsModalClosing] = useState(false);

  // --- Fetch all supply posts ---
  const fetchSupplyPosts = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(" https://benchbackend-194z.onrender.com/bench/bench", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) throw new Error("Failed to fetch supply posts.");
      const data = await response.json();
      setSupplyPosts(Array.isArray(data) ? data : data.data || []);
    } catch (err) {
      setError(err.message);
    }
  };

  // --- Fetch all demand posts ---
  const fetchDemandPosts = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(" https://benchbackend-194z.onrender.com/seeker/getall", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) throw new Error("Failed to fetch demand posts.");
      const data = await response.json();
      setDemandPosts(data);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      await Promise.all([fetchSupplyPosts(), fetchDemandPosts()]);
      setLoading(false);
    };
    fetchAll();
  }, []);

  // --- Handle Edit & Delete ---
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

  const handleUpdate = async (id, type) => {
    try {
      const token = localStorage.getItem("token");
      const url =
        type === "supply"
          ? ` https://benchbackend-194z.onrender.com/bench/bench/${id}`
          : ` https://benchbackend-194z.onrender.com/seeker/update/${id}`;
      const response = await fetch(url, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(editingForm),
      });
      if (!response.ok) throw new Error("Failed to update post.");
      await response.json();
      await Promise.all([fetchSupplyPosts(), fetchDemandPosts()]);
      closeModal();
      alert("Post updated successfully!");
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = async (id, type) => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;
    try {
      const token = localStorage.getItem("token");
      const url =
        type === "supply"
          ? ` https://benchbackend-194z.onrender.com/bench/bench/${id}`
          : ` https://benchbackend-194z.onrender.com/seeker/delete/${id}`;
      const response = await fetch(url, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) throw new Error("Failed to delete post.");
      await Promise.all([fetchSupplyPosts(), fetchDemandPosts()]);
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

  if (loading) return <p>Loading posts...</p>;
  if (error) return <p className={styles.error}>{error}</p>;

  return (
    <div className={styles.pageWrapper}>
      {/* --- Supply Posts --- */}
      <h2>All Supply Posts</h2>
      {/* Back button to MergedSupplyPosts */}
      <Link to="/dashboard/supply" className={styles.backButton}>
        ⬅ Back to Supply
      </Link>

      <div className={styles.postsGrid}>
        {supplyPosts.map((post, idx) => (
          <div
            key={post._id}
            className={styles.postCard}
            style={{ animationDelay: `${0.2 + idx * 0.05}s` }}
          >
            <h3>{post.title}</h3>
            <p>{post.experience} experience</p>
            <div className={styles.skills}>
              {post.skills?.map((skill, idx) => (
                <span key={idx} className={styles.skillTag}>
                  {skill}
                </span>
              ))}
            </div>
            <p>{post.description}</p>
            <p>
              {post.availability} | {post.location}
            </p>
            <p>
              <span>Notice:</span> {post.noticePeriod}
            </p>
            <p>
              <span>Duration:</span> {post.durationPreferred}
            </p>
            <p>
              <span>Budget:</span> {post.budget}
            </p>
            <div className={styles.actions}>
              <button
                onClick={() => handleEditClick(post)}
                className={`${styles.actionButton} ${styles.edit}`}
              >
                <FaEdit />
              </button>
              <button
                onClick={() => handleDelete(post._id, "supply")}
                className={`${styles.actionButton} ${styles.deleteButton}`}
              >
                <FaTrash />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* --- Demand Posts --- */}
      <h2>All Demand Posts</h2>
      {/* Back button to MergedDemandPosts */}
      <Link to="/dashboard/demand" className={styles.backButton}>
        ⬅ Back to Demand
      </Link>

      <div className={styles.postsGrid}>
        {demandPosts.map((post, idx) => (
          <div
            key={post._id}
            className={styles.postCard}
            style={{ animationDelay: `${0.2 + idx * 0.05}s` }}
          >
            <h3>{post.jobTitle}</h3>
            <p>
              <span>Experience:</span> {post.experienceRequired}
            </p>
            <p>
              <span>Location:</span> {post.location}
            </p>
            <div className={styles.skills}>
              {post.skills?.map((skill, idx) => (
                <span key={idx} className={styles.skillTag}>
                  {skill}
                </span>
              ))}
            </div>
            <p>{post.jobDescription}</p>
            <p>
              <span>Contract:</span> {post.contractType}
            </p>
            <p>
              <span>Budget:</span> {post.budget}
            </p>
            <p>
              <span>Availability:</span> {post.availability}
            </p>
            <p>
              <span>Duration:</span> {post.duration}
            </p>
            <div className={styles.actions}>
              <button
                onClick={() => handleEditClick(post)}
                className={`${styles.actionButton} ${styles.edit}`}
              >
                <FaEdit />
              </button>
              <button
                onClick={() => handleDelete(post._id, "demand")}
                className={`${styles.actionButton} ${styles.deleteButton}`}
              >
                <FaTrash />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* --- Modal for Editing --- */}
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
            {editingForm.title !== undefined ? (
              <>
                <input
                  name="title"
                  value={editingForm.title || ""}
                  onChange={handleEditChange}
                  placeholder="Title"
                  className={styles.inputField}
                />
                <input
                  name="skills"
                  value={editingForm.skills?.join(", ") || ""}
                  onChange={handleEditChange}
                  placeholder="Skills"
                  className={styles.inputField}
                />
                <input
                  name="experience"
                  value={editingForm.experience || ""}
                  onChange={handleEditChange}
                  placeholder="Experience"
                  className={styles.inputField}
                />
                <textarea
                  name="description"
                  value={editingForm.description || ""}
                  onChange={handleEditChange}
                  placeholder="Description"
                  className={styles.inputField}
                />
                <input
                  name="availability"
                  value={editingForm.availability || ""}
                  onChange={handleEditChange}
                  placeholder="Availability"
                  className={styles.inputField}
                />
                <input
                  name="location"
                  value={editingForm.location || ""}
                  onChange={handleEditChange}
                  placeholder="Location"
                  className={styles.inputField}
                />
                <input
                  name="noticePeriod"
                  value={editingForm.noticePeriod || ""}
                  onChange={handleEditChange}
                  placeholder="Notice Period"
                  className={styles.inputField}
                />
                <input
                  name="durationPreferred"
                  value={editingForm.durationPreferred || ""}
                  onChange={handleEditChange}
                  placeholder="Duration"
                  className={styles.inputField}
                />
                <input
                  name="budget"
                  value={editingForm.budget || ""}
                  onChange={handleEditChange}
                  placeholder="Budget"
                  className={styles.inputField}
                />
                <div className={styles.modalActions}>
                  <button
                    className={styles.saveButton}
                    onClick={() => handleUpdate(editingPost._id, "supply")}
                  >
                    Save
                  </button>
                  <button className={styles.cancelButton} onClick={closeModal}>
                    Cancel
                  </button>
                </div>
              </>
            ) : (
              <>
                <input
                  name="jobTitle"
                  value={editingForm.jobTitle || ""}
                  onChange={handleEditChange}
                  placeholder="Job Title"
                  className={styles.inputField}
                />
                <input
                  name="skills"
                  value={editingForm.skills?.join(", ") || ""}
                  onChange={handleEditChange}
                  placeholder="Skills"
                  className={styles.inputField}
                />
                <input
                  name="experienceRequired"
                  value={editingForm.experienceRequired || ""}
                  onChange={handleEditChange}
                  placeholder="Experience"
                  className={styles.inputField}
                />
                <textarea
                  name="jobDescription"
                  value={editingForm.jobDescription || ""}
                  onChange={handleEditChange}
                  placeholder="Job Description"
                  className={styles.inputField}
                />
                <input
                  name="contractType"
                  value={editingForm.contractType || ""}
                  onChange={handleEditChange}
                  placeholder="Contract Type"
                  className={styles.inputField}
                />
                <input
                  name="budget"
                  value={editingForm.budget || ""}
                  onChange={handleEditChange}
                  placeholder="Budget"
                  className={styles.inputField}
                />
                <input
                  name="availability"
                  value={editingForm.availability || ""}
                  onChange={handleEditChange}
                  placeholder="Availability"
                  className={styles.inputField}
                />
                <input
                  name="duration"
                  value={editingForm.duration || ""}
                  onChange={handleEditChange}
                  placeholder="Duration"
                  className={styles.inputField}
                />
                <div className={styles.modalActions}>
                  <button
                    className={styles.saveButton}
                    onClick={() => handleUpdate(editingPost._id, "demand")}
                  >
                    Save
                  </button>
                  <button className={styles.cancelButton} onClick={closeModal}>
                    Cancel
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AllPostsDashboard;