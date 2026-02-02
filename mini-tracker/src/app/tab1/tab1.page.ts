import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SettingsService } from '../services/settings.service';


import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonItem,
  IonInput,
  IonButton,
  IonList,
  IonCheckbox,
  IonLabel,
} from '@ionic/angular/standalone';

import { TaskService } from '../services/task.service';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,

    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonItem,
    IonInput,
    IonButton,
    IonList,
    IonCheckbox,
    IonLabel,
  ],
})
export class Tab1Page {
  newTaskTitle = '';

  constructor(
  public taskService: TaskService,
  private settings: SettingsService
) {}


  userName = '';

  async ionViewWillEnter() {
  this.userName = await this.settings.getUserName();
  }

  addTask() {
    this.taskService.addTask(this.newTaskTitle);
    this.newTaskTitle = '';
  }

  onTaskChanged() {
    void this.taskService.saveTasks();
  }

  complete(taskId: number) {
  this.taskService.completeTask(taskId);
  }
}
