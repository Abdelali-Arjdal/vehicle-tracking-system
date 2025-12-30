import React from 'react';

function Header({ sidebarCollapsed, onMenuClick, mobile, onProfileClick }) {

  return (
    <header style={styles.header}>
      <div style={styles.leftSection}>
        {mobile && (
          <button style={styles.menuBtn} onClick={onMenuClick} aria-label="Ouvrir le menu">
            <span style={styles.hamburger}>&#9776;</span>
          </button>
        )}
        {sidebarCollapsed && !mobile && (
          <span style={styles.title}>Neo Motors – Suivi Production</span>
        )}
      </div>
      <div style={styles.rightSection}>
        <button
          style={styles.profileBtn}
          onClick={onProfileClick}
          aria-label="Ouvrir le profil utilisateur"
        >
          <span style={styles.userIcon} role="img" aria-label="Utilisateur">👤</span>
        </button>
      </div>
    </header>
  );
}

const styles = {
  header: {
    background: '#0d6efd',
    color: '#fff',
    padding: '10px 24px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    minHeight: 56,
    boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
    position: 'sticky',
    top: 0,
    zIndex: 99,
    transition: 'background 0.2s',
  },
  leftSection: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
  },
  rightSection: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
  },
  menuBtn: {
    background: 'none',
    border: 'none',
    color: '#fff',
    fontSize: 28,
    marginRight: 16,
    cursor: 'pointer',
    outline: 'none',
    display: 'flex',
    alignItems: 'center',
  },
  hamburger: {
    fontSize: 28,
    lineHeight: 1,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  profileBtn: {
    background: 'none',
    border: 'none',
    color: '#fff',
    fontSize: 26,
    cursor: 'pointer',
    outline: 'none',
    display: 'flex',
    alignItems: 'center',
    padding: 4,
    borderRadius: '50%',
    transition: 'background 0.2s',
  },
  userIcon: {
    fontSize: 28,
    lineHeight: 1,
  },
};

export default Header;
