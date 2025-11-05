import {
    GET_EQUIPMENTS,
    GET_EQUIPMENTS_SUCCESS,
    GET_EQUIPMENTS_FAILURE,
    CREATE_EQUIPMENT,
    CREATE_EQUIPMENT_SUCCESS,
    CREATE_EQUIPMENT_FAILURE,
    UPDATE_EQUIPMENT, // <-- ADD THIS
    UPDATE_EQUIPMENT_SUCCESS, // <-- ADD THIS
    UPDATE_EQUIPMENT_FAILURE,
    DELETE_EQUIPMENT, // <-- ADD THIS
    DELETE_EQUIPMENT_SUCCESS, // <-- ADD THIS
    DELETE_EQUIPMENT_FAILURE,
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

        case UPDATE_EQUIPMENT: // Using string from constants file
            return {
                ...state,
                loading: true,
                    error: null,
            };
        case UPDATE_EQUIPMENT_SUCCESS:
            return {
                ...state,
                loading: false,
                    // Map over the items and replace the one with the matching ID
                    items: state.items.map((item) =>
                        String(item._id) === String(action.payload._id) ? action.payload : item
                    ),
            };
        case UPDATE_EQUIPMENT_FAILURE:
            return {
                ...state,
                loading: false,
                    error: action.payload,
            };
        case DELETE_EQUIPMENT:
            return {
                ...state,
                // We can set loading to true, but deletion is fast
                // A better UI might be to set a specific 'deleting' ID
                loading: true,
                    error: null,
            };
        case DELETE_EQUIPMENT_SUCCESS:
            return {
                ...state,
                loading: false,
                    // Filter out the item that was successfully deleted
                    items: state.items.filter(
                        (item) => String(item._id) !== String(action.payload) // action.payload is the ID
                    ),
            };
        case DELETE_EQUIPMENT_FAILURE:
            return {
                ...state,
                loading: false,
                    error: action.payload,
            };


        default:
            return state;
    }
};

export default equipmentReducer;