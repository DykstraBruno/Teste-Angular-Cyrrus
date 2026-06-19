import { Injectable, signal } from '@angular/core';
import { CHILDREN } from '../data/children.data';
import { Child } from '../models/child.model';

/**
 * Gerencia a lista de crianças e qual está "ativa" (selecionada) no momento.
 * Usa signals (mais simples que NgRx para o escopo deste app).
 */
@Injectable({ providedIn: 'root' })
export class ChildrenService {
  private readonly children = signal<Child[]>(CHILDREN);
  private readonly activeChildId = signal<string | null>(CHILDREN[0]?.id ?? null);

  readonly children$ = this.children.asReadonly();
  readonly activeChildId$ = this.activeChildId.asReadonly();

  getAll(): Child[] {
    return this.children();
  }

  getById(id: string): Child | undefined {
    return this.children().find((c) => c.id === id);
  }

  getActiveChild(): Child | undefined {
    const id = this.activeChildId();
    return id ? this.getById(id) : undefined;
  }

  setActiveChild(id: string): void {
    this.activeChildId.set(id);
  }

  addChild(child: Child): void {
    this.children.update((list) => [...list, child]);
  }

  /** Calcula a idade atual em meses completos, a partir da data de nascimento. */
  getAgeInMonths(child: Child): number {
    const today = new Date();
    const birth = new Date(child.birthDate);
    let months = (today.getFullYear() - birth.getFullYear()) * 12 + (today.getMonth() - birth.getMonth());
    if (today.getDate() < birth.getDate()) {
      months -= 1;
    }
    return Math.max(months, 0);
  }

  /** Retorna a idade formatada de forma legível, ex: "2 anos e 6 meses" ou "7 meses". */
  getAgeLabel(child: Child): string {
    const months = this.getAgeInMonths(child);
    const years = Math.floor(months / 12);
    const remainingMonths = months % 12;

    if (years === 0) {
      return `${remainingMonths} ${remainingMonths === 1 ? 'mês' : 'meses'}`;
    }
    if (remainingMonths === 0) {
      return `${years} ${years === 1 ? 'ano' : 'anos'}`;
    }
    return `${years} ${years === 1 ? 'ano' : 'anos'} e ${remainingMonths} ${remainingMonths === 1 ? 'mês' : 'meses'}`;
  }
}
