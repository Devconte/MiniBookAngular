import { Routes } from '@angular/router';
import { AuthGuard } from './guards/auth.guard';
import { LoginComponent } from './auth/login.component';
import { Posts } from './posts/posts';

export const routes: Routes = [
  { path: '', redirectTo: '/posts', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'posts', component: Posts, canActivate: [AuthGuard] },
  { path: '**', redirectTo: '/posts' },
];
