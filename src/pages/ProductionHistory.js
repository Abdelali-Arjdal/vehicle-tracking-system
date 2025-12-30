import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getFinishedVehicles } from '../services/localVehicleService';

function ProductionHistory() {
  const [finishedVehicles, setFinishedVehicles] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchFinished() {
      const data = await getFinishedVehicles();
      if (Array.isArray(data)) {
        setFinishedVehicles(data);
      } else {
        setFinishedVehicles([]);
      }
    }
    fetchFinished();
  }, []);

  const goToDetails = (vehicle) => {
    if (vehicle && vehicle.id) {
      navigate(`/details/${vehicle.id}`);
    } else {
      console.error("Vehicle has no valid id:", vehicle);
    }
  };

  return (
    <div style={styles.container}>
      <h2>Historique des véhicules terminés</h2>
      {finishedVehicles.length === 0 ? (
        <p>Aucun véhicule terminé pour le moment.</p>
      ) : (
        <div style={styles.responsiveWrapper}>
          <table style={styles.table} aria-label="Historique des véhicules terminés">
            <thead>
              <tr>
                <th style={styles.th}>Modèle</th>
                <th style={styles.th}>Version</th>
                <th style={styles.th}>Couleur</th>
                <th style={styles.th}>Jante</th>
                <th style={styles.th}>Intérieur</th>
                <th style={styles.th}>Date d’entrée</th>
                <th style={styles.th}>Date de sortie</th>
                <th style={styles.th}>Statut final</th>
              </tr>
            </thead>
            <tbody>
              {finishedVehicles.map((v, idx) => (
                <tr
                  key={v.id || idx}
                  style={idx % 2 === 0 ? styles.rowEven : styles.rowOdd}
                  onClick={() => goToDetails(v)}
                  tabIndex={0}
                  onKeyDown={e => {
                    if (e.key === 'Enter' || e.key === ' ') goToDetails(v);
                  }}
                  className="history-row"
                >
                  <td style={styles.td}>{v.model}</td>
                  <td style={styles.td}>{v.version || '-'}</td>
                  <td style={styles.td}>{v.couleur || '-'}</td>
                  <td style={styles.td}>{v.jante || '-'}</td>
                  <td style={styles.td}>{v.interieur || '-'}</td>
                  <td style={styles.td}>{v.dateIn}</td>
                  <td style={styles.td}>{v.dateOut || '-'}</td>
                  <td style={styles.td}>Terminé</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: { padding: 20, fontFamily: 'Arial' },
  responsiveWrapper: { overflowX: 'auto' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { borderBottom: '1px solid #ccc', padding: 10, textAlign: 'left' },
  td: { borderBottom: '1px solid #eee', padding: 10 },
  rowEven: { background: '#f9f9f9', cursor: 'pointer' },
  rowOdd: { background: '#fff', cursor: 'pointer' },
};

export default ProductionHistory;
