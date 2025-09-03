import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email = '';
  password = '';
  error = '';
  errorMessage!: string;

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit(): void {
   const loginSuccess = this.authService.login(this.email, this.password);
if (loginSuccess) {
  const role = this.authService.getUserRole();
  if (role === 'ETUDIANT') {
    this.router.navigate(['/matieres']);
  } else {
    this.router.navigate(['/dashboard']);
  }
} else {
  this.errorMessage = 'Email ou mot de passe invalide';
}
  }}
