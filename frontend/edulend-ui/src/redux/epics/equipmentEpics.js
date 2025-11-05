import { ofType, combineEpics } from 'redux-observable';
import { from, of } from 'rxjs';
import { mergeMap, map, catchError } from 'rxjs/operators';
import { sessionStore } from '../../common/connector/storage';
import { 
  CREATE_EQUIPMENT, 
  GET_EQUIPMENTS,
  UPDATE_EQUIPMENT,
  DELETE_EQUIPMENT,
} from '../constants/actionsTypes';
import {
  createEquipmentSuccess,
  createEquipmentFailure,
  getEquipmentsSuccess, 
  getEquipmentsFailure,
  updateEquipmentSuccess,
  updateEquipmentFailure,
  deleteEquipmentSuccess,
  deleteEquipmentFailure,
} from '../actions/equipmentActions';
import { httpRequest } from '../../common/connector/http';

const getAuthApi = () => {
  const api = httpRequest();
  const token = sessionStore.get('authToken'); 
  if (token) {
    api.defaults.headers['Authorization'] = `Bearer ${token}`;
  }
  return api;
};

// Epic for Creating Equipment
const createEquipmentEpic = (action$) =>
  action$.pipe(
    ofType(CREATE_EQUIPMENT),
    mergeMap((action) => {
      // === REAL API CALL ===
      const api = getAuthApi();
      return from(api.post('/api/equipment', action.payload)).pipe(
        map((response) => createEquipmentSuccess(response.data)),
        catchError((error) =>
          of(createEquipmentFailure(error.response?.data?.message || error.message))
        )
      );
    })
  );

// Epic for Getting All Equipment
const getEquipmentsEpic = (action$) =>
  action$.pipe(
    ofType(GET_EQUIPMENTS),
    mergeMap((action) => {
      // === REAL API CALL ===
      const api = getAuthApi();
      return from(api.get('/api/equipment')).pipe(
        map((response) => getEquipmentsSuccess(response.data)),
        catchError((error) =>
          of(getEquipmentsFailure(error.response?.data?.message || error.message))
        )
      );
    })
  );

// Epic for Updating Equipment
const updateEquipmentEpic = (action$) =>
  action$.pipe(
    ofType(UPDATE_EQUIPMENT),
    mergeMap((action) => {
      // === REAL API CALL ===
      const { id, data } = action.payload;
      const api = getAuthApi();
      return from(api.put(`/api/equipment/${id}`, data)).pipe(
        map((response) => updateEquipmentSuccess(response.data)),
        catchError((error) =>
          of(updateEquipmentFailure(error.response?.data?.message || error.message))
        )
      );
    })
  );

// Epic for Deleting Equipment
const deleteEquipmentEpic = (action$) =>
  action$.pipe(
    ofType(DELETE_EQUIPMENT),
    mergeMap((action) => {
      // === REAL API CALL ===
      const id = action.payload; 
      const api = getAuthApi();
      return from(api.delete(`/api/equipment/${id}`)).pipe(
        map(() => deleteEquipmentSuccess(id)), // On success, just pass the ID
        catchError((error) =>
          of(deleteEquipmentFailure(error.response?.data?.message || error.message))
        )
      );
    })
  );

// Combine all equipment epics
export const equipmentEpics = combineEpics(
  createEquipmentEpic,
  getEquipmentsEpic,
  updateEquipmentEpic,
  deleteEquipmentEpic
);