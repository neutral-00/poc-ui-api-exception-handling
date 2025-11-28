# POC - API exception handling using http Interceptor

Let's learn this skill by creating a poc project name `poc-api-exception-handling`

Let's start your Angular project creation step-by-step with your requirements and then move towards the first skill item: using HTTP interceptor for API exception handling.

***

## Step 1 - Create Angular project without installing packages

Run this command to create an Angular project named `poc-api-exception-handling` without installing dependencies:

```bash
ng new poc-api-exception-handling --skip-install --package-manager=pnpm
```

This scaffolds the Angular app but skips `npm install`.

***

## Step 2 - Change directory to project

```bash
cd poc-api-exception-handling
```

***

## Step 3 - Install dependencies using `pnpm`

```bash
pnpm install
```

This installs all necessary packages defined in `package.json` using `pnpm`.

***

## Step 4 - Verify project setup

You can start the development server to verify:

```bash
pnpm start
```

Open http://localhost:4200 in your browser to check the app is running.

***

Once this base is ready, we can proceed with:

- Creating an HTTP interceptor for global API exception handling.
- Registering the interceptor.
- Showing error handling in action via a sample HTTP request.


## Step 5 - Generate HTTP Interceptor

Generate an interceptor using Angular CLI:

```bash
pnpm ng generate interceptor interceptors/error --skip-tests
```

This creates:
- `src/app/interceptors/error.interceptor.ts`
- `src/app/interceptors/error.interceptor.ts`

## Step 6 - Implement Error Handling Interceptor

Replace the content of `src/app/interceptors/error.interceptor.ts`:

```typescript
import { HttpEvent, HttpHandlerFn, HttpRequest } from '@angular/common/http';
import { inject } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { HttpErrorResponse } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export function errorInterceptor(req: HttpRequest<unknown>, next: HttpHandlerFn) {
  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      // Log error details
      console.error('API Error:', {
        url: error.url,
        status: error.status,
        statusText: error.statusText,
        message: error.message
      });

      // Handle different error types
      let errorMessage = 'An unknown error occurred';

      if (error.error instanceof ErrorEvent) {
        // Client-side error
        errorMessage = `Client Error: ${error.error.message}`;
      } else {
        // Server-side error
        switch (error.status) {
          case 0:
            errorMessage = 'Unable to connect to server';
            break;
          case 401:
            errorMessage = 'Unauthorized access';
            break;
          case 403:
            errorMessage = 'Access forbidden';
            break;
          case 404:
            errorMessage = 'Resource not found';
            break;
          case 500:
            errorMessage = 'Server internal error';
            break;
          default:
            errorMessage = `Server Error: ${error.status}`;
        }
      }

      // Show user-friendly message (you can replace with toast notification)
      alert(`API Error: ${errorMessage}`);
      
      return throwError(() => new Error(errorMessage));
    })
  );
}
```

## Step 7 - Register the Interceptor

Open `src/main.ts` and register the interceptor:

```typescript
import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { AppComponent } from './app/app.component';
import { errorInterceptor } from './app/interceptors/error.interceptor';

bootstrapApplication(AppComponent, {
  providers: [
    provideHttpClient(
      withInterceptors([errorInterceptor])
    )
  ]
}).catch(err => console.error(err));
```

## Step 8 - Create a Test Component for API Calls

Generate a test component:

```bash
pnpm ng generate component components/test-api --standalone
```

Replace `src/app/components/test-api/test-api.component.ts`:

```typescript
import { Component, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-test-api',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="p-6 max-w-2xl mx-auto">
      <h2 class="text-2xl font-bold mb-4">API Exception Handling Test</h2>
      
      <button 
        (click)="testSuccess()"
        class="bg-green-500 text-white px-4 py-2 rounded mr-2 mb-4"
      >
        Test Success API
      </button>
      
      <button 
        (click)="testError()"
        class="bg-red-500 text-white px-4 py-2 rounded mb-4"
      >
        Test Error API (404)
      </button>
      
      <div *ngIf="response" class="bg-gray-100 p-4 rounded mt-4">
        <h3 class="font-semibold">Response:</h3>
        <pre>{{ response | json }}</pre>
      </div>
      
      <div *ngIf="error" class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mt-4">
        Error: {{ error }}
      </div>
    </div>
  `
})
export class TestApiComponent {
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
```

## Step 9 - Add Test Component to App

Update `src/app/app.component.ts`:

```typescript
import { Component } from '@angular/core';
import { TestApiComponent } from './components/test-api/test-api.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TestApiComponent],
  template: `
    <div class="min-h-screen bg-gray-50">
      <app-test-api></app-test-api>
    </div>
  `
})
export class AppComponent {
  title = 'poc-api-exception-handling';
}
```

## Step 10 - Test the Implementation

1. **Start the dev server:**
   ```bash
   pnpm start
   ```

2. **Open http://localhost:4200**

3. **Click "Test Success API"** → Should work normally
4. **Click "Test Error API (404)"** → Interceptor catches error, shows alert with user-friendly message

***

**✅ Skill Checklist Item 1 Complete!**

Your HTTP interceptor now globally handles all API exceptions with:
- Proper error categorization (4xx, 5xx, network errors)
- User-friendly error messages
- Centralized logging
- Non-blocking error propagation
