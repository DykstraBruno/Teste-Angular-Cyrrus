import { Injectable } from '@angular/core';
import { VACCINES, DOSE_SCHEDULES } from '../data/vaccine-schedule.data';
import { CHILD_DOSE_APPLICATIONS } from '../data/child-dose-applications.data';
import { ChildDoseApplication, ChildDoseView, DoseStatus } from '../models/vaccine.model';
import { Child } from '../models/child.model';

/**
 * Centraliza a regra de negócio de status vacinal:
 * para cada dose prevista no calendário, compara a data prevista (nascimento + idade)
 * com a data de aplicação (se houver) e a data de hoje, derivando o status.
 *
 * Nenhum status é armazenado: ele é sempre recalculado, evitando inconsistência
 * entre o dado salvo e a regra de negócio.
 */
@Injectable({ providedIn: 'root' })
export class VaccineScheduleService {
  private readonly applications: ChildDoseApplication[] = CHILD_DOSE_APPLICATIONS;

  /** Retorna a carteira de vacinação completa (todas as doses do calendário) para uma criança. */
  getChildDoseViews(child: Child): ChildDoseView[] {
    const birthDate = new Date(child.birthDate);

    return DOSE_SCHEDULES.map((doseSchedule) => {
      const vaccine = VACCINES.find((v) => v.id === doseSchedule.vaccineId)!;
      const expectedDate = this.addMonths(birthDate, doseSchedule.ageInMonths);
      const application =
        this.applications.find(
          (a) => a.childId === child.id && a.doseScheduleId === doseSchedule.id
        ) ?? null;

      const status = this.computeStatus(expectedDate, application);

      return {
        doseSchedule,
        vaccine,
        application,
        status,
        expectedDate: expectedDate.toISOString().slice(0, 10)
      };
    }).sort((a, b) => a.expectedDate.localeCompare(b.expectedDate));
  }

  /** Resumo numérico da situação vacinal de uma criança (usado em cards/dashboards). */
  getChildSummary(child: Child): { total: number; aplicada: number; pendente: number; atrasada: number } {
    const views = this.getChildDoseViews(child);
    return {
      total: views.length,
      aplicada: views.filter((v) => v.status === 'aplicada').length,
      pendente: views.filter((v) => v.status === 'pendente').length,
      atrasada: views.filter((v) => v.status === 'atrasada').length
    };
  }

  private computeStatus(expectedDate: Date, application: ChildDoseApplication | null): DoseStatus {
    if (application) {
      return 'aplicada';
    }
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return expectedDate.getTime() <= today.getTime() ? 'atrasada' : 'pendente';
  }

  private addMonths(date: Date, months: number): Date {
    const result = new Date(date);
    result.setMonth(result.getMonth() + months);
    return result;
  }
}
