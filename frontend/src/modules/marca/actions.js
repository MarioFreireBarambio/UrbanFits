import { addMarca, getMarca, editMarca, addProductoToMarca, addImagesToProducto, getProductosComingSoon } from "../../backend/marcaService";
import {CREAR_MARCA_COMPLETED,
        FIND_MARCA_BY_ID_COMPLETED,
        LIMPIAR_MARCA, EDITAR_MARCA_COMPLETED,
        CREAR_PRODUCTO_COMPLETED,
        ANADIR_IMAGENES_COMPLETED,
        RESET_PRODUCTO_CREADO,
        FIND_PRODUCTOS_COMING_SOON_COMPLETED} from "./actionTypes";


const crearMarcaCompleted = marca => ({
    type: CREAR_MARCA_COMPLETED,
    marca
});

export const crearMarca = (marca, onSuccess, onErrors) => dispatch =>
    addMarca(marca,
        newMarca => {
            dispatch(crearMarcaCompleted(newMarca));
            window.location.href = `/marcas/marca-details/${newMarca.id}`;
        },
        onErrors
    );



const findMarcaByIdCompleted = marca => ({
    type: FIND_MARCA_BY_ID_COMPLETED,
    marca
    });
        
export const findMarcaById = id => dispatch => {
    getMarca(id,
        marca => dispatch(findMarcaByIdCompleted(marca)));
}        

export const limpiarMarca = () => ({
    type: LIMPIAR_MARCA,
});



export const editMarcaCompleted = marca => ({
    type: EDITAR_MARCA_COMPLETED,
    marca
})

export const editarMarca = (marca, onSuccess, onErrors) => dispatch =>
    editMarca(marca, 
        marca => {
            dispatch(editMarcaCompleted(marca));
            onSuccess();
        },
        onErrors);


const crearProductoCompleted = producto => ({
    type: CREAR_PRODUCTO_COMPLETED,
    producto
    });
        
export const crearProducto = (marcaId, producto, onSuccess, onErrors) => dispatch =>
    addProductoToMarca(marcaId, producto, 
        nuevoProducto => {
            dispatch(crearProductoCompleted(nuevoProducto));
            onSuccess();
        },
        onErrors
    );
    

const anadirImagenesCompleted = producto => ({
    type: ANADIR_IMAGENES_COMPLETED,
    producto  
});

export const anadirImagenesProducto = (marcaId, productoId, images, onSuccess, onErrors) => dispatch => {
    addImagesToProducto(marcaId, productoId, images,
        (productoConImagenes) => {
            dispatch(anadirImagenesCompleted(productoConImagenes));  
            onSuccess(productoConImagenes); 
        },
        onErrors
    );
};

export const resetProductoCreado = () => ({
    type: RESET_PRODUCTO_CREADO,
});



const findProductosComingSoonCompleted = (productos) => ({
    type: FIND_PRODUCTOS_COMING_SOON_COMPLETED,
    productos
});

export const findProductosComingSoon = (marcaId) => (dispatch) => {
    getProductosComingSoon(marcaId,
        (productos) => {
            dispatch(findProductosComingSoonCompleted(productos));
        },
        (error) => {
            console.error("Error al obtener productos coming soon:", error);
        }
    );
};