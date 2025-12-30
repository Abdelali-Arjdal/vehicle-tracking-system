// VehicleTable.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { deleteVehicle } from '../services/localVehicleService';

function VehicleTable({ vehicles, setVehicles }) {
  const navigate = useNavigate();

  const handleDelete = async (id) => {
    if (window.confirm('Voulez-vous vraiment supprimer ce véhicule ?')) {
      await deleteVehicle(id);
      setVehicles((prev) => prev.filter((v) => v.id !== id));
    }
  };

  return (
    <div style={styles.wrapper}>
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Modèle</th>
            <th style={styles.th}>Version</th>
            <th style={styles.th}>Date d’entrée</th>
            <th style={styles.th}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {vehicles.map((v, idx) => (
            <tr
              key={v.id}
              style={idx % 2 === 0 ? styles.rowEven : styles.rowOdd}
            >
              <td style={styles.td}>{v.model}</td>
              <td style={styles.td}>{v.version || '-'}</td>
              <td style={styles.td}>{v.dateIn || '-'}</td>
              <td style={styles.actionsCell}>
                <button
                  style={{ ...styles.button, backgroundColor: '#0d6efd' }}
                  onClick={() => navigate(`/details/${v.id}`)}
                >
                  Détails
                </button>
                <button
                  style={{ ...styles.button, backgroundColor: '#ffc107', color: '#000' }}
                  onClick={() => navigate(`/form?id=${v.id}`)}
                >
                  Modifier
                </button>
                <button
                  style={{ ...styles.button, backgroundColor: '#dc3545' }}
                  onClick={() => handleDelete(v.id)}
                >
                  Supprimer
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const styles = {
  wrapper: {
    overflowX: 'auto',
    marginTop: 20,
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    borderRadius: 8,
    overflow: 'hidden',
    boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
  },
  th: {
    backgroundColor: '#f8f9fa',
    padding: '12px',
    textAlign: 'left',
    fontWeight: 600,
    borderBottom: '2px solid #dee2e6',
  },
  td: {
    padding: '12px',
    borderBottom: '1px solid #dee2e6',
  },
  rowEven: {
    backgroundColor: '#ffffff',
  },
  rowOdd: {
    backgroundColor: '#fdfdfd',
  },
  actionsCell: {
    padding: '12px',
    display: 'flex',
    gap: '8px',
  },
  button: {
    padding: '6px 12px',
    border: 'none',
    borderRadius: 4,
    color: '#fff',
    cursor: 'pointer',
    fontSize: '14px',
    transition: 'opacity 0.2s',
  },
};

export default VehicleTable;
