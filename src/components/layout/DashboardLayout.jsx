import React, { useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../redux/features/authSlice";
import '../../../public/css/sadmin/css/bootstrap-icons.min.css';
import '../../../public/css/sadmin/css/style.css';
import '../../../public/css/sadmin/css/material-symbols-outlined.css';

const DashboardLayout = ({ menuConfig }) => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, role } = useSelector((state) => state.auth);

  const handleLogout = (e) => {
    e.preventDefault();
    dispatch(logout());
    navigate("/login");
  };

  const toggleSidebar = (e) => {
    e.preventDefault();
    setSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className={`noJS dashboard-page ${isSidebarOpen ? 'sidebar-open' : ''}`}>
      <header className="navbar_custom">
        <div className="container-fluid">
          <div className="navbar navbar-expand-xl">
            <div className="inner_header_registration">
              <Link className="logo-align" to="/">
                <div className="brand-img">
                  <img src="images/sadmin-img/logo.svg" alt="Logo" />
                </div>
              </Link>
            </div>
            <div className="brand-name">
              <a href="#" onClick={toggleSidebar} className="menu-toggle menu_sidebar_box">
                <span className="material-symbols-outlined bx-menu">menu</span>
              </a>
            </div>
            <div className="right_section fordesktop">
              <div role="button" className="btn-sec">
                <a href="#" className="notifications_unread"><span className="material-symbols-outlined">notifications_unread</span></a>
                <a href="#" className="mail_unread"><span className="material-symbols-outlined">mail</span></a>
              </div>
              <div className="dropdown profile_dropdown">
                <div role="button" className="user_logIn-" data-bs-toggle="dropdown" aria-expanded="false">
                  <div className="profile">
                    <img src="images/sadmin-img/profile.png" alt="profile" />
                  </div>
                  <div className="name_user">
                    <h5 style={{ textTransform: 'capitalize' }}>{user?.username || 'User'}</h5>
                    <p style={{ textTransform: 'capitalize' }}>{role || 'Role'}</p>
                  </div>
                  <span className="material-symbols-outlined mt-3">keyboard_arrow_down</span>
                </div>
                <ul className="dropdown-menu">
                  <li><a className="dropdown-item" href="#"><span className="material-symbols-outlined">account_circle</span>Profile</a></li>
                  <li><a className="dropdown-item" href="#"><span className="material-symbols-outlined">settings_b_roll</span>Setting</a></li>
                  <li><a className="dropdown-item" href="#" onClick={handleLogout}><span className="material-symbols-outlined">chip_extraction</span>Logout</a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="cd__main">
        <div className='dashboard'>
          <div className={`sidebar sidebar_custom ${isSidebarOpen ? 'active' : ''}`} id="sidebar2">
            <div id="dco-sidebar">
              <div className="main-menu-sec">
                <ul className="nav-links main-menu">
                  {menuConfig.map((menu, index) => (
                    <li key={index}>
                      <div className="icon-link">
                        <NavLink to={menu.path} onClick={() => setSidebarOpen(false)}>
                          <span className="material-symbols-outlined">{menu.icon}</span>
                          <span className="link_name">{menu.title}</span>
                        </NavLink>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className='dashboard-app main-content home-section' style={{ width: '100%' }}>
            <div className='dashboard-content' style={{ padding: '20px' }}>
              <Outlet />
            </div>
          </div>
        </div>
      </main>

      <style>{`
        /* Mobile Specific Overrides */
        @media (max-width: 991px) {
          .sidebar.sidebar_custom {
            position: fixed;
            left: -250px;
            top: 70px;
            height: 100vh;
            z-index: 999;
            transition: 0.3s;
          }
          .sidebar.sidebar_custom.active {
            left: 0;
          }
          .dashboard-app.main-content {
            margin-left: 0 !important;
          }
        }
      `}</style>
    </div>
  );
};

export default DashboardLayout;
