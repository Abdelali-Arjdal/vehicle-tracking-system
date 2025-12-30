import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import StepProgress from '../components/StepProgress';
import MaterialsChecklist from '../components/MaterialsChecklist';
import { getVehicleById, updateMaterialStatus, moveVehicleToNextStep, markVehicleReady, updateVehicle, moveToPreviousStep } from '../services/localVehicleService';

function VehicleDetails() {
  const { id } = useParams();
  const [vehicle, setVehicle] = useState(null);
  const [editRemarks, setEditRemarks] = useState('');

  useEffect(() => {
    getVehicleById(id).then(v => {
      if (v) {
        setVehicle(v);
        setEditRemarks(v.remarks || '');
      }
    });
  }, [id]);

  if (!vehicle) return <p>Chargement...</p>;

  const currentStepObj = vehicle.steps.find(s => s.stepName === vehicle.currentStep);

  const handleToggleMaterial = async (materialName) => {
    try {
      const updated = await updateMaterialStatus(vehicle.id, vehicle.currentStep, materialName);
      setVehicle(updated);
    } catch (error) {
      console.error('Error updating material status:', error);
    }
  };

  const handleSaveRemarks = async () => {
    const updated = await updateVehicle(vehicle.id, { remarks: editRemarks });
    setVehicle(updated);
  };

  const handleNextStep = async () => {
    // If moving to "Terminé", check all materials in ALL previous steps are checked
    if (vehicle.currentStep === 'Contrôle Final') {
      const allStepsBeforeTermine = vehicle.steps.filter(
        s => s.stepName !== 'Terminé'
      );
      
      const allMaterialsChecked = allStepsBeforeTermine.every(step => {
        if (!step.materials || step.materials.length === 0) return true;
        return step.materials.every(m => !m.isMissing);
      });
      
      if (!allMaterialsChecked) {
        alert('Tous les matériaux requis des étapes précédentes doivent être vérifiés avant de marquer le véhicule comme terminé.');
        return;
      }
    }
    
    const updated = await moveVehicleToNextStep(vehicle.id);
    setVehicle(updated);
  };

  const handlePreviousStep = async () => {
    const updated = await moveToPreviousStep(vehicle.id);
    setVehicle(updated);
  };

  const handleMarkReady = async () => {
    // Validate all materials in ALL previous steps are checked before marking as ready
    const allStepsBeforeTermine = vehicle.steps.filter(
      s => s.stepName !== 'Terminé'
    );
    
    const allMaterialsChecked = allStepsBeforeTermine.every(step => {
      if (!step.materials || step.materials.length === 0) return true;
      return step.materials.every(m => !m.isMissing);
    });
    
    if (!allMaterialsChecked) {
      alert('Tous les matériaux requis des étapes précédentes doivent être vérifiés avant de marquer le véhicule comme terminé.');
      return;
    }
    
    const updated = await markVehicleReady(vehicle.id);
    setVehicle(updated);
  };

  const isFinalStep = vehicle.currentStep === 'Contrôle Final';
  const isTermineStep = vehicle.currentStep === 'Terminé';
  const isFirstStep = vehicle.currentStep === 'Structure'; // First step in your workflow
  const remarksChanged = editRemarks !== (vehicle.remarks || '');
  
  // Check if all materials in ALL previous steps are checked (for validation before moving to Terminé)
  const canMoveToTermine = () => {
    if (vehicle.currentStep !== 'Contrôle Final') return true;
    
    const allStepsBeforeTermine = vehicle.steps.filter(
      s => s.stepName !== 'Terminé'
    );
    
    return allStepsBeforeTermine.every(step => {
      if (!step.materials || step.materials.length === 0) return true;
      return step.materials.every(m => !m.isMissing);
    });
  };

  return (
    <div style={styles.container}>
      <StepProgress 
        currentStep={vehicle.currentStep} 
        vehicleSteps={vehicle.steps} 
      />

      <div style={styles.contentWrapper}>
        {/* Left column: Vehicle details (now wider) */}
        <div style={styles.leftCol}>
          <h2 style={styles.heading}>Détails du véhicule</h2>
          <table style={styles.detailsTable}>
            <tbody>
              <tr><td style={styles.labelCell}>Modèle:</td><td style={styles.valueCell}>{vehicle.model}</td></tr>
              <tr><td style={styles.labelCell}>Version:</td><td style={styles.valueCell}>{vehicle.version}</td></tr>
              <tr><td style={styles.labelCell}>Couleur:</td><td style={styles.valueCell}>{vehicle.couleur}</td></tr>
              <tr><td style={styles.labelCell}>Jante:</td><td style={styles.valueCell}>{vehicle.jante}</td></tr>
              <tr><td style={styles.labelCell}>Intérieur:</td><td style={styles.valueCell}>{vehicle.interieur}</td></tr>
              <tr><td style={styles.labelCell}>Numéro de série:</td><td style={styles.valueCell}>{vehicle.serial || '-'}</td></tr>
              <tr><td style={styles.labelCell}>Date d'entrée:</td><td style={styles.valueCell}>{vehicle.dateIn}</td></tr>
              <tr><td style={styles.labelCell}>Étape actuelle:</td><td style={styles.valueCell}>{vehicle.currentStep}</td></tr>
            </tbody>
          </table>

          <div style={{ marginTop: 24 }}>
            <h3 style={styles.subHeading}>Remarques:</h3>
            <textarea
              style={styles.textarea}
              value={editRemarks}
              onChange={e => setEditRemarks(e.target.value)}
              rows={3}
              placeholder="Ajouter des remarques..."
            />
            {remarksChanged && (
              <button style={styles.saveBtn} onClick={handleSaveRemarks}>
                Enregistrer les remarques
              </button>
            )}
          </div>

          {vehicle.currentStep === 'Terminé' && vehicle.ready && (
            <div style={styles.readyLabel}>✅ Véhicule validé comme prêt</div>
          )}
        </div>

        {/* Right column: Materials or Completion Message */}
        <div style={styles.rightCol}>
          {isTermineStep ? (
            // Creative completion message for Terminé step
            <div style={styles.completionCard}>
              <div style={styles.completionIcon}>🎉</div>
              <h2 style={styles.completionTitle}>Véhicule Prêt!</h2>
              <p style={styles.completionMessage}>
                Félicitations! Ce véhicule a terminé toutes les étapes de production avec succès.
              </p>
              <div style={styles.completionDetails}>
                <div style={styles.completionItem}>
                  <span style={styles.completionCheck}>✅</span>
                  <span>Toutes les étapes complétées</span>
                </div>
                <div style={styles.completionItem}>
                  <span style={styles.completionCheck}>✅</span>
                  <span>Tous les matériaux vérifiés</span>
                </div>
                <div style={styles.completionItem}>
                  <span style={styles.completionCheck}>✅</span>
                  <span>Contrôle final validé</span>
                </div>
              </div>
              {vehicle.dateOut && (
                <div style={styles.completionDate}>
                  Date de sortie: {vehicle.dateOut}
                </div>
              )}
            </div>
          ) : (
            <>
              <MaterialsChecklist
                stepName={vehicle.currentStep}
                materials={currentStepObj?.materials || []}
                onToggle={handleToggleMaterial}
              />

              {/* Action buttons below materials */}
              <div style={styles.buttonContainer}>
                {!isFirstStep && !isTermineStep && (
                  <button style={styles.prevBtn} onClick={handlePreviousStep}>
                    Etape precedent
                  </button>
                )}
                
                {!isFinalStep && !isTermineStep && !vehicle.ready && (
                  <button style={styles.nextBtn} onClick={handleNextStep}>
                    Etape suivant
                  </button>
                )}
                
                {isFinalStep && !vehicle.ready && (
                  <button 
                    style={{
                      ...styles.readyBtn,
                      ...(!canMoveToTermine() ? styles.readyBtnDisabled : {})
                    }} 
                    onClick={handleMarkReady}
                    disabled={!canMoveToTermine()}
                    title={!canMoveToTermine() ? 'Tous les matériaux des étapes précédentes doivent être vérifiés' : ''}
                  >
                    Valider comme prêt à fonctionner
                  </button>
                )}
                {!canMoveToTermine() && isFinalStep && (
                  <p style={styles.warningText}>
                    ⚠️ Vérifiez tous les matériaux des étapes précédentes avant de continuer
                  </p>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: { 
    padding: 20, 
    fontFamily: 'Arial, sans-serif',
    fontSize: 14 
  },
  contentWrapper: { 
    display: 'flex', 
    gap: 30, 
    marginTop: 20 
  },
  leftCol: { 
    flex: 2.5, // More width for vehicle details
    background: '#ffffff', 
    padding: 24, 
    borderRadius: 8, 
    boxShadow: '0 2px 6px rgba(0,0,0,0.1)' 
  },
  rightCol: { 
    flex: 1.5, // Less width for materials
    background: '#f8fafc', 
    padding: 24, 
    borderRadius: 8,
    border: '1px solid #e2e8f0'
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    margin: '0 0 20px 0',
    color: '#1f2937'
  },
  subHeading: {
    fontSize: 16,
    fontWeight: 'bold',
    margin: '0 0 8px 0',
    color: '#374151'
  },
  normalText: {
    fontSize: 14,
    color: '#6b7280',
    margin: 0
  },
  detailsTable: { 
    width: '100%', 
    borderCollapse: 'collapse',
    marginBottom: 8
  },
  labelCell: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#374151',
    padding: '8px 16px 8px 0',
    verticalAlign: 'top',
    width: '40%'
  },
  valueCell: {
    fontSize: 14,
    color: '#6b7280',
    padding: '8px 0'
  },
  textarea: {
    width: '100%', 
    minHeight: 70, 
    fontSize: 14, 
    borderRadius: 6,
    border: '1px solid #d1d5db', 
    padding: 12, 
    marginTop: 8, 
    resize: 'vertical',
    background: '#f9fafb',
    fontFamily: 'Arial, sans-serif'
  },
  saveBtn: { 
    background: '#0d6efd', 
    color: '#fff', 
    border: 'none', 
    borderRadius: 6,
    padding: '10px 18px', 
    fontWeight: 'bold', 
    fontSize: 14, 
    cursor: 'pointer', 
    marginTop: 8,
    transition: 'background-color 0.2s'
  },
  buttonContainer: {
    marginTop: 24,
    display: 'flex',
    flexDirection: 'column',
    gap: 12
  },
  prevBtn: { 
    padding: '12px 20px', 
    background: '#6b7280', 
    color: '#fff',
    border: 'none', 
    borderRadius: 6, 
    fontWeight: 'bold', 
    fontSize: 14, 
    cursor: 'pointer',
    transition: 'background-color 0.2s'
  },
  nextBtn: { 
    padding: '12px 20px', 
    background: '#0d6efd', 
    color: '#fff',
    border: 'none', 
    borderRadius: 6, 
    fontWeight: 'bold', 
    fontSize: 14, 
    cursor: 'pointer',
    transition: 'background-color 0.2s'
  },
  readyBtn: { 
    padding: '12px 20px', 
    background: '#198754', 
    color: '#fff',
    border: 'none', 
    borderRadius: 6, 
    fontWeight: 'bold', 
    fontSize: 14, 
    cursor: 'pointer',
    transition: 'background-color 0.2s'
  },
  readyLabel: { 
    marginTop: 20, 
    color: '#198754', 
    fontWeight: 'bold', 
    fontSize: 16,
    padding: 12,
    background: '#f0f9f4',
    borderRadius: 6,
    border: '1px solid #bbf7d0'
  },
  completionCard: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    borderRadius: 12,
    padding: 32,
    color: '#fff',
    textAlign: 'center',
    boxShadow: '0 8px 24px rgba(102, 126, 234, 0.3)',
  },
  completionIcon: {
    fontSize: 64,
    marginBottom: 16,
    animation: 'bounce 2s infinite',
  },
  completionTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    margin: '0 0 12px 0',
    color: '#fff',
  },
  completionMessage: {
    fontSize: 16,
    margin: '0 0 24px 0',
    opacity: 0.95,
    lineHeight: 1.6,
  },
  completionDetails: {
    background: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 8,
    padding: 20,
    marginBottom: 20,
    backdropFilter: 'blur(10px)',
  },
  completionItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
    fontSize: 16,
    fontWeight: 500,
  },
  completionCheck: {
    fontSize: 20,
  },
  completionDate: {
    fontSize: 14,
    opacity: 0.9,
    fontStyle: 'italic',
    marginTop: 16,
    paddingTop: 16,
    borderTop: '1px solid rgba(255, 255, 255, 0.2)',
  },
  readyBtnDisabled: {
    opacity: 0.5,
    cursor: 'not-allowed',
  },
  warningText: {
    fontSize: 12,
    color: '#dc3545',
    marginTop: 8,
    textAlign: 'center',
    fontStyle: 'italic',
  },
};

export default VehicleDetails;