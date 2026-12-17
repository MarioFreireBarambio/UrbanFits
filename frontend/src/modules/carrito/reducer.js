import { combineReducers } from "redux";
import { 
  ADD_PRODUCTO_CARRITO_COMPLETED, 
  GET_CARRITO_COMPLETED, 
  ELIMINAR_LINEA_CARRITO_COMPLETED,
  ACTUALIZAR_CANTIDAD_CARRITO_COMPLETED
} from "./actionTypes";

const initialState = {
  carrito: {
    id: null,
    usuarioId: null,
    lineasCarrito: []  
  }
};

// Reducer para manejar el carrito
const carrito = (state = initialState.carrito, action) => {
  switch (action.type) {
    case ADD_PRODUCTO_CARRITO_COMPLETED:
    case GET_CARRITO_COMPLETED:
      return {
        ...state,
        ...action.carrito,
        lineasCarrito: action.carrito.lineasCarrito ?? []
      };

    case ELIMINAR_LINEA_CARRITO_COMPLETED:
      return {
        ...state,
        lineasCarrito: state.lineasCarrito.filter(
          (linea) => linea.id !== action.lineaCarritoId
        ),
      };

    case ACTUALIZAR_CANTIDAD_CARRITO_COMPLETED:
      return {
        ...state,
        lineasCarrito: state.lineasCarrito.map(linea => 
          linea.id === action.carrito.id ? { ...linea, cantidad: action.carrito.cantidad } : linea
        )
      };

    default:
      return state;
  }
};

const reducer = combineReducers({
  carrito
});

export default reducer;
