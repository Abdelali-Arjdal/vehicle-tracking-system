import React from 'react';
import { Link } from 'react-router-dom';

function Sidebar({ collapsed, onToggle, overlay = false, open = true }) {
  if (overlay && !open) return null;
  return (
    <div
      style={{
        ...styles.sidebar,
        width: collapsed || overlay ? 60 : 220,
        left: overlay ? 0 : 0,
        position: overlay ? 'fixed' : 'fixed',
        zIndex: overlay ? 2001 : 100,
        boxShadow: overlay ? '2px 0 16px rgba(0,0,0,0.12)' : 'none',
        top: 0,
        height: '100vh',
        background: '#f1f1f1',
        transition: 'width 0.2s, left 0.2s',
        display: open ? 'flex' : 'none',
      }}
    >
      <div style={styles.topSection}>
        <button onClick={onToggle} style={styles.toggleBtn} aria-label="Toggle sidebar">
          <span style={styles.hamburger}>&#9776;</span>
        </button>
        {!collapsed && !overlay && <h2 style={styles.logo}>Neo Motors</h2>}
      </div>
      <nav style={{ ...styles.nav, alignItems: collapsed || overlay ? 'center' : 'flex-start' }}>
        <Link to="/dashboard" style={styles.link} title="Tableau de bord">
          <span role="img" aria-label="dashboard">📊</span> {!collapsed && !overlay && 'Tableau de bord'}
        </Link>
        <Link to="/form" style={styles.link} title="Ajouter un véhicule">
          <span role="img" aria-label="ajouter">➕</span> {!collapsed && !overlay && 'Ajouter un véhicule'}
        </Link>
        <Link to="/history" style={styles.link} title="Historique">
          <span role="img" aria-label="historique">📁</span> {!collapsed && !overlay && 'Historique'}
        </Link>
      </nav>
    </div>
  );
}

const styles = {
  sidebar: {
    backgroundColor: '#f1f1f1',
    height: '100vh',
    padding: 20,
    boxSizing: 'border-box',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    top: 0,
    left: 0,
    transition: 'width 0.2s, left 0.2s',
  },
  topSection: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    marginBottom: 30,
  },
  toggleBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    marginRight: 10,
    fontSize: 24,
    outline: 'none',
    color: '#0d6efd',
  },
  hamburger: {
    fontSize: 24,
    lineHeight: 1,
  },
  logo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0d6efd',
    margin: 0,
  },
  nav: {
    display: 'flex',
    flexDirection: 'column',
    gap: 15,
    width: '100%',
  },
  link: {
    textDecoration: 'none',
    color: '#333',
    fontSize: 16,
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '8px 0',
    width: '100%',
    transition: 'background 0.2s',
    borderRadius: 4,
  },
};

export default Sidebar;
