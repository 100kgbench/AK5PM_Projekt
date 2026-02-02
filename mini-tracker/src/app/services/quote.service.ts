import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export type QuoteDto = {
  content: string;
  author: string;
};

@Injectable({
  providedIn: 'root',
})
export class QuoteService {
  constructor(private http: HttpClient) {}

  getRandomQuote() {
    return this.http.get<QuoteDto[]>('/assets/quotes.json');
  }
}
