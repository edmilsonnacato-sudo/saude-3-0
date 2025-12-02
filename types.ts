
export type ServiceType = 'consultation' | 'exam_lab' | 'exam_img' | null;

export interface PersonalData {
  fullName: string;
  birthDate: string;
  email: string;
  phone: string;
  examRequestFileName?: string;
  examRequestPreview?: string; // URL for the image preview
  lgpdConsent?: boolean; // LGPD Consent
}

export interface Appointment {
  id: string;
  serviceType: ServiceType;
  items: string[]; // Specialties or Exam names
  location: string;
  date: string;
  time: string;
  patient: PersonalData;
  createdAt: string;
  status: 'confirmed' | 'cancelled' | 'completed';
  cancellationReason?: string;
}

export const LOCATIONS = [
  { id: 'matriz', name: 'Unidade Matriz - Centro', address: 'Av. Central, 1000', waitTime: '15 min' },
  { id: 'norte', name: 'Unidade Norte', address: 'Rua das Flores, 500', waitTime: '10 min' },
  { id: 'sul', name: 'Unidade Sul', address: 'Av. do Estado, 200', waitTime: '25 min' },
];

export const EXAM_LAB_LIST = [
  'Hemograma Completo',
  'Glicemia em Jejum',
  'Hemoglobina Glicada',
  'Colesterol Total',
  'HDL, LDL e VLDL',
  'Triglicerídeos',
  'Ureia',
  'Creatinina',
  'TGO (AST)',
  'TGP (ALT)',
  'Gama GT',
  'Bilirrubinas',
  'Ácido Úrico',
  'Sódio, Potássio e Cloro',
  'Cálcio',
  'Fósforo',
  'Magnésio',
  'TSH',
  'T4 Livre',
  'T3 Livre',
  'Vitamina D',
  'Vitamina B12',
  'Ferritina',
  'Ferro Sérico',
  'PSA Total e Livre',
  'Urina Tipo 1 (EAS)',
  'Urocultura',
  'Parasitológico de Fezes',
  'Sangue Oculto nas Fezes',
  'Beta HCG (Teste de Gravidez)',
  'HIV 1 e 2',
  'Sífilis (VDRL)',
  'Hepatites (A, B e C)',
  'Coagulograma (TAP/TTPA)',
  'Outros',
];

export const EXAM_IMG_LIST = [
  'Raio-X de Tórax',
  'Raio-X de Crânio',
  'Raio-X de Seios da Face',
  'Raio-X de Coluna Cervical',
  'Raio-X de Coluna Torácica',
  'Raio-X de Coluna Lombar',
  'Raio-X de Bacia',
  'Raio-X de Ombro',
  'Raio-X de Cotovelo',
  'Raio-X de Punho/Mão',
  'Raio-X de Joelho',
  'Raio-X de Tornozelo/Pé',
  'Mamografia Digital',
  'Densitometria Óssea',
  'Ultrassonografia Abdominal Total',
  'Ultrassonografia Abdominal Superior',
  'Ultrassonografia Pélvica',
  'Ultrassonografia Obstétrica',
  'Ultrassonografia de Tireoide',
  'Ultrassonografia de Mamas',
  'Ultrassonografia de Próstata',
  'Ultrassonografia de Vias Urinárias',
  'Doppler de Membros Inferiores',
  'Doppler de Carótidas',
  'Tomografia de Crânio',
  'Tomografia de Tórax',
  'Tomografia de Abdome',
  'Ressonância de Crânio',
  'Ressonância de Coluna',
  'Ressonância de Joelho',
  'Ecocardiograma',
  'Outros',
];

export const SPECIALTIES_LIST = [
  'Clínica Geral',
  'Cardiologia',
  'Dermatologia',
  'Pediatria',
  'Ginecologia',
  'Ortopedia',
  'Oftalmologia',
  'Neurologia',
  'Endocrinologia',
  'Psiquiatria',
  'Urologia',
  'Otorrinolaringologia',
  'Gastroenterologia',
  'Nutrição'
];

export const TIME_SLOTS = [
  '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
  '13:00', '13:30', '14:00', '14:30', '15:00', '15:30',
  '16:00', '16:30'
];
