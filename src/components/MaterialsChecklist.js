import React from 'react';

function MaterialsChecklist({ stepName, materials, onToggle }) {
  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Matériaux requis ({stepName})</h2>
      {materials.length === 0 ? (
        <p style={styles.noMaterials}>Aucun matériel requis pour cette étape.</p>
      ) : (
        <ul style={styles.list}>
          {materials.map((m, idx) => (
            <li key={idx} style={styles.item}>
              <label style={styles.label}>
                <input
                  type="checkbox"
                  checked={!m.isMissing}
                  onChange={() => onToggle(m.name)}
                  style={styles.checkbox}
                />
                <span style={styles.text}>
                  {m.name} {m.isMissing ? '(❌ manquant)' : '(✅ disponible)'}
                </span>
              </label>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

const styles = {
  container: { 
    marginTop: 0 
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    margin: '0 0 16px 0',
    color: '#1f2937'
  },
  list: { 
    listStyle: 'none', 
    padding: 0,
    margin: 0
  },
  item: { 
    marginBottom: 12,
    padding: 8,
    background: '#ffffff',
    borderRadius: 6,
    border: '1px solid #e2e8f0'
  },
  label: {
    display: 'flex',
    alignItems: 'center',
    cursor: 'pointer',
    fontSize: 14
  },
  checkbox: {
    marginRight: 8,
    transform: 'scale(1.1)'
  },
  text: {
    color: '#374151'
  },
  noMaterials: {
    fontSize: 14,
    color: '#6b7280',
    fontStyle: 'italic',
    margin: 0
  }
};

export default MaterialsChecklist;