// src/components/PostCard.js
import { FaEdit, FaTrash } from "react-icons/fa";
import styles from "./MyPosts.module.scss";

const Posts = ({ post, idx, onEdit, onDelete, type }) => {
  return (
    <div
      key={post._id}
      className={styles.postCard}
      style={{ animationDelay: `${0.2 + idx * 0.05}s` }}
    >
      <h3>{type === "seeker" ? post.jobTitle : post.resourceName}</h3>
      {type === "provider" && (
        <>
          <p><span>Role:</span> {post.role}</p>
          <p><span>Experience:</span> {post.experience}</p>
          <p><span>Location:</span> {post.location}</p>
          <div className={styles.skills}>
            {post.skills?.map((skill, idx) => (
              <span key={idx} className={styles.skillTag}>{skill}</span>
            ))}
          </div>
          <p>{post.description}</p>
          <p><span>Availability:</span> {post.availability}</p>
          <p><span>Budget:</span> {post.budget}</p>
          <p><span>Notice Period:</span> {post.noticePeriod}</p>
        </>
      )}

      {type === "seeker" && (
        <>
          <p><span>Experience:</span> {post.experienceRequired}</p>
          <p><span>Location:</span> {post.location}</p>
          <div className={styles.skills}>
            {post.skills?.map((skill, idx) => (
              <span key={idx} className={styles.skillTag}>{skill}</span>
            ))}
          </div>
          <p>{post.jobDescription}</p>
          <p><span>Contract:</span> {post.contractType}</p>
          <p><span>Budget:</span> {post.budget}</p>
          <p><span>Availability:</span> {post.availability}</p>
          <p><span>Duration:</span> {post.duration}</p>
        </>
      )}

      <div className={styles.actions}>
        <button
          onClick={() => onEdit?.(post)}
          className={`${styles.actionButton} ${styles.edit}`}
        >
          <FaEdit />
        </button>
        <button
          onClick={() => onDelete?.(post._id)}
          className={`${styles.actionButton} ${styles.deleteButton}`}
        >
          <FaTrash />
        </button>
      </div>
    </div>
  );
};

export default Posts;
