/**
 * Definição de uma vacina do calendário (PNI - Programa Nacional de Imunizações).
 * Representa a vacina em si, independente da criança.
 */
export interface VaccineDefinition {
  id: string;
  name: string;
  shortName: string;
  description: string;
  diseasesPrevented: string[];
  category: 'rotina' | 'campanha';
}

/**
 * Uma dose prevista no calendário nacional para uma vacina, em uma idade específica.
 * Ex: Pentavalente, 1ª dose, aos 2 meses.
 */
export interface DoseSchedule {
  id: string;
  vaccineId: string;
  doseLabel: string; // "1ª dose", "2ª dose", "Reforço", "Dose única"...
  ageInMonths: number; // idade prevista para aplicação, em meses completos
}

/**
 * Status calculado (não persistido) da relação entre uma criança e uma dose do calendário.
 */
export type DoseStatus = 'aplicada' | 'pendente' | 'atrasada';

/**
 * Registro de aplicação de uma dose para uma criança específica.
 * Só existe um registro quando a dose foi efetivamente aplicada.
 */
export interface ChildDoseApplication {
  id: string;
  childId: string;
  doseScheduleId: string;
  appliedDate: string; // ISO date
  location?: string;
  batch?: string;
}

/**
 * View model: junta o schedule + a aplicação (se houver) + status calculado.
 * É o que a UI consome para montar a carteira de vacinação.
 */
export interface ChildDoseView {
  doseSchedule: DoseSchedule;
  vaccine: VaccineDefinition;
  application: ChildDoseApplication | null;
  status: DoseStatus;
  expectedDate: string; // ISO date calculada a partir do nascimento + ageInMonths
}
