import { ofType, combineEpics } from 'redux-observable';
import { from, of } from 'rxjs';
// Import 'delay' to simulate a network request
import { mergeMap, map, catchError, delay } from 'rxjs/operators';
import { CREATE_EQUIPMENT, GET_EQUIPMENTS } from '../constants/actionsTypes';
import {
  createEquipmentSuccess,
  createEquipmentFailure,
  getEquipmentsSuccess, 
  getEquipmentsFailure,
} from '../actions/equipmentActions';
import { httpRequest } from '../../common/connector/http';

// Epic for Creating Equipment
const createEquipmentEpic = (action$) =>
  action$.pipe(
    ofType(CREATE_EQUIPMENT),
    mergeMap((action) => {
      // ==========================================================
      // === 1. REAL API CALL (COMMENTED OUT FOR FUTURE USE) ===
      // ==========================================================
      // const api = httpRequest();
      // return from(api.post('/api/equipment', action.payload)).pipe(
      //   map((response) => createEquipmentSuccess(response.data)),
      //   catchError((error) =>
      //     of(createEquipmentFailure(error.response?.data?.message || error.message))
      //   )
      // );

      // ==========================================================
      // === 2. MOCK API CALL (FOR DEVELOPMENT) ===
      // ==========================================================
      console.log('Mock API: Creating equipment with payload:', action.payload);

      // Create fake data that the backend would return
      const fakeNewEquipment = {
        _id: new Date().getTime(), // A unique ID
        ...action.payload,
      };

      // We use of() to create an observable, delay() to simulate
      // a 1-second network call, and map() to return the success action.
      return of(createEquipmentSuccess(fakeNewEquipment)).pipe(
        delay(1000) 
      );
    })
  );

  const getEquipmentsEpic = (action$) =>
    action$.pipe(
      ofType(GET_EQUIPMENTS),
      mergeMap((action) => {
        // === MOCK API CALL FOR GET ===
        console.log('Mock API: Fetching all equipment...');
        
        // Fake data that the backend would return
        const fakeEquipmentList = [
            {
                _id: 1,
                name: 'Olympus Microscope',
                category: 'Lab',
                condition: 'good',
                quantity: 10,
                availability: 'available',
              },
              {
                _id: 2,
                name: 'Spalding Basketball (Set of 5)',
                category: 'Sports',
                condition: 'used',
                quantity: 5,
                availability: 'available',
              },
              {
                _id: 3,
                name: 'Canon EOS R5 Camera',
                category: 'Media',
                condition: 'new',
                quantity: 3,
                availability: 'maintenance',
              },
              {
                _id: 4,
                name: 'Tripod Stand',
                category: 'Media',
                condition: 'good',
                quantity: 8,
                availability: 'available',
              },
              {
                _id: 5,
                name: 'Beakers (Set of 20)',
                category: 'Lab',
                condition: 'new',
                quantity: 50,
                availability: 'available',
              },
              {
                _id: 6,
                name: 'Football',
                category: 'Sports',
                condition: 'damaged',
                quantity: 2,
                availability: 'unavailable',
              },
              {
                _id: 7,
                name: 'Yamaha Acoustic Guitar',
                category: 'Music',
                condition: 'used',
                quantity: 1,
                availability: 'available',
              },
        ];
  
        // Simulate a 1-second network call
        return of(getEquipmentsSuccess(fakeEquipmentList)).pipe(
          delay(1000)
        );
        
        // === REAL API CALL (for future use) ===
        // const api = httpRequest();
        // return from(api.get('/api/equipment')).pipe(
        //   map((response) => getEquipmentsSuccess(response.data)),
        //   catchError((error) =>
        //     of(getEquipmentsFailure(error.response?.data?.message || error.message))
        //   )
        // );
      })
    );

// Add other epics for GET, UPDATE, DELETE here...

export const equipmentEpics = combineEpics(
  createEquipmentEpic,
  getEquipmentsEpic
  // ... other epics ...
);