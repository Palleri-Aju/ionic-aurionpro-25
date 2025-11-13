import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
} from '@ionic/angular/standalone';
import { AuthService } from 'src/app/core/auth/auth.service';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-auth',
  templateUrl: './auth.page.html',
  styleUrls: ['./auth.page.scss'],
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonItem,
    IonLabel,
    IonInput,
    IonButton,
  ],
})
export class AuthPage {
  private auth = inject(AuthService);
  private router = inject(Router);

  username = '';
  password = '';

  login() {
    this.auth.login(this.username, this.password).subscribe({
      next: (res) => {
        this.auth.saveToken(res.accessToken);
        this.router.navigateByUrl('/contacts', { replaceUrl: true });
      },
      error: () => alert('Login failed'),
    });
  }

  register() {
    this.auth.register(this.username, this.password).subscribe({
      next: () => alert('Registered successfully. Now login.'),
      error: () => alert('Register failed'),
    });
  }
}
