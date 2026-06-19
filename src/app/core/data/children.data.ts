import { Child } from '../models/child.model';

/**
 * Crianças de exemplo, propositalmente com idades e situações vacinais distintas
 * para cobrir os cenários do desafio:
 * - Alice (7 meses): vacinas em dia, mas com uma pendência futura próxima.
 * - Bento (2 anos e meio): tem uma dose atrasada (cenário 2).
 * - Clara (5 anos): calendário praticamente completo, só falta o reforço dos 4 anos
 *   (também atrasado, reforçando o cenário 2 numa fase diferente).
 */
export const CHILDREN: Child[] = [
  {
    id: 'child-alice',
    name: 'Alice Ferreira',
    birthDate: '2025-11-10',
    sex: 'F',
    avatarColor: '#FEC868',
    avatarEmoji: '👶'
  },
  {
    id: 'child-bento',
    name: 'Bento Ferreira',
    birthDate: '2023-12-02',
    sex: 'M',
    avatarColor: '#ABC270',
    avatarEmoji: '🧒'
  },
  {
    id: 'child-clara',
    name: 'Clara Souza',
    birthDate: '2021-03-22',
    sex: 'F',
    avatarColor: '#FDA769',
    avatarEmoji: '👧'
  }
];
