import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  loginForm: FormGroup;
  isLoading = false;
  error: string | null = null;

  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  onSubmit(): void {
    if (this.loginForm.valid) {
      this.isLoading = true;
      this.error = null;

      this.authService.login(this.loginForm.value).subscribe({
        next: (response) => {
          this.isLoading = false;
          // Redirection vers la page des posts après connexion réussie
          this.router.navigate(['/posts']);
        },
        error: (error) => {
          this.isLoading = false;
          this.error = 'Email ou mot de passe incorrect';
          console.error('Erreur de connexion:', error);
        },
      });
    }
  }

  // Méthode pour utiliser les identifiants de test du backend
  loginAsDemo(): void {
    this.loginForm.patchValue({
      email: 'demo@example.com',
      password: 'demo123',
    });
  }

  // Méthode pour utiliser les identifiants admin
  loginAsAdmin(): void {
    this.loginForm.patchValue({
      email: 'admin@minibook.com',
      password: 'admin123',
    });
  }
}
