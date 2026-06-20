import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonTitle,
  IonContent,
  IonSegment,
  IonSegmentButton,
  IonLabel,
  IonIcon
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { chevronForwardOutline } from 'ionicons/icons';
import { ChildrenService } from '../../../../core/services/children.service';
import { VaccineScheduleService } from '../../../../core/services/vaccine-schedule.service';
import { Child } from '../../../../core/models/child.model';
import { ChildDoseView, DoseStatus } from '../../../../core/models/vaccine.model';
import { StatusBadgeComponent } from '../../../../shared/components/status-badge/status-badge.component';

type FilterValue = 'todas' | DoseStatus;

@Component({
  selector: 'app-vaccine-history',
  standalone: true,
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonButtons,
    IonBackButton,
    IonTitle,
    IonContent,
    IonSegment,
    IonSegmentButton,
    IonLabel,
    IonIcon,
    StatusBadgeComponent
  ],
  templateUrl: './vaccine-history.page.html',
  styleUrl: './vaccine-history.page.scss'
})
export class VaccineHistoryPage {
  readonly child = signal<Child | undefined>(undefined);
  readonly allDoses = signal<ChildDoseView[]>([]);
  readonly filter = signal<FilterValue>('todas');

  readonly filteredDoses = computed(() => {
    const f = this.filter();
    const doses = this.allDoses();
    return f === 'todas' ? doses : doses.filter((d) => d.status === f);
  });

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly childrenService: ChildrenService,
    private readonly vaccineScheduleService: VaccineScheduleService
  ) {
    addIcons({ chevronForwardOutline });
    this.load();
  }

  private load(): void {
    const id = this.route.snapshot.paramMap.get('id');
    const child = id ? this.childrenService.getById(id) : undefined;

    if (!child) {
      this.router.navigate(['/criancas']);
      return;
    }

    this.child.set(child);
    this.allDoses.set(this.vaccineScheduleService.getChildDoseViews(child));
  }

  onFilterChange(value: string | number | undefined): void {
    this.filter.set((value as FilterValue) ?? 'todas');
  }

  openVaccine(doseScheduleId: string): void {
    const child = this.child();
    if (!child) return;
    this.router.navigate(['/criancas', child.id, 'vacina', doseScheduleId]);
  }
}
