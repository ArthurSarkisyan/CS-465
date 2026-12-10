import { Component, Input, Output, EventEmitter } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Trip } from '../models/trip';
import { TripData } from '../services/trip-data';
import { Authentication } from '../services/authentication';

@Component({
  selector: 'app-trip-card',
  imports: [RouterLink],
  templateUrl: './trip-card.html',
  styleUrl: './trip-card.css'
})
export class TripCard {

  @Input() trip!: Trip;
  @Output() tripDeleted = new EventEmitter<string>();

  constructor(
    private tripData: TripData,
    private authenticationService: Authentication
  ) {}

  // Check whether the user is authenticated
  public isLoggedIn(): boolean {
    return this.authenticationService.isLoggedIn();
  }

  // Delete an existing trip after user confirmation
  public deleteTrip(): void {

    // Prevent unauthenticated deletion attempts
    if (!this.isLoggedIn()) {
      window.alert('You must log in to delete a trip.');
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to delete ${this.trip.name}?`
    );

    if (confirmed) {
      this.tripData.deleteTrip(this.trip.code).subscribe({
        next: () => {
          this.tripDeleted.emit(this.trip.code);
        },
        error: (err) => {
          console.error('Error deleting trip:', err);
          window.alert('Unable to delete the trip. Please try again.');
        }
      });
    }
  }
}