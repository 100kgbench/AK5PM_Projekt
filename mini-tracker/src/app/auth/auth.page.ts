import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import {
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
  IonText,
} from '@ionic/angular/standalone';

import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-auth',
  standalone: true,
  templateUrl: './auth.page.html',
  styleUrls: ['./auth.page.scss'],
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonItem,
    IonLabel,
    IonInput,
    IonButton,
    IonText,
  ],
})
export class AuthPage {
  mode: 'login' | 'register' = 'login';
  pin = '';
  pin2 = '';
  message = '';
  loading = false;
  hasPin = false;

  constructor(private auth: AuthService, private router: Router) {}

  async ionViewWillEnter() {
    this.hasPin = await this.auth.hasPin();
    this.mode = this.hasPin ? 'login' : 'register';
    this.pin = '';
    this.pin2 = '';
    this.message = '';
  }

  switchMode() {
    this.message = '';
    this.pin = '';
    this.pin2 = '';
    this.mode = this.mode === 'login' ? 'register' : 'login';
  }

  async submit() {
    this.loading = true;
    this.message = '';

    try {
      if (this.mode === 'register') {
        if (this.pin !== this.pin2) {
          this.message = 'PINy se neshodují.';
          return;
        }
        await this.auth.registerPin(this.pin);
        await this.router.navigateByUrl('/tabs/tab1');
        return;
      }

      const ok = await this.auth.login(this.pin);
      if (!ok) {
        this.message = 'Špatný PIN.';
        return;
      }
      await this.router.navigateByUrl('/tabs/tab1');
    } catch (e: any) {
      this.message = e?.message ?? 'Něco se pokazilo.';
    } finally {
      this.loading = false;
    }
  }
}
