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
import { calendarOutline, locationOutline, peopleOutline, megaphoneOutline } from 'ionicons/icons';
import { CampaignsService } from '../../../../core/services/campaigns.service';
import { Campaign } from '../../../../core/models/campaign.model';

@Component({
  selector: 'app-campaign-detail',
  standalone: true,
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonButtons,
    IonBackButton,
    IonTitle,
    IonContent,
    IonIcon
  ],
  templateUrl: './campaign-detail.page.html',
  styleUrl: './campaign-detail.page.scss'
})
export class CampaignDetailPage {
  readonly campaign = signal<Campaign | undefined>(undefined);
  readonly isActive = signal(false);

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly campaignsService: CampaignsService
  ) {
    addIcons({ calendarOutline, locationOutline, peopleOutline, megaphoneOutline });
    this.load();
  }

  private load(): void {
    const id = this.route.snapshot.paramMap.get('id');
    const campaign = id ? this.campaignsService.getById(id) : undefined;

    if (!campaign) {
      this.router.navigate(['/campanhas']);
      return;
    }

    this.campaign.set(campaign);
    this.isActive.set(this.campaignsService.isActive(campaign));
  }
}
