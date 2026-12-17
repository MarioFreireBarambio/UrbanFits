import { combineReducers } from 'redux';
import * as actionTypes from './actionTypes';

const initialState = {
    user: null,
    users: [],
    notificaciones: [],
    unreadNotificationsCount: 0,  
    productosBaneados: [],
};

const user = (state = initialState.user, action) => {
    switch (action.type) {
        case actionTypes.SIGN_UP_COMPLETED:
        case actionTypes.LOGIN_COMPLETED:
            return action.authenticatedUser.user;

        case actionTypes.LOGOUT:
            return initialState.user;

        case actionTypes.UPDATE_PROFILE_COMPLETED:
            return action.user;

        default:
            return state;
    }
};

const users = (state = initialState.users, action) => {
    switch (action.type) {
        case actionTypes.LIST_USERS_COMPLETED:
            return action.users;

        case actionTypes.DELETE_USER_COMPLETED:
            return state.filter(user => user.id !== action.userId);
            
        default:
            return state;
    }
};

const notificaciones = (state = initialState.notificaciones, action) => {
    switch (action.type) {
        case actionTypes.OBTENER_NOTIFICACIONES_MARCADAS_COMPLETED:
            return action.notificaciones;

        case actionTypes.OBTENER_NOTIFICACIONES_COMPLETED:
            return action.notificaciones;

        case actionTypes.BANEAR_PRODUCTO_COMPLETED:
            return [...state];

        default:
            return state;
    }
};

// Reducer para actualizar la cantidad de notificaciones no leídas
const unreadNotificationsCount = (state = initialState.unreadNotificationsCount, action) => {
    switch (action.type) {
        case actionTypes.GET_UNREAD_NOTIFICATIONS_COUNT_COMPLETED:
            return action.count;  // Actualiza el estado con el nuevo conteo

        default:
            return state;
    }
};


const productosBaneados = (state = initialState.productosBaneados, action) => {
    switch (action.type) {
        case actionTypes.LIST_BANNED_PRODUCTS_COMPLETED:
            return action.productos;

        case actionTypes.DESBANEAR_PRODUCTO_COMPLETED:
            return state.filter(producto => producto.id !== action.productoId);

        default:
            return state;
    }
};

const reducer = combineReducers({
    user,
    users,
    notificaciones,
    unreadNotificationsCount, 
    productosBaneados, 
});

export default reducer;
