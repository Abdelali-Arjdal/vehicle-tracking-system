import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGlobalToast } from '../components/GlobalToastContext';

function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const showToast = useGlobalToast().showToast;

  // Redirect if already logged in
  useEffect(() => {
    const user = localStorage.getItem('user');
    if (user) {
      navigate('/dashboard', { replace: true });
    }
  }, [navigate]);

  const handleLogin = (e) => {
    e.preventDefault();
    
    // Check credentials (admin/admin)
    if (username === 'admin' && password === 'admin') {
      // Store user data in localStorage
      const userData = {
        username: 'admin',
        password: 'admin',
        role: 'Administrateur',
        name: 'Administrateur',
      };
      localStorage.setItem('user', JSON.stringify(userData));
      showToast('Connexion réussie', 'success');
      navigate('/dashboard');
    } else {
      showToast('Nom d\'utilisateur ou mot de passe incorrect', 'error');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <h1 style={styles.title}>Neo Motors</h1>
          <p style={styles.subtitle}>Suivi de Production</p>
        </div>
        <form onSubmit={handleLogin} style={styles.form}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Nom d'utilisateur</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Entrez votre nom d'utilisateur"
              style={styles.input}
              required
              autoFocus
            />
          </div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Mot de passe</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Entrez votre mot de passe"
              style={styles.input}
              required
            />
          </div>
          <button type="submit" style={styles.button}>
            Se connecter
          </button>
        </form>
        <div style={styles.footer}>
          <p style={styles.hint}>Utilisez: admin / admin</p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: 20,
  },
  card: {
    background: '#fff',
    borderRadius: 12,
    padding: '40px 48px',
    width: '100%',
    maxWidth: 420,
    boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
  },
  header: {
    textAlign: 'center',
    marginBottom: 32,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#0d6efd',
    margin: '0 0 8px 0',
  },
  subtitle: {
    fontSize: 16,
    color: '#6b7280',
    margin: 0,
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: 20,
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: 600,
    color: '#374151',
  },
  input: {
    padding: '12px 16px',
    fontSize: 16,
    borderRadius: 8,
    border: '1px solid #d1d5db',
    outline: 'none',
    transition: 'border-color 0.2s',
  },
  button: {
    padding: '14px',
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    background: '#0d6efd',
    border: 'none',
    borderRadius: 8,
    cursor: 'pointer',
    marginTop: 8,
    transition: 'background-color 0.2s',
  },
  footer: {
    marginTop: 24,
    textAlign: 'center',
  },
  hint: {
    fontSize: 12,
    color: '#9ca3af',
    margin: 0,
    fontStyle: 'italic',
  },
};

export default LoginPage;

