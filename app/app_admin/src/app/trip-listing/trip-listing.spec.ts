import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { TripListing } from './trip-listing';
import { Trip } from '../models/trip';
import { TripData } from '../services/trip-data';

describe('TripListing', () => {
  let component: TripListing;
  let fixture: ComponentFixture<TripListing>;

  // Mock trip data for functional testing
  const mockTrips: Trip[] = [
    {
      code: 'TEST270701',
      name: 'Test Reef',
      length: '5 nights',
      start: '2027-07-01',
      resort: 'Test Reef Resort',
      perPerson: '$999',
      image: 'reef1.jpg',
      description: 'First mock trip for functional testing.'
    },
    {
      code: 'CORL270615',
      name: 'Coral Reef',
      length: '10 nights',
      start: '2027-06-15',
      resort: 'Coral Reef Resort',
      perPerson: '$1,799',
      image: 'reef1.jpg',
      description: 'Second mock trip for functional testing.'
    }
  ];

  // Mock API service
  const mockTripData = {
    getTrips: () => of([...mockTrips]),
    deleteTrip: () => of({
      message: 'Trip deleted successfully'
    })
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TripListing],
      providers: [
        provideRouter([]),
        { provide: TripData, useValue: mockTripData }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(TripListing);
    component = fixture.componentInstance;

    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should retrieve trips using mock data', () => {
    expect(component.trips).toEqual(mockTrips);
  });

  it('should load two trips', () => {
    expect(component.trips.length).toBe(2);
  });

  it('should display both trip cards', () => {
    const cards = fixture.nativeElement.querySelectorAll(
      'app-trip-card'
    );

    expect(cards.length).toBe(2);
  });

  it('should display both trip names', () => {
    expect(fixture.nativeElement.textContent)
      .toContain('Test Reef');

    expect(fixture.nativeElement.textContent)
      .toContain('Coral Reef');
  });

  it('should remove a deleted trip from the list', () => {
    component.onTripDeleted('TEST270701');

    expect(component.trips.length).toBe(1);
  });

  it('should preserve the remaining trip after deletion', () => {
    component.onTripDeleted('TEST270701');

    expect(component.trips).toEqual([mockTrips[1]]);
  });

  it('should remove the deleted trip card from the page', () => {
    component.onTripDeleted('TEST270701');
    fixture.detectChanges();

    const cards = fixture.nativeElement.querySelectorAll(
      'app-trip-card'
    );

    expect(cards.length).toBe(1);

    expect(fixture.nativeElement.textContent)
      .not.toContain('Test Reef');

    expect(fixture.nativeElement.textContent)
      .toContain('Coral Reef');
  });
});