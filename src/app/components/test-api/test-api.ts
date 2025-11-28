import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';

@Component({
  selector: 'app-test-api',
  imports: [CommonModule],
  templateUrl: './test-api.html',
  styleUrl: './test-api.css',
})
export class TestApi {
  private http = inject(HttpClient);
  response: any = null;
  error: string = '';

  testSuccess() {
    this.http.get('https://jsonplaceholder.typicode.com/todos/1')
      .subscribe({
        next: (data) => {
          this.response = data;
          this.error = '';
        },
        error: (err) => {
          this.error = err.message;
          this.response = null;
        }
      });
  }

  testError() {
    this.http.get('https://jsonplaceholder.typicode.com/todos/99999')
      .subscribe({
        next: (data) => this.response = data,
        error: (err) => {
          this.error = err.message;
          this.response = null;
        }
      });
  }
}
