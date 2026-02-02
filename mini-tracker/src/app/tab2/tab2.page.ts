import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
} from '@ionic/angular/standalone';

import { ActivityService, ActivityDto } from '../services/activity.service';
import { TaskService } from '../services/task.service';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButton,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
  ],
})
export class Tab2Page {
  activity: ActivityDto | null = null;
  loading = false;
  errorMsg = '';

  constructor(
    private activityService: ActivityService,
    private taskService: TaskService
  ) {}

  loadActivity() {
    this.loading = true;
    this.errorMsg = '';

    this.activityService.getActivityOfTheDay().subscribe({
      next: (a) => {
        this.activity = a;
        this.loading = false;
      },
      error: (err) => {
      console.error('Activity load failed:', err);
      this.loading = false;

      const msg =
      err?.error?.error ||
      err?.message ||
      err?.statusText ||
      JSON.stringify(err);

    this.errorMsg = `Nepodařilo se načíst aktivitu: ${msg}`;
    },
    });
  }

  addDailyActivityToTasks() {
    if (!this.activity) return;

    const title = `Aktivita dne: ${this.activity.activity}`;
    this.taskService.addTask(title);
  }
}
