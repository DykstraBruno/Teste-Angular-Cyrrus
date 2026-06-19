import { Injectable } from '@angular/core';
import { CAMPAIGNS } from '../data/campaigns.data';
import { Campaign } from '../models/campaign.model';
import { Child } from '../models/child.model';

@Injectable({ providedIn: 'root' })
export class CampaignsService {
  private readonly campaigns: Campaign[] = CAMPAIGNS;

  getAll(): Campaign[] {
    return this.campaigns;
  }

  getById(id: string): Campaign | undefined {
    return this.campaigns.find((c) => c.id === id);
  }

  isActive(campaign: Campaign): boolean {
    const today = new Date().toISOString().slice(0, 10);
    return campaign.startDate <= today && today <= campaign.endDate;
  }

  getActiveCampaigns(): Campaign[] {
    return this.campaigns.filter((c) => this.isActive(c));
  }

  /** Campanhas cujo público-alvo (faixa etária) inclui a criança informada. */
  getCampaignsForChild(child: Child, ageInMonths: number): Campaign[] {
    return this.campaigns.filter(
      (c) => ageInMonths >= c.minAgeMonths && ageInMonths <= c.maxAgeMonths
    );
  }
}
