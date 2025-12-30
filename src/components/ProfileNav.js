import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function ProfileNav({ open, onClose }) {
  const navRef = useRef();
  const navigate = useNavigate();
  const [user, setUser] = useState({ name: 'Utilisateur', username: '', role: '' });

  useEffect(() => {
    // Simulate a stored user if needed
    const stored = localStorage.getItem('user');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setUser({
          name: parsed.name || parsed.username || 'Utilisateur',
          username: parsed.username || '',
          role: parsed.role || '',
        });
      } catch {
        setUser({ name: 'Utilisateur', email: '' });
      }
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    const focusable = navRef.current.querySelectorAll('button, [tabindex]:not([tabindex="-1"])');
    if (focusable.length) focusable[0].focus();
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab' && focusable.length > 1) {
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    onClose();
    navigate('/login');
  };

  const handleViewProfile = () => {
    onClose();
    navigate('/profile');
  };

  return (
    <>
      {open && <div style={styles.backdrop} onClick={onClose} aria-label="Fermer le menu profil" tabIndex={-1} />}
      <nav
        ref={navRef}
        style={{
          ...styles.nav,
          transform: open ? 'translateX(0)' : 'translateX(100%)',
          boxShadow: open ? '0 0 24px rgba(0,0,0,0.18)' : 'none',
        }}
        aria-label="Navigation profil utilisateur"
        tabIndex={-1}
      >
        <div style={styles.content}>
          <div style={styles.header}>
            <span style={styles.userIcon} role="img" aria-label="Utilisateur">👤</span>
            <div>
              <div style={styles.name}>{user.name}</div>
              {user.role && <div style={styles.email}>{user.role}</div>}
            </div>
          </div>
          <div style={styles.links}>
            <button style={styles.linkBtn} onClick={handleViewProfile}>
              Voir le profil
            </button>
          </div>
        </div>
        <button style={styles.logout} onClick={handleLogout}>
          Quitter
        </button>
      </nav>
    </>
  );
}

const styles = {
  nav: {
    position: 'fixed',
    top: 0,
    right: 0,
    width: 320,
    height: '100vh',
    background: '#fff',
    zIndex: 2002,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    padding: '32px 24px 16px 24px',
    transition: 'transform 0.25s cubic-bezier(.4,0,.2,1)',
    boxShadow: '0 0 24px rgba(0,0,0,0.18)',
    transform: 'translateX(100%)',
  },
  content: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    overflowY: 'auto',
  },
  backdrop: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    background: 'rgba(0,0,0,0.18)',
    zIndex: 2001,
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: 18,
    marginBottom: 32,
  },
  userIcon: {
    fontSize: 48,
    background: '#e9ecef',
    borderRadius: '50%',
    padding: 12,
    color: '#0d6efd',
  },
  name: {
    fontWeight: 700,
    fontSize: 20,
    marginBottom: 4,
  },
  email: {
    fontSize: 15,
    color: '#666',
  },
  links: {
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
  },
  linkBtn: {
    background: '#f1f1f1',
    color: '#222',
    border: 'none',
    padding: '12px 0',
    borderRadius: 6,
    fontWeight: 500,
    fontSize: 16,
    cursor: 'pointer',
    marginBottom: 8,
    outline: 'none',
    transition: 'background 0.2s',
    width: '100%',
  },
  logout: {
    background: '#dc3545',
    color: '#fff',
    border: 'none',
    padding: '12px 0',
    borderRadius: 6,
    fontWeight: 700,
    fontSize: 16,
    cursor: 'pointer',
    marginTop: 16,
    marginBottom: 40,
    outline: 'none',
    transition: 'background 0.2s',
  },
};

export default ProfileNav;
