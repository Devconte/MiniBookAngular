import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PostService } from '../services/post.service';
import { AuthService } from '../services/auth.service';
import { Post, CreatePostRequest } from '../models/post.model';

@Component({
  selector: 'app-posts',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './posts.html',
  styleUrl: './posts.css',
})
export class Posts implements OnInit {
  posts: Post[] = [];
  postForm: FormGroup;
  isLoading = false;
  error: string | null = null;
  showForm = false;

  constructor(
    private postService: PostService,
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.postForm = this.formBuilder.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      content: ['', [Validators.required, Validators.minLength(10)]],
      userId: [this.authService.currentUser?.id || 1, [Validators.required]],
    });
  }

  ngOnInit(): void {
    this.loadPosts();
  }

  // Test de connexion API
  testConnection(): void {
    this.isLoading = true;
    this.error = null;

    // Test avec l'endpoint de test (sans authentification)
    this.postService.testConnection().subscribe({
      next: (response) => {
        console.log('✅ Connexion API réussie:', response);
        this.error = `✅ ${response.message}`;
        this.isLoading = false;
      },
      error: (error) => {
        console.log('❌ Erreur de connexion API:', error);
        this.error = `❌ Erreur API: ${error.status} - ${error.statusText}`;
        this.isLoading = false;
      },
    });
  }

  loadPosts(): void {
    this.isLoading = true;
    this.error = null;

    this.postService.getAllPosts().subscribe({
      next: (posts) => {
        this.posts = posts;
        this.isLoading = false;
      },
      error: (error) => {
        this.error = 'Erreur lors du chargement des posts';
        this.isLoading = false;
        console.error('Erreur:', error);
      },
    });
  }

  onSubmit(): void {
    if (this.postForm.valid) {
      this.isLoading = true;
      const newPost: CreatePostRequest = this.postForm.value;

      this.postService.createPost(newPost).subscribe({
        next: (createdPost) => {
          this.posts.unshift(createdPost); // Ajouter en haut de la liste
          this.postForm.reset();
          this.showForm = false;
          this.isLoading = false;
        },
        error: (error) => {
          this.error = 'Erreur lors de la création du post';
          this.isLoading = false;
          console.error('Erreur:', error);
        },
      });
    }
  }

  toggleForm(): void {
    this.showForm = !this.showForm;
    if (!this.showForm) {
      this.postForm.reset();
    }
  }

  deletePost(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce post ?')) {
      this.postService.deletePost(id).subscribe({
        next: () => {
          this.posts = this.posts.filter((post) => post.id !== id);
        },
        error: (error) => {
          this.error = 'Erreur lors de la suppression du post';
          console.error('Erreur:', error);
        },
      });
    }
  }

  formatDate(dateString: string | undefined): string {
    if (!dateString) return 'Date inconnue';
    return new Date(dateString).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  trackByPostId(index: number, post: Post): number {
    return post.id || index;
  }

  // Déconnexion
  logout(): void {
    this.authService.logout().subscribe({
      next: () => {
        this.router.navigate(['/login']);
      },
      error: (error) => {
        console.error('Erreur lors de la déconnexion:', error);
        this.router.navigate(['/login']); // Rediriger même en cas d'erreur
      },
    });
  }

  // Obtenir le nom d'utilisateur actuel
  get currentUserName(): string {
    return this.authService.currentUser?.userName || 'Utilisateur';
  }

  // Vérifier si l'utilisateur peut supprimer (admin ou propriétaire)
  canDelete(post: Post): boolean {
    return this.authService.isAdmin || post.userId === this.authService.currentUser?.id;
  }
}
