const STORAGE_KEY = 'vehicles';

// Default materials for each step
const DEFAULT_MATERIALS = {
  'Structure': [
    { name: 'Châssis métallique', isMissing: false },
    { name: 'Visserie', isMissing: false },
    { name: 'Panneaux latéraux', isMissing: false },
  ],
  'Polissage': [
    { name: 'Papier abrasif', isMissing: false },
    { name: 'Produit de polissage', isMissing: false },
    { name: 'Gants de protection', isMissing: false },
  ],
  'Peinture': [
    { name: 'Peinture (couleur véhicule)', isMissing: false },
    { name: 'Vernis finition', isMissing: false },
    { name: 'Solvant nettoyant', isMissing: false },
  ],
  'Assemblage': [
    { name: 'Feux LED avant', isMissing: false },
    { name: 'Sièges', isMissing: false },
    { name: 'Volant', isMissing: false },
  ],
  'Contrôle Final': [
    { name: 'Kit diagnostic électronique', isMissing: false },
    { name: 'Check-list de contrôle', isMissing: false },
    { name: 'Kit nettoyage intérieur/extérieur', isMissing: false },
  ],
};

function getStoredVehicles() {
  const data = localStorage.getItem(STORAGE_KEY);
  if (data) {
    return JSON.parse(data);
  }
  // Initialize with sample data on first load
  const sampleVehicles = initializeSampleData();
  saveVehicles(sampleVehicles);
  return sampleVehicles;
}

function initializeSampleData() {
  const now = new Date();
  const yesterday = new Date(now);
  yesterday.setDate(yesterday.getDate() - 1);
  const twoDaysAgo = new Date(now);
  twoDaysAgo.setDate(twoDaysAgo.getDate() - 2);

  return [
    {
      id: 'sample-1',
      model: 'NEO 3 PORTES',
      version: 'Mono-Ton',
      couleur: 'Blanc Casablanca',
      jante: 'Jante 1 – 15"',
      interieur: 'PERLE DE L\'ATLAS',
      serial: 'NEO-001',
      dateIn: twoDaysAgo.toISOString().slice(0, 10),
      currentStep: 'Peinture',
      ready: false,
      remarks: 'Véhicule en cours de peinture',
      steps: [
        { stepName: 'Structure', materials: DEFAULT_MATERIALS['Structure'].map(m => ({ ...m })) },
        { stepName: 'Polissage', materials: DEFAULT_MATERIALS['Polissage'].map(m => ({ ...m })) },
        { stepName: 'Peinture', materials: DEFAULT_MATERIALS['Peinture'].map(m => ({ ...m })) },
        { stepName: 'Assemblage', materials: DEFAULT_MATERIALS['Assemblage'].map(m => ({ ...m })) },
        { stepName: 'Contrôle Final', materials: DEFAULT_MATERIALS['Contrôle Final'].map(m => ({ ...m })) },
      ],
    },
    {
      id: 'sample-2',
      model: 'NEO 3 PORTES',
      version: 'Bi-Ton',
      couleur: 'Rouge Marrakech',
      jante: 'Jante 2 – 15"',
      interieur: 'KHOL',
      serial: 'NEO-002',
      dateIn: yesterday.toISOString().slice(0, 10),
      currentStep: 'Assemblage',
      ready: false,
      remarks: '',
      steps: [
        { stepName: 'Structure', materials: DEFAULT_MATERIALS['Structure'].map(m => ({ ...m })) },
        { stepName: 'Polissage', materials: DEFAULT_MATERIALS['Polissage'].map(m => ({ ...m })) },
        { stepName: 'Peinture', materials: DEFAULT_MATERIALS['Peinture'].map(m => ({ ...m })) },
        { stepName: 'Assemblage', materials: DEFAULT_MATERIALS['Assemblage'].map(m => ({ ...m })) },
        { stepName: 'Contrôle Final', materials: DEFAULT_MATERIALS['Contrôle Final'].map(m => ({ ...m })) },
      ],
    },
    {
      id: 'sample-3',
      model: 'NEO 3 PORTES',
      version: 'Mono-Ton',
      couleur: 'Vert Atlas',
      jante: 'Jante 3 – 15"',
      interieur: 'CANELLE',
      serial: 'NEO-003',
      dateIn: now.toISOString().slice(0, 10),
      currentStep: 'Structure',
      ready: false,
      remarks: '',
      steps: [
        { stepName: 'Structure', materials: DEFAULT_MATERIALS['Structure'].map(m => ({ ...m })) },
        { stepName: 'Polissage', materials: DEFAULT_MATERIALS['Polissage'].map(m => ({ ...m })) },
        { stepName: 'Peinture', materials: DEFAULT_MATERIALS['Peinture'].map(m => ({ ...m })) },
        { stepName: 'Assemblage', materials: DEFAULT_MATERIALS['Assemblage'].map(m => ({ ...m })) },
        { stepName: 'Contrôle Final', materials: DEFAULT_MATERIALS['Contrôle Final'].map(m => ({ ...m })) },
      ],
    },
  ];
}

function saveVehicles(vehicles) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(vehicles));
}

// -------------------- GET --------------------
export function getVehicles() {
  return Promise.resolve(getStoredVehicles());
}

export function getVehicleById(id) {
  const vehicles = getStoredVehicles();
  return Promise.resolve(vehicles.find(v => v.id === id));
}

// -------------------- ADD --------------------
export function addVehicle(vehicle) {
  const vehicles = getStoredVehicles();

  const id = Date.now().toString();
  const newVehicle = {
    ...vehicle,
    id,
    ready: false,
    currentStep: vehicle.currentStep || 'Structure',
    dateIn: vehicle.dateIn || new Date().toISOString().slice(0, 10),
    steps: vehicle.steps || [
      { stepName: 'Structure', materials: DEFAULT_MATERIALS['Structure'].map(m => ({ ...m })) },
      { stepName: 'Polissage', materials: DEFAULT_MATERIALS['Polissage'].map(m => ({ ...m })) },
      { stepName: 'Peinture', materials: DEFAULT_MATERIALS['Peinture'].map(m => ({ ...m })) },
      { stepName: 'Assemblage', materials: DEFAULT_MATERIALS['Assemblage'].map(m => ({ ...m })) },
      { stepName: 'Contrôle Final', materials: DEFAULT_MATERIALS['Contrôle Final'].map(m => ({ ...m })) },
    ],
  };

  vehicles.push(newVehicle);
  saveVehicles(vehicles);
  return Promise.resolve(newVehicle);
}

// -------------------- UPDATE --------------------
export function updateVehicle(id, updates) {
  const vehicles = getStoredVehicles();
  const idx = vehicles.findIndex(v => v.id === id);

  if (idx !== -1) {
    vehicles[idx] = { ...vehicles[idx], ...updates };
    saveVehicles(vehicles);
    return Promise.resolve(vehicles[idx]);
  }
  return Promise.reject(new Error('Vehicle not found'));
}

export function deleteVehicle(id) {
  let vehicles = getStoredVehicles();
  vehicles = vehicles.filter(v => v.id !== id);
  saveVehicles(vehicles);
  return Promise.resolve();
}

// -------------------- HISTORY --------------------
export function getFinishedVehicles() {
  const vehicles = getStoredVehicles();
  return Promise.resolve(vehicles.filter(v => v.ready));
}

// -------------------- WORKFLOW --------------------
export function markVehicleReady(id) {
  return updateVehicle(id, {
    ready: true,
    currentStep: 'Terminé',
    dateOut: new Date().toISOString().slice(0, 10),
  });
}

export function moveVehicleToNextStep(id) {
  const VEHICLE_STEPS = [
    'Structure',
    'Polissage',
    'Peinture',
    'Assemblage',
    'Contrôle Final',
    'Terminé',
  ];

  const vehicles = getStoredVehicles();
  const idx = vehicles.findIndex(v => v.id === id);

  if (idx !== -1) {
    const currentIdx = VEHICLE_STEPS.indexOf(vehicles[idx].currentStep);
    if (currentIdx < VEHICLE_STEPS.length - 1) {
      vehicles[idx].currentStep = VEHICLE_STEPS[currentIdx + 1];

      // If the vehicle just finished
      if (vehicles[idx].currentStep === 'Terminé') {
        vehicles[idx].ready = true;
        vehicles[idx].dateOut = new Date().toISOString().slice(0, 10);
      }

      saveVehicles(vehicles);
    }
    return Promise.resolve(vehicles[idx]);
  }

  return Promise.reject(new Error('Vehicle not found'));
}

export function moveToPreviousStep(id) {
  const VEHICLE_STEPS = [
    'Structure',
    'Polissage',
    'Peinture',
    'Assemblage',
    'Contrôle Final',
    'Terminé',
  ];

  const vehicles = getStoredVehicles();
  const idx = vehicles.findIndex(v => v.id === id);

  if (idx !== -1) {
    const currentIdx = VEHICLE_STEPS.indexOf(vehicles[idx].currentStep);
    
    // Can't go back from the first step or from "Terminé" step
    if (currentIdx <= 0 || vehicles[idx].currentStep === 'Terminé') {
      return Promise.resolve(vehicles[idx]);
    }

    // Move to previous step
    vehicles[idx].currentStep = VEHICLE_STEPS[currentIdx - 1];

    // If moving back from 'Terminé', reset ready status and remove dateOut
    if (vehicles[idx].ready && vehicles[idx].currentStep !== 'Terminé') {
      vehicles[idx].ready = false;
      delete vehicles[idx].dateOut;
    }

    saveVehicles(vehicles);
    return Promise.resolve(vehicles[idx]);
  }

  return Promise.reject(new Error('Vehicle not found'));
}

// -------------------- MATERIALS --------------------
export function updateMaterialStatus(vehicleId, stepName, materialName) {
  const vehicles = getStoredVehicles();
  const idx = vehicles.findIndex(v => v.id === vehicleId);

  if (idx !== -1) {
    const step = vehicles[idx].steps.find(s => s.stepName === stepName);
    if (step) {
      const mat = step.materials.find(m => m.name === materialName);
      if (mat) {
        mat.isMissing = !mat.isMissing; // toggle status
      } else {
        // If material doesn't exist, create it as missing
        step.materials.push({ name: materialName, isMissing: true });
      }
      saveVehicles(vehicles);
    }
    return Promise.resolve(vehicles[idx]);
  }

  return Promise.reject(new Error('Vehicle or material not found'));
}