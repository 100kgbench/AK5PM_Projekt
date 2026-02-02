import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';


import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
} from '@ionic/angular/standalone';

import { SettingsService } from '../services/settings.service';
import { TaskService } from '../services/task.service';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,

    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonItem,
    IonLabel,
    IonInput,
    IonButton,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
  ],
})
export class Tab3Page {
  userName = '';
  loading = false;

  constructor(
  private settings: SettingsService,
  public taskService: TaskService,
  private auth: AuthService,
  private router: Router
) {}


  async ionViewWillEnter() {
    
    this.userName = await this.settings.getUserName();
  }

  async saveName() {
    this.loading = true;
    await this.settings.setUserName(this.userName);
    this.loading = false;
  }

  async clearAll() {
    this.loading = true;
    await this.settings.clearUserName();
    await this.taskService.clearAllTasks();
    this.userName = '';
    this.loading = false;
  }
  oldPin = '';
  newPin = '';
  newPin2 = '';
  pinMsg = '';

  async changePin() {
  this.pinMsg = '';
  if (this.newPin !== this.newPin2) {
    this.pinMsg = 'Nové PINy se neshodují.';
    return;
  }

  const ok = await this.auth.changePin(this.oldPin, this.newPin);
  this.pinMsg = ok ? 'PIN změněn.' : 'Špatný starý PIN.';
  this.oldPin = '';
  this.newPin = '';
  this.newPin2 = '';
}

async logout() {
  this.auth.logout();
  await this.router.navigateByUrl('/auth');
}
}
