import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TripData } from '../services/trip-data';

@Component({
  selector: 'app-edit-trip',
  imports: [ReactiveFormsModule],
  templateUrl: './edit-trip.html',
  styleUrl: './edit-trip.css'
})
export class EditTrip implements OnInit {

  editForm!: FormGroup;
  submitted = false;
  tripCode = '';

  constructor(
    private formBuilder: FormBuilder,
    private tripData: TripData,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.tripCode = this.route.snapshot.paramMap.get('tripCode') || '';

    this.editForm = this.formBuilder.group({
      code: ['', Validators.required],
      name: ['', Validators.required],
      length: ['', Validators.required],
      start: ['', Validators.required],
      resort: ['', Validators.required],
      perPerson: ['', Validators.required],
      image: ['', Validators.required],
      description: ['', Validators.required]
    });

    // Retrieve the existing trip from the API
    this.tripData.getTrip(this.tripCode).subscribe({
      next: (trips) => {
        if (trips.length > 0) {
          const trip = trips[0];

          this.editForm.patchValue({
            ...trip,
            start: String(trip.start).substring(0, 10)
          });
        }
      },
      error: (err) => {
        console.error('Error retrieving trip:', err);
      }
    });
  }

  public onSubmit(): void {
    this.submitted = true;

    if (this.editForm.valid && this.tripCode) {
      this.tripData.updateTrip(
        this.tripCode,
        this.editForm.value
      ).subscribe({
        next: (trip) => {
          console.log('Trip updated successfully:', trip);
          this.router.navigate(['/']);
        },
        error: (err) => {
          console.error('Error updating trip:', err);
        }
      });
    }
  }
}