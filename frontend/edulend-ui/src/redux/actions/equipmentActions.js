import {
    // --- ADDED THESE ---
    GET_EQUIPMENTS,
    GET_EQUIPMENTS_SUCCESS,
    GET_EQUIPMENTS_FAILURE,
    // ---
    CREATE_EQUIPMENT,
    CREATE_EQUIPMENT_SUCCESS,
    CREATE_EQUIPMENT_FAILURE,
    UPDATE_EQUIPMENT,
    UPDATE_EQUIPMENT_SUCCESS,
    UPDATE_EQUIPMENT_FAILURE,
    DELETE_EQUIPMENT,
    DELETE_EQUIPMENT_SUCCESS,
    DELETE_EQUIPMENT_FAILURE,
  } from '../constants/actionsTypes'; // Make sure this path is correct!
  
  // --- CREATE ---
  export const createEquipment = (payload) => ({
    type: CREATE_EQUIPMENT,
    payload,
  });
  
  export const createEquipmentSuccess = (equipment) => ({
    type: CREATE_EQUIPMENT_SUCCESS,
    payload: equipment,
  });
  
  export const createEquipmentFailure = (error) => ({
    type: CREATE_EQUIPMENT_FAILURE,
    payload: error,
  });
  
  // --- GET ALL (READ) --- (This section was missing)
  export const getEquipments = () => ({
    type: GET_EQUIPMENTS,
  });
  
  export const getEquipmentsSuccess = (equipments) => ({
    type: GET_EQUIPMENTS_SUCCESS,
    payload: equipments,
  });
  
  export const getEquipmentsFailure = (error) => ({
    type: GET_EQUIPMENTS_FAILURE,
    payload: error,
  });
  
  // --- UPDATE ---
  export const updateEquipment = (id, payload) => ({
    type: UPDATE_EQUIPMENT,
    payload: { id, data: payload },
  });
  
  export const updateEquipmentSuccess = (equipment) => ({
    type: UPDATE_EQUIPMENT_SUCCESS,
    payload: equipment,
  });
  
  export const updateEquipmentFailure = (error) => ({
    type: UPDATE_EQUIPMENT_FAILURE,
    payload: error,
  });
  
  // --- DELETE ---
  export const deleteEquipment = (id) => ({
    type: DELETE_EQUIPMENT,
    payload: id,
  });
  
  export const deleteEquipmentSuccess = (id) => ({
    type: DELETE_EQUIPMENT_SUCCESS,
    payload: id,
  });
  
  export const deleteEquipmentFailure = (error) => ({
    type: DELETE_EQUIPMENT_FAILURE,
    payload: error,
  });
  
  