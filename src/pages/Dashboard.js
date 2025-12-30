import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FilterBar from '../components/FilterBar';
import VehicleTable from '../components/VehicleTable';
import { getVehicles } from '../services/localVehicleService';

function Dashboard() {
  const navigate = useNavigate();
  const [vehicles, setVehicles] = useState([]);
  const [completed, setCompleted] = useState(0);
  const [filter, setFilter] = useState({ search: '', step: '' });

  const fetchData = async () => {
    try {
      const all = await getVehicles();

      // Ensure the result is always an array
      if (Array.isArray(all)) {
        setVehicles(all);
        const finished = all.filter(
          v => v.currentStep === 'Terminé' && v.ready
        );
        setCompleted(finished.length);
      } else {
        console.error('Unexpected data format for vehicles:', all);
        setVehicles([]);
        setCompleted(0);
      }
    } catch (error) {
      console.error('Error fetching vehicles:', error);
      setVehicles([]);
      setCompleted(0);
    }
  };

  useEffect(() => {
    fetchData();
    // Refresh when window gains focus (user navigates back to dashboard)
    const handleFocus = () => fetchData();
    window.addEventListener('focus', handleFocus);
    return () => window.removeEventListener('focus', handleFocus);
  }, []);

  const filteredVehicles = vehicles
    .filter((v) => !(v.currentStep === 'Terminé' && v.ready))
    .filter((v) => {
      const searchMatch =
        v.model?.toLowerCase().includes(filter.search.toLowerCase()) ||
        (v.serial || '').toLowerCase().includes(filter.search.toLowerCase());
      const stepMatch = filter.step ? v.currentStep === filter.step : true;
      return searchMatch && stepMatch;
    });

  const total = vehicles.length;
  const inProgress = total - completed;

  return (
    <div style={styles.container}>
      <h2>Tableau de Bord</h2>
      <div style={styles.cardsRow}>
        <div style={{ ...styles.card, background: '#0d6efd', color: '#fff' }}>
          <div style={styles.cardLabel}>Total véhicules</div>
          <div style={styles.cardValue}>{total}</div>
        </div>
        <div style={{ ...styles.card, background: '#ffc107', color: '#222' }}>
          <div style={styles.cardLabel}>En production</div>
          <div style={styles.cardValue}>{inProgress}</div>
        </div>
        <div style={{ ...styles.card, background: '#198754', color: '#fff' }}>
          <div style={styles.cardLabel}>Terminés</div>
          <div style={styles.cardValue}>{completed}</div>
        </div>
      </div>
      <div style={styles.topBar}>
        <button onClick={() => navigate('/form')} style={styles.button}>
          + Ajouter un véhicule
        </button>
      </div>
      <FilterBar filter={filter} setFilter={setFilter} />
      <VehicleTable vehicles={filteredVehicles} setVehicles={setVehicles} />
    </div>
  );
}

const styles = {
  container: {
    padding: 20,
    fontFamily: 'Arial',
  },
  cardsRow: {
    display: 'flex',
    gap: 24,
    margin: '24px 0',
    flexWrap: 'wrap',
  },
  card: {
    flex: '1 1 180px',
    minWidth: 180,
    borderRadius: 10,
    padding: '24px 32px',
    boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardLabel: {
    fontSize: 16,
    opacity: 0.85,
    marginBottom: 8,
    fontWeight: 500,
  },
  cardValue: {
    fontSize: 32,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  topBar: {
    marginBottom: 20,
  },
  button: {
    padding: '10px 16px',
    backgroundColor: '#0d6efd',
    color: '#fff',
    border: 'none',
    borderRadius: 4,
    cursor: 'pointer',
  },
};

export default Dashboard;