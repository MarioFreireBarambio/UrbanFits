import { combineReducers } from "redux";
import { 
  FIND_PRODUCTO_BY_ID_COMPLETED, 
  LIMPIAR_PRODUCTO, 
  EDITAR_PRODUCTO_COMPLETED, 
  ELIMINAR_PRODUCTO_COMPLETED, 
  EDITAR_IMAGEN_PRODUCTO_COMPLETED, 
  ELIMINAR_IMAGEN_PRODUCTO_COMPLETED,
  FIND_PRODUCTOS_FEED_COMPLETED,
  DAR_LIKE_PRODUCTO_COMPLETED,
  QUITAR_LIKE_PRODUCTO_COMPLETED,
  AGREGAR_COMENTARIO_COMPLETED,
  ELIMINAR_COMENTARIO_COMPLETED,
  EDITAR_COMENTARIO_COMPLETED
} from "./actionTypes";

const initialState = {
  producto: null,
  productosFeed: [],
  comentarios: []  // Nueva propiedad para manejar los comentarios
};

// Reducer para manejar los productos
const producto = (state = initialState.producto, action) => {
  switch (action.type) {
    case FIND_PRODUCTO_BY_ID_COMPLETED:
      return action.producto;

    case EDITAR_PRODUCTO_COMPLETED:
      return action.producto;

    case LIMPIAR_PRODUCTO:
      return null;

    case ELIMINAR_PRODUCTO_COMPLETED:
      return state && state.id === action.productoId ? null : state;

    case EDITAR_IMAGEN_PRODUCTO_COMPLETED:
      return state ? { ...state, imagen: action.producto.imagen } : state;

    case ELIMINAR_IMAGEN_PRODUCTO_COMPLETED:
      return state
        ? {
            ...state,
            productoImagenDto: state.productoImagenDto.filter(
              (image) => image.id !== action.imageId
            ),
          }
        : state;

    case DAR_LIKE_PRODUCTO_COMPLETED:
      return state && state.id === action.productoId
        ? { ...state, likes: [...state.likes, action.userId] }
        : state;

    case QUITAR_LIKE_PRODUCTO_COMPLETED:
      return state && state.id === action.productoId
        ? { 
            ...state, 
            likes: state.likes.filter(userId => userId !== action.userId) 
          }
        : state;

    default:
      return state;
  }
};

// Reducer para manejar la lista de productos del feed
const productosFeed = (state = initialState.productosFeed, action) => {
  switch (action.type) {
    case FIND_PRODUCTOS_FEED_COMPLETED:
      return action.productos;

    default:
      return state;
  }
};

// Reducer para manejar los comentarios
const comentarios = (state = initialState.comentarios, action) => {
  switch (action.type) {
    case AGREGAR_COMENTARIO_COMPLETED:
      return [...state, action.comentario];  // Agrega el nuevo comentario a la lista

    case EDITAR_COMENTARIO_COMPLETED:
      return state.map(comentario =>
        comentario.id === action.comentario.id ? { ...comentario, ...action.comentario } : comentario
      );  // Edita el comentario que coincide con el id

    case ELIMINAR_COMENTARIO_COMPLETED:
      return state.filter(comentario => comentario.id !== action.comentarioId);  // Elimina el comentario con el id especificado

    default:
      return state;
  }
};

// Combinación de reducers
const reducer = combineReducers({
  producto,
  productosFeed,
  comentarios,  // Agregamos el reducer de comentarios
});

export default reducer;
