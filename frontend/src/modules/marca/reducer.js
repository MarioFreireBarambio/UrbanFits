import { combineReducers } from "redux";
import { 
    CREAR_MARCA_COMPLETED, 
    FIND_MARCA_BY_ID_COMPLETED, 
    LIMPIAR_MARCA, 
    EDITAR_MARCA_COMPLETED,
    CREAR_PRODUCTO_COMPLETED,
    ANADIR_IMAGENES_COMPLETED,
    RESET_PRODUCTO_CREADO,
    FIND_PRODUCTOS_COMING_SOON_COMPLETED
} from "./actionTypes";

const initialState = {
    marca: null,
    producto: null,
    productosComingSoon: []
};

const marca = (state = initialState.marca, action) => {
    switch (action.type) {
        case CREAR_MARCA_COMPLETED:
        case FIND_MARCA_BY_ID_COMPLETED:
        case EDITAR_MARCA_COMPLETED:

            return action.marca;
        case LIMPIAR_MARCA:
            return null; 
        default:
            return state;
    }
};

const producto = (state = initialState.producto, action) => {
    switch (action.type) {
        case CREAR_PRODUCTO_COMPLETED:
            return action.producto;
        case ANADIR_IMAGENES_COMPLETED:  
            return {
                ...state,
                ...action.producto  
            };
        case RESET_PRODUCTO_CREADO:
            return null;
        default:
            return state;
    }
};

const productosComingSoon = (state = initialState.productosComingSoon, action) => {
    switch (action.type) {
        case FIND_PRODUCTOS_COMING_SOON_COMPLETED:
            return action.productos;
        default:
            return state;
    }
};

const reducer = combineReducers({
    marca,
    producto,
    productosComingSoon
});

export default reducer;
