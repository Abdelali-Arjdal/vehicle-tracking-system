import React from 'react';

function FilterBar({ filter, setFilter }) {
  const handleChange = (e) => {
    setFilter({ ...filter, [e.target.name]: e.target.value });
  };

  return (
    <div style={styles.container}>
      <input
        type="text"
        name="search"
        placeholder="Rechercher modèle ou série"
        value={filter.search}
        onChange={handleChange}
        style={styles.input}
      />

      <select
        name="step"
        value={filter.step}
        onChange={handleChange}
        style={styles.select}
      >
        <option value="">Toutes les étapes</option>
        <option value="Structure">Structure</option>
        <option value="Polissage">Polissage</option>
        <option value="Peinture">Peinture</option>
        <option value="Assemblage">Assemblage</option>
        <option value="Contrôle Final">Contrôle Final</option>
      </select>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    gap: 16,
    marginBottom: 20,
    alignItems: 'center',
  },
  input: {
    padding: 10,
    fontSize: 14,
    borderRadius: 4,
    border: '1px solid #ccc',
    width: '60%',
  },
  select: {
    padding: 10,
    fontSize: 14,
    borderRadius: 4,
    border: '1px solid #ccc',
  },
};

export default FilterBar;
