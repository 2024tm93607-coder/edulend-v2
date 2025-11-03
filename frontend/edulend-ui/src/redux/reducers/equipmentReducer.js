import {
    GET_EQUIPMENTS,
    GET_EQUIPMENTS_SUCCESS,
    GET_EQUIPMENTS_FAILURE,
    CREATE_EQUIPMENT,
    CREATE_EQUIPMENT_SUCCESS,
    CREATE_EQUIPMENT_FAILURE,
    // ... other types ...
  } from '../constants/actionsTypes';
  
  const initialState = {
    items: [],
    loading: false,
    error: null,
  };
  
  const equipmentReducer = (state = initialState, action) => {
    switch (action.type) {
      // --- CREATE ---
      case CREATE_EQUIPMENT:
        return {
          ...state,
          loading: true,
          error: null,
        };
      case CREATE_EQUIPMENT_SUCCESS:
        return {
          ...state,
          loading: false,
          items: [...state.items, action.payload], // Add new item to the list
        };
      case CREATE_EQUIPMENT_FAILURE:
        return {
          ...state,
          loading: false,
          error: action.payload,
        };
  
      // --- GET ALL (READ) ---
      case GET_EQUIPMENTS:
        return {
          ...state,
          loading: true,
          error: null,
        };
      case GET_EQUIPMENTS_SUCCESS:
        return {
          ...state,
          loading: false,
          items: action.payload, // Replace entire list
        };
      case GET_EQUIPMENTS_FAILURE:
        return {
          ...state,
          loading: false,
          error: action.payload,
        };
  
      // Add cases for UPDATE and DELETE here...
  
      default:
        return state;
    }
  };
  
  export default equipmentReducer;
  