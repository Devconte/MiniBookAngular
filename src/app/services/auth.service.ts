import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface User {
  id: number;
  userName: string;
  email: string;
  role: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private baseUrl = 'http://localhost:5001';
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient) {
    // Vérifier si l'utilisateur est déjà connecté au démarrage
    this.checkAuthStatus();
  }

  // Vérifier le statut d'authentification (via cookie)
  private checkAuthStatus(): void {
    this.http
      .get<User>(`${this.baseUrl}/api/account/current`, { withCredentials: true })
      .subscribe({
        next: (user) => this.currentUserSubject.next(user),
        error: () => this.currentUserSubject.next(null),
      });
  }

  // Connexion
  login(credentials: LoginRequest): Observable<User> {
    return this.http
      .post<User>(`${this.baseUrl}/api/account/login`, credentials, {
        withCredentials: true, // Important pour les cookies
      })
      .pipe(
        tap((user) => {
          // Si la connexion réussit, stocker l'utilisateur
          this.currentUserSubject.next(user);
        })
      );
  }

  // Déconnexion
  logout(): Observable<any> {
    return this.http
      .post(
        `${this.baseUrl}/Account/Logout`,
        {},
        {
          withCredentials: true,
        }
      )
      .pipe(
        tap(() => {
          this.currentUserSubject.next(null);
        })
      );
  }

  // Vérifier si l'utilisateur est connecté
  get isAuthenticated(): boolean {
    return this.currentUserSubject.value !== null;
  }

  // Obtenir l'utilisateur actuel
  get currentUser(): User | null {
    return this.currentUserSubject.value;
  }

  // Vérifier si l'utilisateur est admin
  get isAdmin(): boolean {
    return this.currentUser?.role === 'Admin';
  }
}
