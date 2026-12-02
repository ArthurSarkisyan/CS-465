import { ComponentFixture, TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter
} from '@angular/router';
import { of } from 'rxjs';
import { EditTrip } from './edit-trip';
import { Trip } from '../models/trip';
import { TripData } from '../services/trip-data';

describe('EditTrip', () => {
  let component: EditTrip;
  let fixture: ComponentFixture<EditTrip>;

  // Mock trip data for functional testing
  const mockTrip: Trip = {
    code: 'CORL270615',
    name: 'Coral Reef',
    length: '10 nights',
    start: '2027-06-15',
    resort: 'Coral Reef Resort',
    perPerson: '$1,799',
    image: 'reef1.jpg',
    description: 'Mock trip used for Edit Trip testing.'
  };

  // Mock API service
  const mockTripData = {
    getTrip: () => of([mockTrip]),
    updateTrip: () => of(mockTrip)
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditTrip],
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: convertToParamMap({
                tripCode: mockTrip.code
              }),
              params: {
                tripCode: mockTrip.code
              }
            },
            paramMap: of(convertToParamMap({
              tripCode: mockTrip.code
            })),
            params: of({
              tripCode: mockTrip.code
            })
          }
        },
        {
          provide: TripData,
          useValue: mockTripData
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(EditTrip);
    component = fixture.componentInstance;

    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});