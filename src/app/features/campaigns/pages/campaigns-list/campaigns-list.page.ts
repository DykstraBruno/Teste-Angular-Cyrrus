import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { megaphoneOutline, calendarOutline, chevronForwardOutline } from 'ionicons/icons';
import { CampaignsService } from '../../../../core/services/campaigns.service';
import { Campaign } from '../../../../core/models/campaign.model';

interface CampaignCard extends Campaign {
  active: boolean;
}

@Component({
  selector: 'app-campaigns-list',
  standalone: true,
  imports: [CommonModule, IonHeader, IonToolbar, IonTitle, IonContent, IonIcon],
  templateUrl: './campaigns-list.page.html',
  styleUrl: './campaigns-list.page.scss'
})
export class CampaignsListPage {
  readonly campaigns = signal<CampaignCard[]>([]);

  constructor(
    private readonly campaignsService: CampaignsService,
    private readonly router: Router
  ) {
    addIcons({ megaphoneOutline, calendarOutline, chevronForwardOutline });
    this.load();
  }

  private load(): void {
    const cards = this.campaignsService
      .getAll()
      .map((c) => ({ ...c, active: this.campaignsService.isActive(c) }))
      .sort((a, b) => Number(b.active) - Number(a.active) || a.startDate.localeCompare(b.startDate));
    this.campaigns.set(cards);
  }

  openCampaign(id: string): void {
    this.router.navigate(['/campanhas', id]);
  }
}
