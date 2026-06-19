export type ChildSex = 'F' | 'M';

export interface Child {
  id: string;
  name: string;
  birthDate: string; // ISO date (YYYY-MM-DD)
  sex: ChildSex;
  avatarColor: string; // hex, usado no avatar/identidade visual do card
  avatarEmoji: string; // emoji simples para diferenciar visualmente sem precisar de upload de foto
}
