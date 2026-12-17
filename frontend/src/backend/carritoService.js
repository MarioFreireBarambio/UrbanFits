import { appFetch, config } from './appFetch';

export const addProductoCarrito = (usuarioId, productoTallaId, cantidad, onSuccess, onErrors) => {
  const params = new URLSearchParams({
    usuarioId,        
    productoTallaId,  
    cantidad          
  });

  appFetch(`/urbanfit/api/carritos/add?${params.toString()}`, config("POST"), onSuccess, onErrors);
};

export const verCarrito = (usuarioId, onSuccess, onErrors) => {
  appFetch(`/urbanfit/api/carritos/${usuarioId}`, config("GET"), onSuccess, onErrors);
};

export const eliminarLineaCarrito = (usuarioId, lineaCarritoId, onSuccess, onErrors) => {
  const params = new URLSearchParams({ usuarioId });

  appFetch(`/urbanfit/api/carritos/eliminar/${lineaCarritoId}?${params.toString()}`, config("DELETE"), onSuccess, onErrors);
};

export const actualizarCantidadCarrito = (usuarioId, lineaCarritoId, nuevaCantidad, onSuccess, onErrors) => {
  const params = new URLSearchParams({
    usuarioId,
    nuevaCantidad
  });

  appFetch(`/urbanfit/api/carritos/actualizar/${lineaCarritoId}?${params.toString()}`, config("PUT"), onSuccess, onErrors);
};
