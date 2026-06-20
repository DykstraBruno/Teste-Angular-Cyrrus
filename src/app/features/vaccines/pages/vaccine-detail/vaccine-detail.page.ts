import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonTitle,
  IonContent,
  IonIcon
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { calendarOutline, locationOutline, medicalOutline, shieldCheckmarkOutline } from 'ionicons/icons';
import { ChildrenService } from '../../../../core/services/children.service';
import { VaccineScheduleService } from '../../../../core/services/vaccine-schedule.service';
import { Child } from '../../../../core/models/child.model';
import { ChildDoseView } from '../../../../core/models/vaccine.model';
import { StatusBadgeComponent } from '../../../../shared/components/status-badge/status-badge.component';

@Component({
  selector: 'app-vaccine-detail',
  standalone: true,
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonButtons,
    IonBackButton,
    IonTitle,
    IonContent,
    IonIcon,
    StatusBadgeComponent
  ],
  templateUrl: './vaccine-detail.page.html',
  styleUrl: './vaccine-detail.page.scss'
})
export class VaccineDetailPage {
  readonly child = signal<Child | undefined>(undefined);
  readonly doseView = signal<ChildDoseView | undefined>(undefined);

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly childrenService: ChildrenService,
    private readonly vaccineScheduleService: VaccineScheduleService
  ) {
    addIcons({ calendarOutline, locationOutline, medicalOutline, shieldCheckmarkOutline });
    this.load();
  }

  private load(): void {
    const childId = this.route.snapshot.paramMap.get('id');
    const doseId = this.route.snapshot.paramMap.get('doseId');
    const child = childId ? this.childrenService.getById(childId) : undefined;

    if (!child || !doseId) {
      this.router.navigate(['/criancas']);
      return;
    }

    this.child.set(child);
    const views = this.vaccineScheduleService.getChildDoseViews(child);
    const view = views.find((v) => v.doseSchedule.id === doseId);

    if (!view) {
      this.router.navigate(['/criancas', child.id]);
      return;
    }

    this.doseView.set(view);
  }
}
