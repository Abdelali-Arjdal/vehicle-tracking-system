import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import ProfileNav from './ProfileNav';

function Layout({ children }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobile, setMobile] = useState(window.innerWidth <= 768);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileNavOpen, setProfileNavOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setMobile(window.innerWidth <= 768);
      if (window.innerWidth > 768) {
        setSidebarOpen(false);
        setCollapsed(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleToggleSidebar = () => {
    if (mobile) setSidebarOpen((prev) => !prev);
    else setCollapsed((prev) => !prev);
  };

  const handleBackdropClick = () => setSidebarOpen(false);

  return (
    <div style={styles.layout}>
      <Sidebar
        collapsed={mobile ? false : collapsed}
        onToggle={handleToggleSidebar}
        overlay={mobile}
        open={mobile ? sidebarOpen : true}
      />
      {mobile && sidebarOpen && (
        <div style={styles.backdrop} onClick={handleBackdropClick} />
      )}
      <ProfileNav open={profileNavOpen} onClose={() => setProfileNavOpen(false)} />
      <div
        style={{
          ...styles.main,
          marginLeft: !mobile && !collapsed ? 220 : !mobile && collapsed ? 60 : 0,
          filter: mobile && sidebarOpen ? 'blur(2px)' : 'none',
        }}
      >
        <Header
          sidebarCollapsed={collapsed}
          onMenuClick={mobile ? handleToggleSidebar : undefined}
          mobile={mobile}
          onProfileClick={() => setProfileNavOpen((prev) => !prev)}
        />
        <main style={styles.content}>{children}</main>
      </div>
    </div>
  );
}

const styles = {
  layout: {
    display: 'flex',
    minHeight: '100vh',
    background: '#f8fafc',
    position: 'relative',
  },
  main: {
    flex: 1,
    minHeight: '100vh',
    transition: 'margin-left 0.2s, filter 0.2s',
    display: 'flex',
    flexDirection: 'column',
  },
  content: {
    flex: 1,
    padding: '32px 32px 32px 32px',
    maxWidth: 1200,
    margin: '0 auto',
    width: '100%',
    boxSizing: 'border-box',
  },
  backdrop: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    background: 'rgba(0,0,0,0.25)',
    zIndex: 1500,
  },
};

export default Layout; 