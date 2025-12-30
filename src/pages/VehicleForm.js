// src/pages/VehicleForm.js
import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { addVehicle, getVehicleById, updateVehicle } from '../services/localVehicleService';
import { useGlobalToast } from '../components/GlobalToastContext';
import { VEHICLE_STEPS } from '../components/StepProgress';

// ✅ Default materials structure
const DEFAULT_MATERIALS = {
  'Structure': [
    { name: 'Châssis métallique', available: true },
    { name: 'Visserie', available: true },
    { name: 'Panneaux latéraux', available: true },
  ],
  'Polissage': [
    { name: 'Papier abrasif', available: true },
    { name: 'Produit de polissage', available: true },
    { name: 'Gants de protection', available: true },
  ],
  'Peinture': [
    { name: 'Peinture (couleur véhicule)', available: true },
    { name: 'Vernis finition', available: true },
    { name: 'Solvant nettoyant', available: true },
  ],
  'Assemblage': [
    { name: 'Feux LED avant', available: true },
    { name: 'Sièges', available: true },
    { name: 'Volant', available: true },
  ],
  'Contrôle Final': [
    { name: 'Kit diagnostic électronique', available: true },
    { name: 'Check-list de contrôle', available: true },
    { name: 'Kit nettoyage intérieur/extérieur', available: true },
  ],
};

const COULEURS = [
  'Beige Guelmim', 'Blanc Casablanca', 'Blanc Ifrane', 'Bleu Chaouen', 'Bleu Tanger',
  'Gris Nador', 'Gris Smara', 'Jaune Fès', 'Noir Toubkal', 'Orange Berkane',
  'Rouge Marrakech', 'Rouge Rabat', 'Vert Atlas', 'Vert Dakhla', 'Vert Immouzer',
];

const JANTES = [
  'Jante 1 – 15"', 'Jante 2 – 15"', 'Jante 3 – 15"', 'Jante 4 – 15"',
];

const INTERIEURS = [
  'PERLE DE L’ATLAS', 'KHOL', 'CANELLE', 'AMBRE', 'AMLOU', 'FIGUE',
];

function VehicleForm() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const editId = searchParams.get('id'); // Will be the MongoDB _id string
  const showToast = useGlobalToast().showToast;

  const [form, setForm] = useState({
    model: 'NEO 3 PORTES',
    currentStep: VEHICLE_STEPS[0],
    dateIn: '',
    remarks: '',
    version: '',
    couleur: '',
    jante: '',
    interieur: '',
  });

  useEffect(() => {
    if (editId) {
      getVehicleById(editId).then(found => {
        if (found) setForm(found);
      });
    }
  }, [editId]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRadioChange = (e) => {
    setForm({ ...form, version: e.target.value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!form.version || !form.couleur || !form.jante || !form.interieur || !form.dateIn) {
    showToast('Veuillez remplir tous les champs obligatoires.', 'error');
    return;
  }

  if (editId) {
    await updateVehicle(editId, form);
    showToast('Véhicule modifié avec succès', 'success');
  } else {
    const steps = Object.entries(DEFAULT_MATERIALS).map(([stepName, materials]) => ({
      stepName,
      materials: materials.map(m => ({
        name: m.name,
        isMissing: m.available === false
      }))
    }));
    await addVehicle({
      ...form,
      steps,
      ready: false,
    });
    showToast('Véhicule ajouté avec succès', 'success');
  }
  setTimeout(() => navigate('/dashboard'), 500);
};

  const isEdit = Boolean(editId);

  return (
    <div style={styles.outer}>
      <div style={styles.card}>
        <h2 style={styles.title}>{isEdit ? 'Modifier' : 'Ajouter'} un véhicule</h2>
        <form onSubmit={handleSubmit} style={styles.form}>
          {/* Modèle */}
          <div style={styles.groupRow}>
            <label style={styles.label}>Modèle</label>
            <div style={styles.staticField}>NEO 3 PORTES</div>
          </div>

          {/* Version */}
          <div style={styles.groupRow}>
            <label style={styles.label}>Version *</label>
            <div style={styles.radioGroup}>
              <label style={styles.radioLabel}>
                <input
                  type="radio"
                  name="version"
                  value="Mono-Ton"
                  checked={form.version === 'Mono-Ton'}
                  onChange={handleRadioChange}
                />
                Mono-Ton
              </label>
              <label style={styles.radioLabel}>
                <input
                  type="radio"
                  name="version"
                  value="Bi-Ton"
                  checked={form.version === 'Bi-Ton'}
                  onChange={handleRadioChange}
                />
                Bi-Ton
              </label>
            </div>
          </div>

          {/* Couleur */}
          <div style={styles.groupRow}>
            <label style={styles.label}>Couleur *</label>
            <select
              name="couleur"
              value={form.couleur}
              onChange={handleChange}
              style={styles.input}
            >
              <option value="">Choisir une couleur</option>
              {COULEURS.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          {/* Jante */}
          <div style={styles.groupRow}>
            <label style={styles.label}>Jante *</label>
            <select
              name="jante"
              value={form.jante}
              onChange={handleChange}
              style={styles.input}
            >
              <option value="">Choisir une jante</option>
              {JANTES.map((j) => (
                <option key={j} value={j}>{j}</option>
              ))}
            </select>
          </div>

          {/* Intérieur */}
          <div style={styles.groupRow}>
            <label style={styles.label}>Intérieur *</label>
            <select
              name="interieur"
              value={form.interieur}
              onChange={handleChange}
              style={styles.input}
            >
              <option value="">Choisir un intérieur</option>
              {INTERIEURS.map((i) => (
                <option key={i} value={i}>{i}</option>
              ))}
            </select>
          </div>

          {/* Date d'entrée */}
          <div style={styles.groupRow}>
            <label style={styles.label}>Date d'entrée *</label>
            <input
              type="date"
              name="dateIn"
              value={form.dateIn}
              onChange={handleChange}
              style={styles.input}
            />
          </div>

          {/* Remarques */}
          <div style={styles.groupRow}>
            <label style={styles.label}>Remarques</label>
            <textarea
              name="remarks"
              value={form.remarks}
              onChange={handleChange}
              style={styles.textarea}
            />
          </div>

          <button type="submit" style={styles.button}>
            {isEdit ? 'Enregistrer les modifications' : 'Enregistrer'}
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  outer: { display: 'flex', justifyContent: 'center', padding: '32px 0' },
  card: { background: '#fff', padding: 32, borderRadius: 12, width: '100%', maxWidth: 480 },
  title: { marginBottom: 24, fontSize: 22, fontWeight: 700, color: '#0d6efd' },
  form: { display: 'flex', flexDirection: 'column', gap: 18 },
  groupRow: { display: 'flex', flexDirection: 'column', gap: 6 },
  label: { fontWeight: 500 },
  staticField: { background: '#f1f1f1', padding: '12px 14px', borderRadius: 6 },
  input: { padding: '12px 14px', borderRadius: 6, border: '1px solid #ccc' },
  textarea: { padding: '12px 14px', borderRadius: 6, border: '1px solid #ccc', minHeight: 80 },
  radioGroup: { display: 'flex', gap: 18 },
  radioLabel: { display: 'flex', alignItems: 'center', gap: 6 },
  button: { padding: '14px', background: '#198754', color: '#fff', border: 'none', borderRadius: 6, fontWeight: 'bold' },
};

export default VehicleForm;
