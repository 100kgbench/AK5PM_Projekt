import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { HttpClient } from '@angular/common/http';

import { Task } from '../models/task.model';

type ApiTodo = {
  id: number;
  title: string;
  completed: boolean;
};

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  tasks: Task[] = [];
  private readonly storageKey = 'tasks';

  constructor(private http: HttpClient) {
    
    this.loadTasks();
  }

  async loadTasks() {
    const { value } = await Preferences.get({ key: this.storageKey });
    this.tasks = value ? (JSON.parse(value) as Task[]) : [];
  }

  async saveTasks() {
    await Preferences.set({
      key: this.storageKey,
      value: JSON.stringify(this.tasks),
    });
  }

  addTask(title: string) {
    const clean = (title ?? '').trim();
    if (!clean) return;

    this.tasks.push({
      id: Date.now(),
      title: clean,
      completed: false,
    });

    
    void this.saveTasks();
  }
  completeTask(taskId: number) {
  this.tasks = this.tasks.filter(t => t.id !== taskId);
  void this.saveTasks();
 }
 async clearAllTasks() {
  this.tasks = [];
  await this.saveTasks();
}


  
}


