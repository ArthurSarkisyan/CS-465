import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Trip } from '../models/trip';
import { TripCard } from '../trip-card/trip-card';
import { TripData } from '../services/trip-data';
import { Authentication } from '../services/authentication';

@Component({
  selector: 'app-trip-listing',
  imports: [TripCard, RouterLink],
  templateUrl: './trip-listing.html',
  styleUrl: './trip-listing.css'
})
export class TripListing implements OnInit {

  trips: Trip[] = [];

  constructor(
    private tripData: TripData,
    private cdr: ChangeDetectorRef,
    private authenticationService: Authentication
  ) {}

  ngOnInit(): void {
    this.getTrips();
  }

  // Check whether the user is authenticated
  public isLoggedIn(): boolean {
    return this.authenticationService.isLoggedIn();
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