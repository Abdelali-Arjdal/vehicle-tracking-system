import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGlobalToast } from '../components/GlobalToastContext';

function ProfilePage() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const showToast = useGlobalToast().showToast;

  useEffect(() => {
    const stored = localStorage.getItem('user');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setUser(parsed);
      } catch {
        showToast('Erreur lors du chargement du profil', 'error');
        navigate('/login');
      }
    } else {
      navigate('/login');
    }
  }, [navigate, showToast]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    showToast('Déconnexion réussie', 'success');
    navigate('/login');
  };

  if (!user) {
    return <div style={styles.loading}>Chargement...</div>;
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <h2 style={styles.title}>Profil Utilisateur</h2>
        </div>
        <div style={styles.content}>
          <div style={styles.userIcon}>
            <span style={styles.icon}>👤</span>
          </div>
          <div style={styles.infoSection}>
            <div style={styles.infoRow}>
              <div style={styles.label}>Nom d'utilisateur:</div>
              <div style={styles.value}>{user.username || '-'}</div>
            </div>
            <div style={styles.infoRow}>
              <div style={styles.label}>Mot de passe:</div>
              <div style={styles.value}>{user.password || '-'}</div>
            </div>
            <div style={styles.infoRow}>
              <div style={styles.label}>Rôle:</div>
              <div style={styles.value}>{user.role || '-'}</div>
            </div>
            {user.name && (
              <div style={styles.infoRow}>
                <div style={styles.label}>Nom:</div>
                <div style={styles.value}>{user.name}</div>
              </div>
            )}
          </div>
          <div style={styles.actions}>
            <button
              style={styles.backButton}
              onClick={() => navigate('/dashboard')}
            >
              Retour au tableau de bord
            </button>
            <button
              style={styles.logoutButton}
              onClick={handleLogout}
            >
              Se déconnecter
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: 20,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 'calc(100vh - 100px)',
  },
  loading: {
    padding: 40,
    textAlign: 'center',
    fontSize: 18,
    color: '#6b7280',
  },
  card: {
    background: '#fff',
    borderRadius: 12,
    padding: 40,
    width: '100%',
    maxWidth: 600,
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
  },
  header: {
    marginBottom: 32,
    borderBottom: '2px solid #e5e7eb',
    paddingBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1f2937',
    margin: 0,
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  userIcon: {
    width: 100,
    height: 100,
    borderRadius: '50%',
    background: '#e9ecef',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
  },
  icon: {
    fontSize: 48,
    color: '#0d6efd',
  },
  infoSection: {
    width: '100%',
    marginBottom: 32,
  },
  infoRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px 0',
    borderBottom: '1px solid #f3f4f6',
  },
  label: {
    fontSize: 16,
    fontWeight: 600,
    color: '#374151',
  },
  value: {
    fontSize: 16,
    color: '#6b7280',
    fontWeight: 500,
  },
  actions: {
    display: 'flex',
    gap: 12,
    width: '100%',
    marginTop: 24,
  },
  backButton: {
    flex: 1,
    padding: '12px 24px',
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0d6efd',
    background: '#fff',
    border: '2px solid #0d6efd',
    borderRadius: 8,
    cursor: 'pointer',
    transition: 'background-color 0.2s',
  },
  logoutButton: {
    flex: 1,
    padding: '12px 24px',
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    background: '#dc3545',
    border: 'none',
    borderRadius: 8,
    cursor: 'pointer',
    transition: 'background-color 0.2s',
  },
};

export default ProfilePage;

