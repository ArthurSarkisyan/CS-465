import { Component } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { Authentication } from '../services/authentication';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {

  constructor(
    private authenticationService: Authentication,
    private router: Router
  ) {}

  // Check whether the user is authenticated
  public isLoggedIn(): boolean {
    return this.authenticationService.isLoggedIn();
  }

  // Log out and return to the trip listing
  public onLogout(): void {
    this.authenticationService.logout();
    this.router.navigate(['/']);
  }
}