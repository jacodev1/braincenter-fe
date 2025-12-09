import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';
import { NotificationService } from '../services/notification-service';

export const restInterceptor: HttpInterceptorFn = (req, next) => {
  const notificationService = inject(NotificationService);

  const authReq = req.clone({
    withCredentials: true,
  });

  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {
      let errorMessage;

      switch (error.status) {
        case 0:
          errorMessage = 'Errore di connessione. Server non disponibile.';
          break;
        case 401:
          errorMessage = 'Errore di autenticazione.';
          break;
        case 500:
          errorMessage = `Errore interno del server (${error.status}).`;
          break;
        default:
          errorMessage = `Errore generico, si prega di riprovare più tardi`;
      }
      notificationService.showError(errorMessage);

      // Rilancia l'errore per il componente originale (es. per mostrare l'errore nel form)
      return throwError(() => error);
    })
  );
};
