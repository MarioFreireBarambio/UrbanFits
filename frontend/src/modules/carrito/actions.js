import { 
    addProductoCarrito,
    verCarrito,
    eliminarLineaCarrito,
    actualizarCantidadCarrito

} from "../../backend/carritoService";

import { 
    ADD_PRODUCTO_CARRITO_COMPLETED,
    GET_CARRITO_COMPLETED,
    ELIMINAR_LINEA_CARRITO_COMPLETED,
    ACTUALIZAR_CANTIDAD_CARRITO_COMPLETED
} from "./actionTypes";


const addProductoCarritoCompleted = (carrito) => ({
    type: ADD_PRODUCTO_CARRITO_COMPLETED,
    carrito
  });
  
  export const addProductosCarrito = (usuarioId, productoTallaId, cantidad, onSuccess, onErrors) => dispatch => {
    addProductoCarrito(usuarioId, productoTallaId, cantidad,
      (carritoActualizado) => {
        dispatch(addProductoCarritoCompleted(carritoActualizado));
        dispatch(getCarritoAction(usuarioId)); 

        onSuccess();
      },
      onErrors
    );
  };

const getCarritoCompleted = (carrito) => ({
    type: GET_CARRITO_COMPLETED,
    carrito
});

export const getCarritoAction = (usuarioId) => (dispatch) => {
    if (!usuarioId) {
        console.error("Error: usuarioId es requerido para obtener el carrito.");
        return;
    }

    verCarrito(
        usuarioId,  
        (carrito) => {
            dispatch(getCarritoCompleted(carrito));
        },
        (error) => {
            console.error("Error al obtener el carrito:", error);
        }
    );
};


const eliminarLineaCarritoCompleted = (carrito) => ({
    type: ELIMINAR_LINEA_CARRITO_COMPLETED,
    carrito
});


export const eliminarLineaCarritoAction = (usuarioId, lineaId, onSuccess, onErrors) => dispatch => {
    eliminarLineaCarrito(usuarioId, lineaId,  
        (lineaCarritoId) => {  
            dispatch(eliminarLineaCarritoCompleted(lineaCarritoId));  
            dispatch(getCarritoAction(usuarioId)); 
            onSuccess();
        },
        onErrors
    );
};


const actualizarCantidadCarritoCompleted = (carrito) => ({
    type: ACTUALIZAR_CANTIDAD_CARRITO_COMPLETED,
    carrito
  });
  
  export const actualizarCantidadCarritoAction = (usuarioId, lineaCarritoId, nuevaCantidad, onSuccess, onErrors) => dispatch => {
    actualizarCantidadCarrito(usuarioId, lineaCarritoId, nuevaCantidad, 
      (carritoActualizado) => {
        dispatch(actualizarCantidadCarritoCompleted(carritoActualizado));
        onSuccess();
      },
      onErrors
    );
  };

