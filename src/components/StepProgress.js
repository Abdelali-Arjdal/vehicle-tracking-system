// StepProgress.js
import React from 'react';

export const VEHICLE_STEPS = [
  'Structure',
  'Polissage',
  'Peinture',
  'Assemblage',
  'Contrôle Final',
  'Terminé',
];

/**
 * @param {string} currentStep - The step the vehicle is currently in.
 * @param {Array} vehicleSteps - Array of step objects with materials from the vehicle
 * @param {function} onStepClick - Called when a step is clicked, passes the step name.
 */
function StepProgress({ currentStep, vehicleSteps = [], onStepClick }) {
  const currentIdx = VEHICLE_STEPS.indexOf(currentStep);

  const stepHasMissingMaterials = (stepName) => {
    const step = vehicleSteps.find(s => s.stepName === stepName);
    if (!step || !step.materials || step.materials.length === 0) {
      return false; // No materials defined means no missing materials
    }
    
    // Check if any material is marked as missing (isMissing: true)
    return step.materials.some(material => material.isMissing === true);
  };

  return (
    <div style={styles.wrapper} aria-label="Progression des étapes de production">
      {VEHICLE_STEPS.map((step, idx) => {
        const isCompleted = idx < currentIdx;
        const isCurrent = idx === currentIdx;
        const hasMissing = stepHasMissingMaterials(step);

        let bgColor = '#e0e7ef';
        let textColor = '#333';
        let border = 'none';

        if (isCompleted || isCurrent) {
          bgColor = hasMissing ? '#dc3545' : '#198754'; // red if missing, green if ok
          textColor = '#fff';
        }
        if (isCurrent) {
          border = '3px solid #ffc107';
        }

        return (
          <div key={step} style={styles.stepContainer}>
            <div
              style={{
                ...styles.circle,
                background: bgColor,
                color: textColor,
                border: border,
                position: 'relative',
                cursor: onStepClick ? 'pointer' : 'default',
              }}
              onClick={() => onStepClick && onStepClick(step)}
              aria-current={isCurrent ? 'step' : undefined}
              aria-label={step}
            >
              {idx + 1}
              {hasMissing && (
                <span style={styles.exclamation}>!</span>
              )}
            </div>
            <div
              style={{
                ...styles.label,
                color: isCurrent
                  ? '#0d6efd'
                  : hasMissing
                  ? '#dc3545'
                  : '#888',
              }}
            >
              {step}
            </div>
            {idx < VEHICLE_STEPS.length - 1 && (
              <div
                style={{
                  ...styles.bar,
                  background: idx < currentIdx ? '#198754' : '#e0e7ef',
                }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

const styles = {
  wrapper: {
    display: 'flex',
    alignItems: 'center',
    margin: '32px 0 12px 0',
    overflowX: 'auto',
    paddingBottom: 8,
  },
  stepContainer: {
    display: 'flex',
    alignItems: 'center',
    position: 'relative',
  },
  circle: {
    width: 36,
    height: 36,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: 4,
    transition: 'background 0.2s, border 0.2s',
  },
  exclamation: {
    position: 'absolute',
    top: -6,
    right: -6,
    background: '#fff',
    color: '#dc3545',
    fontSize: 14,
    fontWeight: 'bold',
    borderRadius: '50%',
    border: '1px solid #dc3545',
    width: 16,
    height: 16,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 13,
    marginTop: 4,
    textAlign: 'center',
    minWidth: 80,
  },
  bar: {
    height: 4,
    width: 40,
    margin: '0 8px',
    borderRadius: 2,
    transition: 'background 0.2s',
  },
};

export default StepProgress;