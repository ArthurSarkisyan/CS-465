import { Component, Input, Output, EventEmitter } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Trip } from '../models/trip';
import { TripData } from '../services/trip-data';

@Component({
  selector: 'app-trip-card',
  imports: [RouterLink],
  templateUrl: './trip-card.html',
  styleUrl: './trip-card.css'
})
export class TripCard {
  @Input() trip!: Trip;
  @Output() tripDeleted = new EventEmitter<string>();

  constructor(private tripData: TripData) {}

  // Delete an existing trip after user confirmation
  public deleteTrip(): void {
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