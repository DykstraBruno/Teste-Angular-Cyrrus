import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonTitle,
  IonContent,
  IonItem,
  IonLabel,
  IonInput,
  IonSelect,
  IonSelectOption,
  IonButton
} from '@ionic/angular/standalone';
import { ChildrenService } from '../../../../core/services/children.service';
import { Child, ChildSex } from '../../../../core/models/child.model';

const AVATAR_OPTIONS: { emoji: string; color: string }[] = [
  { emoji: '👶', color: '#FEC868' },
  { emoji: '🧒', color: '#ABC270' },
  { emoji: '👧', color: '#FDA769' },
  { emoji: '👦', color: '#ABC270' }
];

@Component({
  selector: 'app-child-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    IonHeader,
    IonToolbar,
    IonButtons,
    IonBackButton,
    IonTitle,
    IonContent,
    IonItem,
    IonLabel,
    IonInput,
    IonSelect,
    IonSelectOption,
    IonButton
  ],
  templateUrl: './child-form.page.html',
  styleUrl: './child-form.page.scss'
})
export class ChildFormPage {
  readonly form: ReturnType<FormBuilder['group']>;

  constructor(
    private readonly fb: FormBuilder,
    private readonly childrenService: ChildrenService,
    private readonly router: Router
  ) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      birthDate: ['', Validators.required],
      sex: ['F' as ChildSex, Validators.required]
    });
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    const avatar = AVATAR_OPTIONS[Math.floor(Math.random() * AVATAR_OPTIONS.length)];

    const newChild: Child = {
      id: 'child-' + Date.now(),
      name: value.name!.trim(),
      birthDate: value.birthDate!,
      sex: value.sex as ChildSex,
      avatarColor: avatar.color,
      avatarEmoji: avatar.emoji
    };

    this.childrenService.addChild(newChild);
    this.router.navigate(['/criancas', newChild.id]);
  }
}
