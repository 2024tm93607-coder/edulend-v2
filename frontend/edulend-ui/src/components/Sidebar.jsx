import React, { useState } from 'react';
import { NavLink } from 'react-router-dom'; // <-- MUST IMPORT NavLink

const Sidebar = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // This function is for the burger menu on mobile
  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <>
      {/* Burger menu button (visible on mobile) */}
      <button className="sidebar-toggle-btn" onClick={toggleSidebar}>
        <i className="bi bi-list"></i>
      </button>

      {/* The Sidebar */}
      <nav className={`sidebar ${isSidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h3 className="sidebar-title">EduLend</h3>
          <button className="sidebar-close-btn" onClick={toggleSidebar}>
            <i className="bi bi-x-lg"></i>
          </button>
        </div>

        <ul className="nav flex-column">
          <li className="nav-item-header">Equipment</li>
          <li className="nav-item">
            <NavLink className="nav-link" to="/equipments" onClick={toggleSidebar}>
              <i className="bi bi-grid-fill me-2"></i>
              Dashboard
            </NavLink>
          </li>
          
          {/* THIS IS THE LINK THAT MUST BE A NavLink */}
          <li className="nav-item">
            <NavLink className="nav-link" to="/equipment/new" onClick={toggleSidebar}>
              <i className="bi bi-plus-square-fill me-2"></i>
              Add Equipment
            </NavLink>
          </li>

          <li className="nav-item-header">Bookings</li>
          {/* Based on Student role [cite: FSAD_Assignment _2025.docx] */}
          <li className="nav-item">
            <NavLink className="nav-link" to="/my-requests" onClick={toggleSidebar}>
              <i className="bi bi-bag-check-fill me-2"></i>
              My Requests
            </NavLink>
          </li>
          {/* Based on Admin/Staff role [cite: FSAD_Assignment _2025.docx] */}
          <li className="nav-item">
            <NavLink className="nav-link" to="/admin/approve" onClick={toggleSidebar}>
              <i className="bi bi-clipboard-check-fill me-2"></i>
              Approve Requests
            </NavLink>{/* <-- THIS WAS THE TYPO, NOW FIXED */}
          </li>

          <li className="nav-item-header mt-auto">Account</li>
          <li className="nav-item">
            <NavLink className="nav-link" to="/login" onClick={toggleSidebar}>
              <i className="bi bi-box-arrow-right me-2"></i>
              Logout
            </NavLink>
          </li>
        </ul>
      </nav>
    </>
  );
};

export default Sidebar;

