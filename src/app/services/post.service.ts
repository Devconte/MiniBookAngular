import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Post, CreatePostRequest } from '../models/post.model';

@Injectable({
  providedIn: 'root',
})
export class PostService {
  // 🔧 CONFIGURATION POUR VOTRE BACKEND .NET MINIBOOK (DOCKER)
  private apiUrl = 'http://localhost:5001/api/posts'; // Port Docker du backend

  constructor(private http: HttpClient) {}

  // Configuration des options HTTP avec cookies
  private getHttpOptions() {
    return {
      withCredentials: true, // Pour envoyer les cookies d'authentification
      headers: {
        'Content-Type': 'application/json',
      },
    };
  }

  // Récupérer tous les posts
  getAllPosts(): Observable<Post[]> {
    return this.http.get<Post[]>(this.apiUrl, this.getHttpOptions());
  }

  // Récupérer un post par ID
  getPostById(id: number): Observable<Post> {
    return this.http.get<Post>(`${this.apiUrl}/${id}`, this.getHttpOptions());
  }

  // Créer un nouveau post
  createPost(post: CreatePostRequest): Observable<Post> {
    return this.http.post<Post>(this.apiUrl, post, this.getHttpOptions());
  }

  // Mettre à jour un post
  updatePost(id: number, post: Partial<Post>): Observable<Post> {
    return this.http.put<Post>(`${this.apiUrl}/${id}`, post, this.getHttpOptions());
  }

  // Supprimer un post
  deletePost(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`, this.getHttpOptions());
  }

  // Test de connexion API (sans authentification)
  testConnection(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/test`);
  }
}
