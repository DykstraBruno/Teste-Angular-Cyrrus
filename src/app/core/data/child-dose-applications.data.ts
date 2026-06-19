import { ChildDoseApplication } from '../models/vaccine.model';

/**
 * Registros de aplicação de doses por criança.
 *
 * Propositalmente incompletos para cobrir os cenários do desafio:
 * - Alice (7 meses): tudo em dia até a idade atual -> cenário 1 (visão "tudo certo").
 * - Bento (2a6m): a Tetra Viral dos 15 meses NÃO foi aplicada -> cenário 2 (pendência vencida).
 * - Clara (5a2m): o 2º reforço de DTP (48 meses) NÃO foi aplicado -> cenário 2 em criança mais velha.
 */
export const CHILD_DOSE_APPLICATIONS: ChildDoseApplication[] = [
  // ---- Alice (todas as doses previstas até os 6 meses aplicadas em dia) ----
  { id: 'app-alice-1', childId: 'child-alice', doseScheduleId: 'bcg-dose-unica', appliedDate: '2025-11-11', location: 'UBS Jardim das Flores' },
  { id: 'app-alice-2', childId: 'child-alice', doseScheduleId: 'hepb-dose-ao-nascer', appliedDate: '2025-11-11', location: 'Maternidade São Lucas' },
  { id: 'app-alice-3', childId: 'child-alice', doseScheduleId: 'penta-1', appliedDate: '2026-01-14', location: 'UBS Jardim das Flores' },
  { id: 'app-alice-4', childId: 'child-alice', doseScheduleId: 'vip-1', appliedDate: '2026-01-14', location: 'UBS Jardim das Flores' },
  { id: 'app-alice-5', childId: 'child-alice', doseScheduleId: 'pneumo10-1', appliedDate: '2026-01-14', location: 'UBS Jardim das Flores' },
  { id: 'app-alice-6', childId: 'child-alice', doseScheduleId: 'rotavirus-1', appliedDate: '2026-01-14', location: 'UBS Jardim das Flores' },
  { id: 'app-alice-7', childId: 'child-alice', doseScheduleId: 'meningo-c-1', appliedDate: '2026-02-16', location: 'UBS Jardim das Flores' },
  { id: 'app-alice-8', childId: 'child-alice', doseScheduleId: 'penta-2', appliedDate: '2026-03-13', location: 'UBS Jardim das Flores' },
  { id: 'app-alice-9', childId: 'child-alice', doseScheduleId: 'vip-2', appliedDate: '2026-03-13', location: 'UBS Jardim das Flores' },
  { id: 'app-alice-10', childId: 'child-alice', doseScheduleId: 'pneumo10-2', appliedDate: '2026-03-13', location: 'UBS Jardim das Flores' },
  { id: 'app-alice-11', childId: 'child-alice', doseScheduleId: 'rotavirus-2', appliedDate: '2026-03-13', location: 'UBS Jardim das Flores' },
  { id: 'app-alice-12', childId: 'child-alice', doseScheduleId: 'meningo-c-2', appliedDate: '2026-04-15', location: 'UBS Jardim das Flores' },
  { id: 'app-alice-13', childId: 'child-alice', doseScheduleId: 'penta-3', appliedDate: '2026-05-20', location: 'UBS Jardim das Flores' },
  { id: 'app-alice-14', childId: 'child-alice', doseScheduleId: 'vip-3', appliedDate: '2026-05-20', location: 'UBS Jardim das Flores' },

  // ---- Bento (2a6m): tudo até 12 meses em dia, mas a Tetra Viral dos 15 meses ficou pendente ----
  { id: 'app-bento-1', childId: 'child-bento', doseScheduleId: 'bcg-dose-unica', appliedDate: '2023-12-03', location: 'Hospital Santa Marta' },
  { id: 'app-bento-2', childId: 'child-bento', doseScheduleId: 'hepb-dose-ao-nascer', appliedDate: '2023-12-03', location: 'Hospital Santa Marta' },
  { id: 'app-bento-3', childId: 'child-bento', doseScheduleId: 'penta-1', appliedDate: '2024-02-05', location: 'UBS Vila Nova' },
  { id: 'app-bento-4', childId: 'child-bento', doseScheduleId: 'vip-1', appliedDate: '2024-02-05', location: 'UBS Vila Nova' },
  { id: 'app-bento-5', childId: 'child-bento', doseScheduleId: 'pneumo10-1', appliedDate: '2024-02-05', location: 'UBS Vila Nova' },
  { id: 'app-bento-6', childId: 'child-bento', doseScheduleId: 'rotavirus-1', appliedDate: '2024-02-05', location: 'UBS Vila Nova' },
  { id: 'app-bento-7', childId: 'child-bento', doseScheduleId: 'meningo-c-1', appliedDate: '2024-03-10', location: 'UBS Vila Nova' },
  { id: 'app-bento-8', childId: 'child-bento', doseScheduleId: 'penta-2', appliedDate: '2024-04-08', location: 'UBS Vila Nova' },
  { id: 'app-bento-9', childId: 'child-bento', doseScheduleId: 'vip-2', appliedDate: '2024-04-08', location: 'UBS Vila Nova' },
  { id: 'app-bento-10', childId: 'child-bento', doseScheduleId: 'pneumo10-2', appliedDate: '2024-04-08', location: 'UBS Vila Nova' },
  { id: 'app-bento-11', childId: 'child-bento', doseScheduleId: 'rotavirus-2', appliedDate: '2024-04-08', location: 'UBS Vila Nova' },
  { id: 'app-bento-12', childId: 'child-bento', doseScheduleId: 'meningo-c-2', appliedDate: '2024-05-12', location: 'UBS Vila Nova' },
  { id: 'app-bento-13', childId: 'child-bento', doseScheduleId: 'penta-3', appliedDate: '2024-06-09', location: 'UBS Vila Nova' },
  { id: 'app-bento-14', childId: 'child-bento', doseScheduleId: 'vip-3', appliedDate: '2024-06-09', location: 'UBS Vila Nova' },
  { id: 'app-bento-15', childId: 'child-bento', doseScheduleId: 'febre-amarela-1', appliedDate: '2024-09-15', location: 'UBS Vila Nova' },
  { id: 'app-bento-16', childId: 'child-bento', doseScheduleId: 'pneumo10-reforco', appliedDate: '2024-12-04', location: 'UBS Vila Nova' },
  { id: 'app-bento-17', childId: 'child-bento', doseScheduleId: 'meningo-c-reforco', appliedDate: '2024-12-04', location: 'UBS Vila Nova' },
  { id: 'app-bento-18', childId: 'child-bento', doseScheduleId: 'triplice-viral-1', appliedDate: '2024-12-04', location: 'UBS Vila Nova' },
  { id: 'app-bento-19', childId: 'child-bento', doseScheduleId: 'dtp-reforco-1', appliedDate: '2025-03-02', location: 'UBS Vila Nova' },
  { id: 'app-bento-20', childId: 'child-bento', doseScheduleId: 'vip-reforco', appliedDate: '2025-03-02', location: 'UBS Vila Nova' },
  { id: 'app-bento-21', childId: 'child-bento', doseScheduleId: 'hepa-dose-unica', appliedDate: '2025-03-02', location: 'UBS Vila Nova' },
  // tetra-viral-1 (15 meses) -> NÃO aplicada de propósito (cenário 2: pendência vencida)

  // ---- Clara (5a2m): tudo em dia até os 4 anos, exceto o 2º reforço de DTP ----
  { id: 'app-clara-1', childId: 'child-clara', doseScheduleId: 'bcg-dose-unica', appliedDate: '2021-03-23', location: 'Hospital São Camilo' },
  { id: 'app-clara-2', childId: 'child-clara', doseScheduleId: 'hepb-dose-ao-nascer', appliedDate: '2021-03-23', location: 'Hospital São Camilo' },
  { id: 'app-clara-3', childId: 'child-clara', doseScheduleId: 'penta-1', appliedDate: '2021-05-25', location: 'UBS Centro' },
  { id: 'app-clara-4', childId: 'child-clara', doseScheduleId: 'vip-1', appliedDate: '2021-05-25', location: 'UBS Centro' },
  { id: 'app-clara-5', childId: 'child-clara', doseScheduleId: 'pneumo10-1', appliedDate: '2021-05-25', location: 'UBS Centro' },
  { id: 'app-clara-6', childId: 'child-clara', doseScheduleId: 'rotavirus-1', appliedDate: '2021-05-25', location: 'UBS Centro' },
  { id: 'app-clara-7', childId: 'child-clara', doseScheduleId: 'meningo-c-1', appliedDate: '2021-06-28', location: 'UBS Centro' },
  { id: 'app-clara-8', childId: 'child-clara', doseScheduleId: 'penta-2', appliedDate: '2021-07-26', location: 'UBS Centro' },
  { id: 'app-clara-9', childId: 'child-clara', doseScheduleId: 'vip-2', appliedDate: '2021-07-26', location: 'UBS Centro' },
  { id: 'app-clara-10', childId: 'child-clara', doseScheduleId: 'pneumo10-2', appliedDate: '2021-07-26', location: 'UBS Centro' },
  { id: 'app-clara-11', childId: 'child-clara', doseScheduleId: 'rotavirus-2', appliedDate: '2021-07-26', location: 'UBS Centro' },
  { id: 'app-clara-12', childId: 'child-clara', doseScheduleId: 'meningo-c-2', appliedDate: '2021-08-30', location: 'UBS Centro' },
  { id: 'app-clara-13', childId: 'child-clara', doseScheduleId: 'penta-3', appliedDate: '2021-09-27', location: 'UBS Centro' },
  { id: 'app-clara-14', childId: 'child-clara', doseScheduleId: 'vip-3', appliedDate: '2021-09-27', location: 'UBS Centro' },
  { id: 'app-clara-15', childId: 'child-clara', doseScheduleId: 'febre-amarela-1', appliedDate: '2021-12-28', location: 'UBS Centro' },
  { id: 'app-clara-16', childId: 'child-clara', doseScheduleId: 'pneumo10-reforco', appliedDate: '2022-03-25', location: 'UBS Centro' },
  { id: 'app-clara-17', childId: 'child-clara', doseScheduleId: 'meningo-c-reforco', appliedDate: '2022-03-25', location: 'UBS Centro' },
  { id: 'app-clara-18', childId: 'child-clara', doseScheduleId: 'triplice-viral-1', appliedDate: '2022-03-25', location: 'UBS Centro' },
  { id: 'app-clara-19', childId: 'child-clara', doseScheduleId: 'dtp-reforco-1', appliedDate: '2022-06-20', location: 'UBS Centro' },
  { id: 'app-clara-20', childId: 'child-clara', doseScheduleId: 'vip-reforco', appliedDate: '2022-06-20', location: 'UBS Centro' },
  { id: 'app-clara-21', childId: 'child-clara', doseScheduleId: 'hepa-dose-unica', appliedDate: '2022-06-20', location: 'UBS Centro' },
  { id: 'app-clara-22', childId: 'child-clara', doseScheduleId: 'tetra-viral-1', appliedDate: '2022-06-20', location: 'UBS Centro' },
  { id: 'app-clara-23', childId: 'child-clara', doseScheduleId: 'febre-amarela-reforco', appliedDate: '2025-04-10', location: 'UBS Centro' },
  { id: 'app-clara-24', childId: 'child-clara', doseScheduleId: 'varicela-reforco', appliedDate: '2025-04-10', location: 'UBS Centro' }
  // dtp-reforco-2 (48 meses) -> NÃO aplicada de propósito (cenário 2)
];
