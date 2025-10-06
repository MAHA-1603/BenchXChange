import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import styles from './LoginPage.module.scss'; // We'll create this new SCSS file

const LoginPage = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // const response = await fetch('http://localhost:5000/api/login', {
      const response = await fetch(' https://benchbackend-194z.onrender.com/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Login failed.');
      }
      localStorage.setItem('userId', data.user.id); // Store user ID for later use
      localStorage.setItem('company details', JSON.stringify(data.company)); // Store company details for later use
      localStorage.setItem('user', JSON.stringify(data.user)); // Saves the user object
      // localStorage.setItem('company', JSON.stringify(data.company));
      localStorage.setItem('token', data.token);
      navigate('/dashboard'); // Redirect to the dashboard after successful login
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

    return (
    // The main container now controls the background image
    <div className={styles.loginPage}>
      <div className={styles.formContainer}>
        <div className={styles.logo}>Bench<span>Xchange</span></div>
        <h2>Welcome Back</h2>
        <p className={styles.subtitle}>Please sign in to access your company dashboard.</p>
        
        {error && <p className={styles.error}>{error}</p>}

        <form onSubmit={handleSubmit}>
          <div className={styles.inputGroup}>
            <label htmlFor="email">Work Email</label>
            <input id="email" type="email" name="email" onChange={handleChange} required />
          </div>
          <div className={styles.inputGroup}>
            <label htmlFor="password">Password</label>
            <input id="password" type="password" name="password" onChange={handleChange} required />
          </div>
          <button type="submit" disabled={loading}>
            {loading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>
        <p className={styles.signupPrompt}>
          Don't have an account? <Link to="/register">Register your company</Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;