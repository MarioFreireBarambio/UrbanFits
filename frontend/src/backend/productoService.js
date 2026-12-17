import {appFetch, config} from './appFetch';

  export const getProducto = (id, onSuccess, onErrors) => {
    appFetch(`/urbanfit/api/productos/${id}/producto-details`, config("GET"), onSuccess, onErrors);
  };


  export const editProductoMarca = (marcaId, productoId, producto, userId, onSuccess, onErrors) => {
    const configWithHeaders = {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            "userId": userId,
        },
        body: JSON.stringify(producto), 
    };

    appFetch(`/urbanfit/api/marcas/${marcaId}/editar/${productoId}`, configWithHeaders, onSuccess, onErrors);
};


export const eliminarProductoMarca = (marcaId, productoId, userId, onSuccess, onErrors) => {
  const configWithHeaders = {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      "userId": userId,
    },
  };

  appFetch(`/urbanfit/api/marcas/${marcaId}/eliminar/${productoId}`, configWithHeaders, onSuccess, onErrors);
};


export const editProductoImagen = (marcaId, productoId, images, onSuccess, onErrors) => {
  const formData = new FormData();
  images.forEach((image) => {
      formData.append("files", image);
  });

  appFetch(
      `/urbanfit/api/marcas/${marcaId}/editar-imagen/${productoId}`,
      {
          method: "PUT",
          body: formData, 
      },
      onSuccess,
      onErrors
  );
};



export const eliminarImagenProducto = (imageId, onSuccess, onErrors) => {
  const configWithHeaders = {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
  };

  appFetch(`/urbanfit/api/marcas/imagenes/${imageId}`, configWithHeaders, onSuccess, onErrors);
};




export const getProductosFeed = (search, talla, category, minPrecio, maxPrecio, page, size, onSuccess, onErrors) => {
    const params = new URLSearchParams();

    if (search) params.append("search", search);
    if (talla) params.append("talla", talla);
    if (category) params.append("category", category);
    if (minPrecio) params.append("minPrecio", minPrecio);
    if (maxPrecio) params.append("maxPrecio", maxPrecio);
    params.append("page", page || 0);
    params.append("size", size || 10);

    appFetch(`/urbanfit/api/productos/feed?${params.toString()}`, config("GET"), onSuccess, onErrors);
};



export const darLike = (productoId, userId, onSuccess, onErrors) => {
  appFetch(
      `/urbanfit/api/productos/${productoId}/like?userId=${userId}`,
      config("POST"),
      onSuccess,
      onErrors
  );
};

export const quitarLike = (productoId, userId, onSuccess, onErrors) => {
  appFetch(
      `/urbanfit/api/productos/${productoId}/unlike?userId=${userId}`,
      config("DELETE"),
      onSuccess,
      onErrors
  );
};



export const crearComentario = (productoId, userId, comentario, onSuccess, onErrors) => {
  const configWithHeaders = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ comentario }), 
  };

  appFetch(`/urbanfit/api/productos/${productoId}/comentario/crear?userId=${userId}&comentario=${encodeURIComponent(comentario)}`, configWithHeaders, onSuccess, onErrors);
};

export const editarComentario = (comentarioId, userId, comentario, onSuccess, onErrors) => {
  const configWithHeaders = {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ comentario }), 
  };

  appFetch(`/urbanfit/api/productos/${comentarioId}/comentario/editar?userId=${userId}&comentario=${encodeURIComponent(comentario)}`, configWithHeaders, onSuccess, onErrors);
};

export const eliminarComentario = (comentarioId, userId, onSuccess, onErrors) => {
  const configWithHeaders = {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
  };

  appFetch(`/urbanfit/api/productos/${comentarioId}/comentario/eliminar?userId=${userId}`, configWithHeaders, onSuccess, onErrors);
};