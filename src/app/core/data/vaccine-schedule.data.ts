import { VaccineDefinition, DoseSchedule } from '../models/vaccine.model';

/**
 * Calendário Nacional de Vacinação (PNI) simplificado para crianças de 0 a 9 anos,
 * baseado no calendário público do Ministério da Saúde do Brasil.
 */
export const VACCINES: VaccineDefinition[] = [
  {
    id: 'bcg',
    name: 'BCG',
    shortName: 'BCG',
    description: 'Protege contra as formas graves da tuberculose.',
    diseasesPrevented: ['Tuberculose'],
    category: 'rotina'
  },
  {
    id: 'hepb',
    name: 'Hepatite B',
    shortName: 'Hep B',
    description: 'Protege contra a infecção pelo vírus da hepatite B.',
    diseasesPrevented: ['Hepatite B'],
    category: 'rotina'
  },
  {
    id: 'penta',
    name: 'Pentavalente',
    shortName: 'Penta',
    description: 'Protege contra difteria, tétano, coqueluche, hepatite B e Haemophilus influenzae tipo B.',
    diseasesPrevented: ['Difteria', 'Tétano', 'Coqueluche', 'Hepatite B', 'Haemophilus influenzae B'],
    category: 'rotina'
  },
  {
    id: 'vip-vop',
    name: 'Poliomielite (VIP/VOP)',
    shortName: 'Poliomielite',
    description: 'Protege contra a poliomielite (paralisia infantil).',
    diseasesPrevented: ['Poliomielite'],
    category: 'rotina'
  },
  {
    id: 'pneumo10',
    name: 'Pneumocócica 10-valente',
    shortName: 'Pneumo 10',
    description: 'Protege contra doenças causadas pelo pneumococo, como pneumonia e meningite.',
    diseasesPrevented: ['Pneumonia', 'Meningite pneumocócica', 'Otite'],
    category: 'rotina'
  },
  {
    id: 'rotavirus',
    name: 'Rotavírus Humano',
    shortName: 'Rotavírus',
    description: 'Protege contra a diarreia grave causada pelo rotavírus.',
    diseasesPrevented: ['Diarreia por rotavírus'],
    category: 'rotina'
  },
  {
    id: 'meningo-c',
    name: 'Meningocócica C',
    shortName: 'Meningo C',
    description: 'Protege contra a doença meningocócica causada pelo sorogrupo C.',
    diseasesPrevented: ['Meningite meningocócica C'],
    category: 'rotina'
  },
  {
    id: 'febre-amarela',
    name: 'Febre Amarela',
    shortName: 'Febre Amarela',
    description: 'Protege contra a febre amarela.',
    diseasesPrevented: ['Febre amarela'],
    category: 'rotina'
  },
  {
    id: 'triplice-viral',
    name: 'Tríplice Viral',
    shortName: 'Tríplice Viral',
    description: 'Protege contra sarampo, caxumba e rubéola.',
    diseasesPrevented: ['Sarampo', 'Caxumba', 'Rubéola'],
    category: 'rotina'
  },
  {
    id: 'tetra-viral',
    name: 'Tetra Viral',
    shortName: 'Tetra Viral',
    description: 'Protege contra sarampo, caxumba, rubéola e varicela.',
    diseasesPrevented: ['Sarampo', 'Caxumba', 'Rubéola', 'Varicela'],
    category: 'rotina'
  },
  {
    id: 'hepa',
    name: 'Hepatite A',
    shortName: 'Hep A',
    description: 'Protege contra a infecção pelo vírus da hepatite A.',
    diseasesPrevented: ['Hepatite A'],
    category: 'rotina'
  },
  {
    id: 'dtp',
    name: 'DTP (Tríplice Bacteriana)',
    shortName: 'DTP',
    description: 'Reforço contra difteria, tétano e coqueluche.',
    diseasesPrevented: ['Difteria', 'Tétano', 'Coqueluche'],
    category: 'rotina'
  },
  {
    id: 'varicela',
    name: 'Varicela',
    shortName: 'Varicela',
    description: 'Protege contra a catapora.',
    diseasesPrevented: ['Varicela'],
    category: 'rotina'
  }
];

/**
 * Doses previstas no calendário, com idade prevista em meses completos.
 * Algumas vacinas têm múltiplas doses + reforços.
 */
export const DOSE_SCHEDULES: DoseSchedule[] = [
  // Ao nascer
  { id: 'bcg-dose-unica', vaccineId: 'bcg', doseLabel: 'Dose única', ageInMonths: 0 },
  { id: 'hepb-dose-ao-nascer', vaccineId: 'hepb', doseLabel: 'Ao nascer', ageInMonths: 0 },

  // 2 meses
  { id: 'penta-1', vaccineId: 'penta', doseLabel: '1ª dose', ageInMonths: 2 },
  { id: 'vip-1', vaccineId: 'vip-vop', doseLabel: '1ª dose', ageInMonths: 2 },
  { id: 'pneumo10-1', vaccineId: 'pneumo10', doseLabel: '1ª dose', ageInMonths: 2 },
  { id: 'rotavirus-1', vaccineId: 'rotavirus', doseLabel: '1ª dose', ageInMonths: 2 },

  // 3 meses
  { id: 'meningo-c-1', vaccineId: 'meningo-c', doseLabel: '1ª dose', ageInMonths: 3 },

  // 4 meses
  { id: 'penta-2', vaccineId: 'penta', doseLabel: '2ª dose', ageInMonths: 4 },
  { id: 'vip-2', vaccineId: 'vip-vop', doseLabel: '2ª dose', ageInMonths: 4 },
  { id: 'pneumo10-2', vaccineId: 'pneumo10', doseLabel: '2ª dose', ageInMonths: 4 },
  { id: 'rotavirus-2', vaccineId: 'rotavirus', doseLabel: '2ª dose', ageInMonths: 4 },

  // 5 meses
  { id: 'meningo-c-2', vaccineId: 'meningo-c', doseLabel: '2ª dose', ageInMonths: 5 },

  // 6 meses
  { id: 'penta-3', vaccineId: 'penta', doseLabel: '3ª dose', ageInMonths: 6 },
  { id: 'vip-3', vaccineId: 'vip-vop', doseLabel: '3ª dose', ageInMonths: 6 },

  // 9 meses
  { id: 'febre-amarela-1', vaccineId: 'febre-amarela', doseLabel: 'Dose única', ageInMonths: 9 },

  // 12 meses
  { id: 'pneumo10-reforco', vaccineId: 'pneumo10', doseLabel: 'Reforço', ageInMonths: 12 },
  { id: 'meningo-c-reforco', vaccineId: 'meningo-c', doseLabel: 'Reforço', ageInMonths: 12 },
  { id: 'triplice-viral-1', vaccineId: 'triplice-viral', doseLabel: '1ª dose', ageInMonths: 12 },

  // 15 meses
  { id: 'dtp-reforco-1', vaccineId: 'dtp', doseLabel: '1º reforço', ageInMonths: 15 },
  { id: 'vip-reforco', vaccineId: 'vip-vop', doseLabel: 'Reforço (VOP)', ageInMonths: 15 },
  { id: 'hepa-dose-unica', vaccineId: 'hepa', doseLabel: 'Dose única', ageInMonths: 15 },
  { id: 'tetra-viral-1', vaccineId: 'tetra-viral', doseLabel: 'Dose única', ageInMonths: 15 },

  // 48 meses (4 anos)
  { id: 'dtp-reforco-2', vaccineId: 'dtp', doseLabel: '2º reforço', ageInMonths: 48 },
  { id: 'febre-amarela-reforco', vaccineId: 'febre-amarela', doseLabel: 'Reforço', ageInMonths: 48 },
  { id: 'varicela-reforco', vaccineId: 'varicela', doseLabel: 'Reforço', ageInMonths: 48 }
];
