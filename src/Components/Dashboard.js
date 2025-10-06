import {  NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useLocation } from "react-router-dom";

import { useState } from 'react';
import styles from './Dashboard.module.scss';
import { FaBars, FaComments, FaHandshake, FaPlusCircle, FaSearch, FaSignOutAlt, FaTachometerAlt, FaTimes, FaUserCircle } from 'react-icons/fa';

const Dashboard = () => {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const handleLogout = () => {
    // Clear the token from storage
    localStorage.removeItem('token');
    // Redirect to the login page
    navigate('/login');
  };

    const location = useLocation();

    const getPageTitle = () => {
      if (location.pathname.includes("search")) return "Search & Discover";
      if (location.pathname.includes("supply")) return "Create Supply Post";
      if (location.pathname.includes("demand")) return "Create Demand Post";
      if (location.pathname.includes("profile")) return "My Profile";
      return "Welcome to Your Dashboard";
    };

  return (
    <div className={styles.dashboardContainer}>
      <aside className={`${styles.sidebar} ${!isSidebarOpen ? styles.sidebarClosed : ''}`}>
        <div className={styles.logo}>Bench<span>Xchange</span></div>
        <nav className={styles.nav}>
          <NavLink to="all-posts-view" className={({isActive}) => isActive ? styles.navLinkActive : styles.navLink} data-tooltip="Dashboard"><FaTachometerAlt className={styles.icon} /><span>Dashboard</span></NavLink>
          <NavLink to="supply" className={({isActive}) => isActive ? styles.navLinkActive : styles.navLink} data-tooltip="Create Supply Post"><FaPlusCircle className={styles.icon} /><span>Create Supply Post</span></NavLink>
          {/* <NavLink to="all-demand-posts" className={({isActive}) => isActive ? styles.navLinkActive : styles.navLink} data-tooltip="Dashboard"><FaTachometerAlt className={styles.icon} /><span>Dashboard</span></NavLink> */}
          <NavLink to="demand" className={({isActive}) => isActive ? styles.navLinkActive : styles.navLink} data-tooltip="Create Demand Post"><FaHandshake className={styles.icon} /><span>Create Demand Post</span></NavLink>
          <NavLink to="search" className={({isActive}) => isActive ? styles.navLinkActive : styles.navLink} data-tooltip="Search & Discover"><FaSearch className={styles.icon} /><span>Search & Discover</span></NavLink>
          {/* <NavLink to="messages" className={({isActive}) => isActive ? styles.navLinkActive : styles.navLink} data-tooltip="Messages"><FaComments className={styles.icon} /><span>Messages</span></NavLink> */}
          {/* <NavLink to="profile" className={({isActive}) => isActive ? styles.navLinkActive : styles.navLink} data-tooltip="My Profile"><FaUserCircle className={styles.icon} /><span>My Profile</span></NavLink> */}
        </nav>

        <div className={styles.profileSection}>
          <NavLink to="profile" className={styles.profile} data-tooltip="My Profile">
            <FaUserCircle className={styles.icon} />
            <span>My Profile</span>
          </NavLink>
        </div>
        <button onClick={handleLogout} className={styles.logoutButton} data-tooltip="Logout">
          <FaSignOutAlt className={styles.icon} />
          <span>Logout</span>
        </button>
      </aside>

      <main className={styles.mainContent}>
        <button className={styles.toggleButton} onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
          {isSidebarOpen ? <FaTimes/> : <FaBars />}
        </button>
        {/* <header className={styles.header}>
          <h1>Welcome to Your Dashboard</h1>
          <p>Here you can manage your supply and demand posts.</p>
        </header> */}

            <header className={styles.header}>
      <h1>{getPageTitle()}</h1>
      <p>Here you can manage your posts and explore talent/projects.</p>
    </header>

        {/* The content for each section will be displayed here later */}
        <Outlet />
      </main>

    </div>
  );
};

export default Dashboard;