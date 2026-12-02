import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { TripCard } from './trip-card';
import { Trip } from '../models/trip';
import { TripData } from '../services/trip-data';

describe('TripCard', () => {
  let component: TripCard;
  let fixture: ComponentFixture<TripCard>;

  // Mock trip data for functional testing
  const mockTrip: Trip = {
    code: 'TEST270701',
    name: 'Test Reef',
    length: '5 nights',
    start: '2027-07-01',
    resort: 'Test Reef Resort',
    perPerson: '$999',
    image: 'reef1.jpg',
    description: 'Mock trip used for functional testing.'
  };

  // Mock API service
  const mockTripData = {
    deleteTrip: () => of({
      message: 'Trip deleted successfully'
    })
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TripCard],
      providers: [
        provideRouter([]),
        { provide: TripData, useValue: mockTripData }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(TripCard);
    component = fixture.componentInstance;
    component.trip = mockTrip;

    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display the trip name', () => {
    expect(fixture.nativeElement.textContent)
      .toContain(mockTrip.name);
  });

  it('should display the resort name', () => {
    expect(fixture.nativeElement.textContent)
      .toContain(mockTrip.resort);
  });

  it('should display the trip length', () => {
    expect(fixture.nativeElement.textContent)
      .toContain(mockTrip.length);
  });

  it('should display the trip price', () => {
    expect(fixture.nativeElement.textContent)
      .toContain(mockTrip.perPerson);
  });

  it('should display the trip description', () => {
    expect(fixture.nativeElement.textContent)
      .toContain(mockTrip.description);
  });

  it('should display the Edit Trip button', () => {
    expect(fixture.nativeElement.textContent)
      .toContain('Edit Trip');
  });

  it('should display the Delete Trip button', () => {
    expect(fixture.nativeElement.textContent)
      .toContain('Delete Trip');
  });
});