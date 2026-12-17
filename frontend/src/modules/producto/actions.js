import { getProductosFeed, getProducto, editProductoMarca, eliminarProductoMarca, editProductoImagen, eliminarImagenProducto, darLike, quitarLike, crearComentario, editarComentario, eliminarComentario } from "../../backend/productoService";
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

// Acción para completar la carga de productos del feed
const findProductosFeedCompleted = (productos) => ({
    type: FIND_PRODUCTOS_FEED_COMPLETED,
    productos
});

// Acción para obtener productos con imágenes
export const findProductosFeed = (search, talla, category, minPrecio, maxPrecio, page, size) => (dispatch) => {
    getProductosFeed(search, talla, category, minPrecio, maxPrecio, page, size,
        (productos) => {
            dispatch(findProductosFeedCompleted(productos));
        },
        (error) => {
            console.error("Error al obtener productos del feed:", error);
        }
    );
};

// Acción para obtener un producto por ID
const findProductoByIdCompleted = (producto) => ({
    type: FIND_PRODUCTO_BY_ID_COMPLETED,
    producto
});

export const findProductoById = (id) => (dispatch) => {
    getProducto(id,
        (producto) => dispatch(findProductoByIdCompleted(producto)),
        (error) => console.error("Error al obtener producto:", error)
    );
};

// Acción para limpiar producto
export const limpiarProducto = () => ({
    type: LIMPIAR_PRODUCTO,
});

// Acción para editar producto
const editarProductoCompleted = (producto) => ({
    type: EDITAR_PRODUCTO_COMPLETED,
    producto,
});

export const editarProducto = (marcaId, productoId, producto, userId, onSuccess, onErrors) => (dispatch) => {
    editProductoMarca(marcaId, productoId, producto, userId,
        (productoEditado) => {
            dispatch(editarProductoCompleted(productoEditado));
            onSuccess(productoEditado);
        },
        onErrors
    );
};

// Acción para eliminar producto
const eliminarProductoCompleted = (productoId) => ({
    type: ELIMINAR_PRODUCTO_COMPLETED,
    productoId,
});

export const eliminarProducto = (marcaId, productoId, userId, onSuccess, onErrors) => (dispatch) => {
    eliminarProductoMarca(marcaId, productoId, userId,
        () => {
            dispatch(eliminarProductoCompleted(productoId));
            if (onSuccess) onSuccess(productoId);
        },
        onErrors
    );
};

// Acción para editar imágenes del producto
const editarImagenProductoCompleted = (producto) => ({
    type: EDITAR_IMAGEN_PRODUCTO_COMPLETED,
    producto,
});

export const editarImagenProducto = (marcaId, productoId, images, onSuccess, onErrors) => (dispatch) => {
    editProductoImagen(marcaId, productoId, images,
        (productoEditado) => {
            dispatch(editarImagenProductoCompleted(productoEditado));
            onSuccess(productoEditado);
        },
        onErrors
    );
};

export const deleteImage = (id, onSuccess, onErrors) => (dispatch) => {
    eliminarImagenProducto(id, () => {
        dispatch({
            type: ELIMINAR_IMAGEN_PRODUCTO_COMPLETED,
            imageId: id,
        });
        onSuccess();
    }, onErrors);
};



const darLikeProductoCompleted = (productoId, userId) => ({
    type: DAR_LIKE_PRODUCTO_COMPLETED,
    productoId,
    userId
});

export const darLikes = (productoId, userId, onSuccess, onErrors) => (dispatch) => {
    darLike(productoId, userId,
        () => {
            dispatch(darLikeProductoCompleted(productoId, userId));
            if (onSuccess) onSuccess();
        },
        onErrors
    );
};

const quitarLikeProductoCompleted = (productoId, userId) => ({
    type: QUITAR_LIKE_PRODUCTO_COMPLETED,
    productoId,
    userId
});

export const quitarLikes = (productoId, userId, onSuccess, onErrors) => (dispatch) => {
    quitarLike(productoId, userId,
        () => {
            dispatch(quitarLikeProductoCompleted(productoId, userId));
            if (onSuccess) onSuccess();
        },
        onErrors
    );
};


const agregarComentarioCompleted = (comentario) => ({
    type: AGREGAR_COMENTARIO_COMPLETED,
    comentario
});

export const agregarComentarioAccion = (productoId, comentario, userId, onSuccess, onErrors) => (dispatch) => {
    crearComentario(productoId, comentario, userId, 
        (nuevoComentario) => {
            dispatch(agregarComentarioCompleted(nuevoComentario));
            if (onSuccess) onSuccess(nuevoComentario);
        },
        onErrors
    );
};

const editarComentarioCompleted = (comentario) => ({
    type: EDITAR_COMENTARIO_COMPLETED,
    comentario
});

export const editarComentarioAccion = (comentarioId, userId, comentario, onSuccess, onErrors) => (dispatch) => {
    editarComentario(comentarioId, userId, comentario,
        (comentarioEditado) => {
            dispatch(editarComentarioCompleted(comentarioEditado));
            if (onSuccess) onSuccess(comentarioEditado);
        },
        onErrors
    );
};


const eliminarComentarioCompleted = (comentarioId) => ({
    type: ELIMINAR_COMENTARIO_COMPLETED,
    comentarioId
});

export const eliminarComentarioAccion = (comentarioId,userId, onSuccess, onErrors) => (dispatch) => {
    eliminarComentario(comentarioId,userId,
        () => {
            dispatch(eliminarComentarioCompleted(comentarioId));
            if (onSuccess) onSuccess(comentarioId);
        },
        onErrors
    );
};