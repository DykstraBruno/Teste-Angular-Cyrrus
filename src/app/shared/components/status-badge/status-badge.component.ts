import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { checkmarkCircle, timeOutline, alertCircle } from 'ionicons/icons';
import { DoseStatus } from '../../../core/models/vaccine.model';

const STATUS_CONFIG: Record<DoseStatus, { label: string; icon: string; cssClass: string }> = {
  aplicada: { label: 'Aplicada', icon: 'checkmark-circle', cssClass: 'vk-status--aplicada' },
  pendente: { label: 'Pendente', icon: 'time-outline', cssClass: 'vk-status--pendente' },
  atrasada: { label: 'Atrasada', icon: 'alert-circle', cssClass: 'vk-status--atrasada' }
};

@Component({
  selector: 'app-status-badge',
  standalone: true,
  imports: [CommonModule, IonIcon],
  templateUrl: './status-badge.component.html',
  styleUrl: './status-badge.component.scss'
})
export class StatusBadgeComponent {
  @Input({ required: true }) status!: DoseStatus;

  constructor() {
    addIcons({ checkmarkCircle, timeOutline, alertCircle });
  }

  get config() {
    return STATUS_CONFIG[this.status];
  }
}
