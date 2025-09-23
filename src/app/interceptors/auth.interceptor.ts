import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // Ajouter withCredentials: true pour toutes les requêtes vers l'API
    if (request.url.includes('localhost:5179')) {
      const authRequest = request.clone({
        // Ne pas forcer Content-Type pour permettre FormData sur login
        withCredentials: true, // Important pour les cookies d'authentification
      });
      return next.handle(authRequest);
    }

    return next.handle(request);
  }
}
