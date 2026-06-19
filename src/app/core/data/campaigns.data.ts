import { Campaign } from '../models/campaign.model';

/**
 * Campanhas de vacinação. Datas pensadas em torno de "hoje" (19/06/2026) para
 * garantir que pelo menos uma campanha esteja ativa no momento de uso (cenário 3).
 */
export const CAMPAIGNS: Campaign[] = [
  {
    id: 'campaign-multivacinacao-2026',
    title: 'Campanha Nacional de Multivacinação',
    description:
      'Atualize a caderneta de vacinação dos seus filhos. Postos de saúde com horário estendido para todas as vacinas do calendário infantil em atraso.',
    targetAudience: 'Crianças de 0 a 5 anos com vacinas em atraso',
    minAgeMonths: 0,
    maxAgeMonths: 60,
    startDate: '2026-06-01',
    endDate: '2026-07-31',
    vaccineIds: ['penta', 'vip-vop', 'pneumo10', 'triplice-viral', 'tetra-viral', 'dtp'],
    locations: ['UBS Jardim das Flores', 'UBS Vila Nova', 'UBS Centro', 'UBS Santa Marta']
  },
  {
    id: 'campaign-influenza-2026',
    title: 'Campanha de Vacinação contra a Influenza',
    description:
      'Proteja as crianças contra a gripe antes do inverno. Dose única anual recomendada para crianças de 6 meses a 5 anos.',
    targetAudience: 'Crianças de 6 meses a 5 anos',
    minAgeMonths: 6,
    maxAgeMonths: 60,
    startDate: '2026-05-15',
    endDate: '2026-06-30',
    vaccineIds: [],
    locations: ['UBS Jardim das Flores', 'UBS Vila Nova', 'UBS Centro']
  },
  {
    id: 'campaign-febre-amarela-2026',
    title: 'Reforço de Febre Amarela',
    description:
      'Ação especial de reforço para crianças que ainda não tomaram ou estão com a dose de febre amarela atrasada.',
    targetAudience: 'Crianças a partir de 9 meses',
    minAgeMonths: 9,
    maxAgeMonths: 144,
    startDate: '2026-08-01',
    endDate: '2026-08-31',
    vaccineIds: ['febre-amarela'],
    locations: ['UBS Centro']
  }
];
