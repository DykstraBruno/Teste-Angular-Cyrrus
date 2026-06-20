import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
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
import {
  alertCircleOutline,
  documentTextOutline,
  chevronForwardOutline,
  megaphoneOutline
} from 'ionicons/icons';
import { ChildrenService } from '../../../../core/services/children.service';
import { VaccineScheduleService } from '../../../../core/services/vaccine-schedule.service';
import { CampaignsService } from '../../../../core/services/campaigns.service';
import { Child } from '../../../../core/models/child.model';
import { ChildDoseView } from '../../../../core/models/vaccine.model';
import { ProgressRingComponent } from '../../../../shared/components/progress-ring/progress-ring.component';
import { StatusBadgeComponent } from '../../../../shared/components/status-badge/status-badge.component';

@Component({
  selector: 'app-child-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    IonHeader,
    IonToolbar,
    IonButtons,
    IonBackButton,
    IonTitle,
    IonContent,
    IonIcon,
    ProgressRingComponent,
    StatusBadgeComponent
  ],
  templateUrl: './child-dashboard.page.html',
  styleUrl: './child-dashboard.page.scss'
})
export class ChildDashboardPage {
  readonly child = signal<Child | undefined>(undefined);
  readonly ageLabel = signal('');
  readonly summary = signal({ total: 0, aplicada: 0, pendente: 0, atrasada: 0 });
  readonly overdueDoses = signal<ChildDoseView[]>([]);
  readonly upcomingDoses = signal<ChildDoseView[]>([]);
  readonly activeCampaignsCount = signal(0);

  readonly percentComplete = computed(() => {
    const s = this.summary();
    return s.total > 0 ? (s.aplicada / s.total) * 100 : 0;
  });

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly childrenService: ChildrenService,
    private readonly vaccineScheduleService: VaccineScheduleService,
    private readonly campaignsService: CampaignsService
  ) {
    addIcons({ alertCircleOutline, documentTextOutline, chevronForwardOutline, megaphoneOutline });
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
    this.childrenService.setActiveChild(child.id);
    this.ageLabel.set(this.childrenService.getAgeLabel(child));
    this.summary.set(this.vaccineScheduleService.getChildSummary(child));

    const views = this.vaccineScheduleService.getChildDoseViews(child);
    this.overdueDoses.set(views.filter((v) => v.status === 'atrasada'));
    this.upcomingDoses.set(views.filter((v) => v.status === 'pendente').slice(0, 3));

    const ageInMonths = this.childrenService.getAgeInMonths(child);
    this.activeCampaignsCount.set(
      this.campaignsService
        .getCampaignsForChild(child, ageInMonths)
        .filter((c) => this.campaignsService.isActive(c)).length
    );
  }

  openVaccine(doseScheduleId: string): void {
    const child = this.child();
    if (!child) return;
    this.router.navigate(['/criancas', child.id, 'vacina', doseScheduleId]);
  }
}
