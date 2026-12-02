import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Trip } from '../models/trip';
import { TripCard } from '../trip-card/trip-card';
import { TripData } from '../services/trip-data';

@Component({
  selector: 'app-trip-listing',
  imports: [TripCard],
  templateUrl: './trip-listing.html',
  styleUrl: './trip-listing.css'
})
export class TripListing implements OnInit {

  trips: Trip[] = [];

  constructor(
    private tripData: TripData,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.getTrips();
  }

  // Retrieve all trips from the API
  private getTrips(): void {
    this.tripData.getTrips().subscribe({
      next: (trips: Trip[]) => {
        this.trips = trips;
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error('Error retrieving trips:', error);
      }
    });
  }

  // Remove a deleted trip from the displayed trip list
  public onTripDeleted(tripCode: string): void {
    this.trips = this.trips.filter(
      trip => trip.code !== tripCode
    );

    this.cdr.markForCheck();
  }
}