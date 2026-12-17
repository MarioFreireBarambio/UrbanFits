import { combineReducers } from 'redux';

import app from '../modules/app';
import users from '../modules/users';
import marcas from '../modules/marca';
import producto from '../modules/producto';
import carrito from '../modules/carrito';


const rootReducer = combineReducers({
    app: app.reducer,
    users: users.reducer,
    marcas: marcas.reducer,
    productos: producto.reducer,
    carritos: carrito.reducer
});

export default rootReducer;