import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { TripData } from '../services/trip-data';

@Component({
  selector: 'app-add-trip',
  imports: [ReactiveFormsModule],
  templateUrl: './add-trip.html',
  styleUrl: './add-trip.css'
})
export class AddTrip implements OnInit {

  addForm!: FormGroup;
  submitted = false;

  constructor(
    private formBuilder: FormBuilder,
    private tripData: TripData,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.addForm = this.formBuilder.group({
      code: ['', Validators.required],
      name: ['', Validators.required],
      length: ['', Validators.required],
      start: ['', Validators.required],
      resort: ['', Validators.required],
      perPerson: ['', Validators.required],
      image: ['', Validators.required],
      description: ['', Validators.required]
    });
  }

  // Submit a new trip to the REST API
  public onSubmit(): void {
    this.submitted = true;

    if (this.addForm.valid) {
      this.tripData.addTrip(this.addForm.value).subscribe({
        next: (trip) => {
          console.log('Trip added successfully:', trip);
          this.router.navigate(['/']);
        },
        error: (error) => {
          console.error('Error adding trip:', error);
        }
      });
    }
  }
}