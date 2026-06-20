import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonIcon,
  IonFab,
  IonFabButton
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { addOutline, chevronForwardOutline } from 'ionicons/icons';
import { ChildrenService } from '../../../../core/services/children.service';
import { VaccineScheduleService } from '../../../../core/services/vaccine-schedule.service';
import { ProgressRingComponent } from '../../../../shared/components/progress-ring/progress-ring.component';

interface ChildCardData {
  id: string;
  name: string;
  ageLabel: string;
  avatarColor: string;
  avatarEmoji: string;
  percentComplete: number;
  hasOverdue: boolean;
  overdueCount: number;
}

@Component({
  selector: 'app-children-list',
  standalone: true,
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonIcon,
    IonFab,
    IonFabButton,
    ProgressRingComponent
  ],
  templateUrl: './children-list.page.html',
  styleUrl: './children-list.page.scss'
})
export class ChildrenListPage {
  private readonly cardsSignal = signal<ChildCardData[]>([]);
  readonly cards = computed(() => this.cardsSignal());

  constructor(
    private readonly childrenService: ChildrenService,
    private readonly vaccineScheduleService: VaccineScheduleService,
    private readonly router: Router
  ) {
    addIcons({ addOutline, chevronForwardOutline });
    this.loadCards();
  }

  private loadCards(): void {
    const cards = this.childrenService.getAll().map((child) => {
      const summary = this.vaccineScheduleService.getChildSummary(child);
      const percentComplete = summary.total > 0 ? (summary.aplicada / summary.total) * 100 : 0;

      return {
        id: child.id,
        name: child.name,
        ageLabel: this.childrenService.getAgeLabel(child),
        avatarColor: child.avatarColor,
        avatarEmoji: child.avatarEmoji,
        percentComplete,
        hasOverdue: summary.atrasada > 0,
        overdueCount: summary.atrasada
      };
    });
    this.cardsSignal.set(cards);
  }

  openChild(id: string): void {
    this.childrenService.setActiveChild(id);
    this.router.navigate(['/criancas', id]);
  }

  goToNewChild(): void {
    this.router.navigate(['/criancas/nova']);
  }
}
