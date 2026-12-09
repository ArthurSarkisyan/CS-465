import { Component, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Authentication } from '../services/authentication';
import { User } from '../models/user';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  public formError: string = '';
  submitted = false;

  credentials = {
    name: '',
    email: '',
    password: ''
  };

  constructor(
    private router: Router,
    private authenticationService: Authentication,
    private cdr: ChangeDetectorRef
  ) {}

  public onLoginSubmit(): void {
    this.formError = '';
    this.submitted = true;

    if (
      !this.credentials.name.trim() ||
      !this.credentials.email.trim() ||
      !this.credentials.password
    ) {
      this.formError = 'All fields are required, please try again';
    } else {
      this.doLogin();
    }
  }

  private doLogin(): void {
    const user: User = {
      name: this.credentials.name.trim(),
      email: this.credentials.email.trim()
    };

    this.authenticationService
      .login(user, this.credentials.password)
      .subscribe({
        next: () => {
          this.credentials.password = '';
          this.router.navigate(['/']);
        },
        error: (error) => {
          this.formError =
            error.error?.message ||
            'Login failed. Please try again';

          this.cdr.markForCheck();
        }
      });
  }
}