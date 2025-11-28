import { HttpErrorResponse, HttpHandlerFn, HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req: HttpRequest<unknown>, next: HttpHandlerFn) => {
  return next(req).pipe(
    catchError((error: HttpErrorResponse)=>{
      let errorMessage = "Generic API Error";
      if(error.error instanceof ErrorEvent){
        errorMessage = `Client error: ${error.error.message}`;
      } else {
        // server errors
        switch(error.status) {
          case 0:
            errorMessage = "Unable to connect to server";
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

      // display the error
      alert(`API Error: ${errorMessage} `);
      return throwError(()=> new Error(errorMessage));
    })
  );
};
