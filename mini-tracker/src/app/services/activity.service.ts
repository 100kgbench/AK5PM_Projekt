import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

export type ActivityDto = {
  activity: string;
  type: string;
  participants: number;
  source: string;
};

@Injectable({ providedIn: 'root' })
export class ActivityService {
  private readonly baseUrl = 'https://churchly-clemmie-physiological.ngrok-free.dev';

  constructor(private http: HttpClient) {}

  getActivityOfTheDay() {
    const headers = new HttpHeaders({
      'ngrok-skip-browser-warning': 'true',
      'Accept': 'application/json',
    });

    return this.http.get<ActivityDto>(`${this.baseUrl}/api/public/activity`, { headers });
  }
}
