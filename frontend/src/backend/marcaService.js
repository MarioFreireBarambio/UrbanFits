import {appFetch, config} from './appFetch';

export const addMarca = (marca, onSuccess, onErrors) => {
  appFetch("/urbanfit/api/marcas/crear", config("POST", marca), onSuccess, onErrors);
  };

  export const getMarca = (id, onSuccess, onErrors) => {
    appFetch(`/urbanfit/api/marcas/${id}`, config("GET"), onSuccess, onErrors);
  };


  export const editMarca = (marca, onSuccess, onErrors) =>{
    appFetch(`/urbanfit/api/marcas/${marca.id}/editar`, config('PUT', marca.formData),
        onSuccess, onErrors);
  };


  export const addProductoToMarca = (marcaId, producto, onSuccess, onErrors) => {
    appFetch(`/urbanfit/api/marcas/${marcaId}/anadir-producto`, config("POST", producto), onSuccess, onErrors);
  };
  
  export const addImagesToProducto = (marcaId, productoId, images, onSuccess, onErrors) => {
    const formData = new FormData();
    images.forEach((image) => {
        formData.append("images", image);
    });

    appFetch(
        `/urbanfit/api/marcas/${marcaId}/producto/${productoId}/anadir-imagenes`,
        config("POST", formData), 
        onSuccess,
        onErrors
    );
};


export const getProductosComingSoon = (marcaId, onSuccess, onErrors) => {
  appFetch(
      `/urbanfit/api/marcas/${marcaId}/coming-soon`,
      config("GET"),
      onSuccess,
      onErrors
  );
};



