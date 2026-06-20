import { Component, Input, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Anel de progresso SVG que mostra visualmente quanto da carteira de vacinação
 * está completa. É o elemento de assinatura visual do app: aparece no card de
 * cada criança e no dashboard, dando uma leitura imediata da situação vacinal.
 */
@Component({
  selector: 'app-progress-ring',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './progress-ring.component.html',
  styleUrl: './progress-ring.component.scss'
})
export class ProgressRingComponent {
  @Input({ required: true }) set percent(value: number) {
    this._percent.set(Math.max(0, Math.min(100, value)));
  }
  @Input() size = 64;
  @Input() strokeWidth = 7;
  @Input() hasAlert = false; // true quando há doses atrasadas, pinta o anel residual em laranja

  private readonly _percent = signal(0);

  readonly radius = computed(() => this.size / 2 - this.strokeWidth);
  readonly circumference = computed(() => 2 * Math.PI * this.radius());
  readonly dashOffset = computed(() => this.circumference() * (1 - this._percent() / 100));
  readonly displayPercent = computed(() => Math.round(this._percent()));
}
