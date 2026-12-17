import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import * as userActions from '../../users/actions'; 


import * as actions from '../actions';
import * as carritoActions from '../../carrito/actions'; 
import { FaRegHeart, FaHeart } from 'react-icons/fa';
import './ProductoDetails.css'; 

const ProductoDetails = () => {
    const usuario = useSelector((state) => state.users.user) || { id: 0 };
    const producto = useSelector((state) => state.productos.producto);
    const comentarios = useSelector((state) => state.productos.comentarios); 

    const { id } = useParams();
    const marcaId = useSelector((state) => state.marcas.marca?.marcaImageDto?.marcaId);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [selectedTalla, setSelectedTalla] = useState(null);
    const [activeImageIndex, setActiveImageIndex] = useState(0);
    const [hasLiked, setHasLiked] = useState(false); 
    const [cantidad, setCantidad] = useState(1); 
    const [isTallaVisible, setIsTallaVisible] = useState(false); 
    const [comentarioEditado, setComentarioEditado] = useState(null); 
    const [nuevoComentario, setNuevoComentario] = useState(''); 
    

    const handleBanearProducto = (productoId) => {
        const onSuccess = () => {
            navigate('/');
        };

        const onErrors = (error) => {
            console.error('Error al banear producto:', error);
        };

        dispatch(userActions.banearProducto(productoId, 'incumple la normativa de la app', 1, onSuccess, onErrors));
    };
    
    
    

    const handleEditComment = (comentarioId, comentarioTexto) => {
        setComentarioEditado(comentarioId);
        setNuevoComentario(comentarioTexto);
    };
    
    const handleSaveEditComment = (comentarioId) => {
        if (nuevoComentario.trim()) {
            dispatch(actions.editarComentarioAccion(comentarioId, usuario.id, nuevoComentario));
            setComentarioEditado(null); 
            setNuevoComentario(''); 
        }
    };
    
    const handleCancelEditComment = () => {
        setComentarioEditado(null);  
        setNuevoComentario("");     
    };
    


    useEffect(() => {
        const productoId = Number(id);
        if (!Number.isNaN(productoId)) {
            setLoading(true); 
            dispatch(actions.findProductoById(productoId)); 
        }
    }, [id, dispatch]);

    useEffect(() => {
        if (producto && producto.id === Number(id)) {
            setTimeout(() => setLoading(false), 300); 

            if (producto.likesId?.includes(usuario.id)) {
                setHasLiked(true);
            } else {
                setHasLiked(false);
            }
        }
    }, [producto, id, usuario.id]);

    const handleLikeClick = () => {
        if (hasLiked) {
            dispatch(actions.quitarLikes(producto.id, usuario.id)); 
        } else {
            dispatch(actions.darLikes(producto.id, usuario.id)); 
        }

        setHasLiked(!hasLiked);
    };

    const handleAddToCart = () => {
        if (usuario.id === 0) {
            navigate('/users/login');
            return;
        }
    
        if (selectedTalla) {
            const tallaSeleccionada = producto.tallas.find(t => t.talla === selectedTalla);
            const stockDisponible = tallaSeleccionada?.stock || 0;
    
            if (cantidad <= stockDisponible) {
                dispatch(carritoActions.addProductosCarrito(
                    usuario.id, 
                    tallaSeleccionada.id,
                    cantidad, 
                    () => {
                        navigate(`/carritos/${usuario.id}`);
                    }, 
                    () => {
                        alert('Error al añadir el producto al carrito');
                    }
                ));
            } else {
                alert('Cantidad superior al stock disponible');
            }
        } else {
            alert('Selecciona una talla');
        }
    };
    

    const handleTallaClick = (talla) => {
        if (selectedTalla === talla) {
            setSelectedTalla(null);
            setCantidad(1); 
            setIsTallaVisible(false); 
        } else {
            setSelectedTalla(talla);
            setIsTallaVisible(true); 
        }
    };

    const imageUrls = producto?.productoImagenDto?.map((imgDto) =>
        imgDto.image
            ? `data:image/${imgDto.type};base64,${imgDto.image}`
            : null
    ) || []; 
    
    const defaultImage = "/LogoUrbanFits.jpg"; 
    
    const imagesToShow = imageUrls.length > 0 ? imageUrls : [defaultImage];
    

    const handleAddComment = () => {
        if (nuevoComentario.trim()) {
            dispatch(actions.agregarComentarioAccion(producto.id, usuario.id, nuevoComentario)); 
            setNuevoComentario(''); 
        }
    };
    
    const handleDeleteComment = (commentId) => {
        dispatch(actions.eliminarComentarioAccion(commentId, usuario.id)); 
    };
    


    

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
                <div className="spinner-border" role="status">
                    <span className="sr-only">Cargando...</span>
                </div>
            </div>
        );
    }

    if (!producto) {
        return <div className="text-center mt-5">Producto no encontrado</div>;
    }


    return (
        <div className="container mt-5">
            {producto.estado === 'COMING_SOON' && (
    <div className="text-center mb-3">
        <span className="badge bg-dark" style={{ fontSize: '1.2rem', padding: '10px 20px', borderRadius: '20px' }}>
            Coming Soon
        </span>
    </div>
)}


            {producto.estado === 'BANNED' && (
                        <div className="alert alert-danger text-center" role="alert">
                            <strong>⚠️ Este producto ha sido baneado</strong>. Incumple las normativas de la app. 
                            Por favor, revíselo antes de que sea eliminado.
                        </div>
                    )}
            <div className="shadow-lg p-4" style={{ backgroundColor: 'white' }}>
                <div className="row">
                    <div className="col-lg-6 col-md-6 col-12">
                        <div className="d-flex flex-column align-items-center">
                            <img 
                                src={imagesToShow[activeImageIndex]} 
                                alt={producto.nombre} 
                                className="img-fluid mb-3"
                                style={{ maxHeight: '500px', objectFit: 'cover' }}
                            />
                            <div className="d-flex mt-2">
                                {imageUrls.map((img, index) => (
                                    <img 
                                        key={index} 
                                        src={img} 
                                        alt={`Miniatura ${index + 1}`} 
                                        className={`thumbnail-img mx-1 ${activeImageIndex === index ? 'border border-dark' : ''}`}
                                        style={{ width: '60px', height: '60px', cursor: 'pointer', objectFit: 'cover' }}
                                        onClick={() => setActiveImageIndex(index)}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-6 col-md-6 col-12">
                        <div className="d-flex flex-column align-items-start">
                            <h4 className="mb-2 mt-3" style={{ fontWeight: 'bold', textTransform: 'uppercase' }}>
                                {producto.nombre}
                            </h4>

                            <h5 
                                className="mb-3 nombre-marca" 
                                style={{ fontWeight: 'bold', color: '#333' }}
                            >
                                <Link 
                                    to={`/marcas/marca-details/${producto.marcaId}`} 
                                    style={{ textDecoration: 'none', color: '#333' }}
                                >
                                    {producto.nombreMarca}
                                </Link>
                            </h5>



                            <h5 className="mb-3" style={{ fontWeight: 'bold', color: '#333' }}>
                                {producto.precio} EUR
                            </h5>

                            <hr style={{ border: '1px solid #000', width: '100%' }} />

                            <p className="text-muted mb-3" style={{ lineHeight: '1.6', textAlign: 'left' }}>
                                {producto.descripcion}
                            </p>

                            <hr style={{ border: '1px solid #000', width: '100%' }} />

                            <div className="mt-3 w-100">
                                <div className="d-flex flex-wrap">
                                    {producto.tallas.length > 0 ? (
                                        producto.tallas.map((talla, index) => (
                                            <button 
                                                key={index} 
                                                className={`btn ${selectedTalla === talla.talla ? 'btn-dark' : 'btn-outline-dark'} m-1`}
                                                style={{ minWidth: '50px', borderRadius: '5px', height: '40px' }}
                                                onClick={() => handleTallaClick(talla.talla)}
                                            >
                                                {talla.talla}
                                            </button>
                                        ))
                                    ) : (
                                        <p style={{ color: 'red' }}>No hay tallas disponibles</p>
                                    )}
                                </div>
                            </div>

                            {producto.estado === 'EN_VENTA' && selectedTalla && producto.marcaId !== usuario.id && (
                                <div className={`talla-info ${isTallaVisible ? 'show' : 'hide'}`} style={{ backgroundColor: '#f0f0f0', padding: '10px', borderRadius: '5px' }}>
                                    <p>Stock disponible: {producto.tallas.find(t => t.talla === selectedTalla)?.stock || 0}</p>
                                    <div style={{ textAlign: 'left' }}>
                                        <label>Cantidad:</label>
                                        <input
                                            type="number"
                                            min="1"
                                            max={producto.tallas.find(t => t.talla === selectedTalla)?.stock || 0}
                                            value={cantidad}
                                            onChange={(e) => setCantidad(Number(e.target.value))}
                                            className="form-control w-50"
                                        />
                                    </div>
                                </div>
                            )}

                            {producto.estado !== 'COMING_SOON' && producto.marcaId !== usuario.id && (
                                <button 
                                    className="btn btn-dark mt-3"
                                    onClick={handleAddToCart}
                                    disabled={!selectedTalla}
                                    style={{ color: 'white' }}
                                >
                                    Añadir al carrito
                                </button>
                            )}

                            {producto.estado === 'COMING_SOON' && (
                            <div className="mt-3">
                                {producto.marcaId !== usuario.marca ? (
                                <button
                                    className={`btn ${hasLiked ? 'btn-danger' : 'btn-outline-secondary'}`}
                                    onClick={handleLikeClick}
                                    style={{ display: 'flex', alignItems: 'center', backgroundColor: 'white', border: '1px solid #ccc' }}
                                >
                                    {hasLiked ? <FaHeart color="red" size={30} /> : <FaRegHeart color="grey" size={30} />}
                                </button>
                                ) : (
                                <div>
                                    <p>Likes: {producto.likes}</p>
                                </div>
                                )}
                            </div>
                            )}
                        </div>
                    </div>
                </div>

                <div className="d-flex justify-content-end mt-4">
                    {/* Botón de Editar visible solo si el producto pertenece a la marca del usuario */}
                    {usuario.marca === producto.marcaId && (
                        <button 
                            className="btn btn-light m-1" 
                            onClick={() => navigate(`/marcas/${marcaId}/editar/${producto.id}`)}
                            style={{ width: '40px', height: '40px', display: 'flex', justifyContent: 'center', alignItems: 'center', border: 'none' }}
                        >
                            <i className="fas fa-pencil-alt" style={{ fontSize: '20px', color: 'black' }}></i>
                        </button>
                    )}

                    {/* Botón de Editar Imágenes visible solo si el producto pertenece a la marca del usuario */}
                    {usuario.marca === producto.marcaId && (
                        <button 
                            className="btn btn-light m-1" 
                            onClick={() => navigate(`/marcas/${marcaId}/editar-imagen/${producto.id}`)}
                            style={{ width: '40px', height: '40px', display: 'flex', justifyContent: 'center', alignItems: 'center', border: 'none' }}
                        >
                            <i className="fas fa-images" style={{ fontSize: '20px', color: 'black' }}></i>
                        </button>
                    )}

                    {/* Botón de Eliminar visible solo para ADMIN */}
                    {(usuario?.role === 'ADMIN' || usuario.marca === producto.marcaId) && (
                        <button 
                            className="btn btn-light m-1"
                            onClick={() => navigate(`/marcas/${marcaId}/eliminar/${producto.id}`)}
                            style={{ width: '40px', height: '40px', display: 'flex', justifyContent: 'center', alignItems: 'center', border: 'none' }}
                        >
                            <i className="fas fa-trash" style={{ fontSize: '20px', color: 'black' }}></i>
                        </button>
                    )}

                    {usuario?.role === 'ADMIN' && producto?.estado !== 'BANNED' && (
                        <button 
                            className="btn btn-light m-1"
                            onClick={() => {
                                const isConfirmed = window.confirm("¿Estás seguro de que deseas banear este producto?");
                                if (isConfirmed) {
                                    handleBanearProducto(producto.id);
                                }
                            }}
                            style={{ width: '40px', height: '40px', display: 'flex', justifyContent: 'center', alignItems: 'center', border: 'none' }}
                        >
                            <i className="fas fa-ban" style={{ fontSize: '20px', color: 'red' }}></i>
                        </button>
                    )}
                </div>
                

                {producto.estado === 'COMING_SOON' && (
                <>
                    <hr className="linea-comentarios" />

                    <div className="comentarios-section">
                        <h5 className="comentarios-titulo">Comentarios</h5>

                        <div className="comentarios-list">
                            <div className="comentarios-scroll">
                                {comentarios?.filter((comentario) => comentario.productoId === producto.id)
                                    .reverse() // Esto invierte el orden de los comentarios
                                    .map((comentario) => (
                                    <div key={comentario.id} className="comentario-item mb-3 p-3 border rounded shadow-sm">
                                        <div className="d-flex justify-content-between">
                                            <div className="comentario-texto">
                                                {comentarioEditado === comentario.id ? (
                                                    <div>
                                                        <textarea 
                                                            value={nuevoComentario}
                                                            onChange={(e) => setNuevoComentario(e.target.value)}
                                                            className="form-control mb-2"
                                                        />
                                                        <div>
                                                            <button 
                                                                onClick={() => handleSaveEditComment(comentario.id)}
                                                                className="btn btn-dark me-2 text-white"
                                                            >
                                                                Guardar cambios
                                                            </button>
                                                            <button 
                                                                onClick={() => handleCancelEditComment()}
                                                                className="btn btn-dark text-white"
                                                            >
                                                                Cancelar
                                                            </button>
                                                        </div>
                                                    </div>
                                                ) : (
                                                    <div>
                                                        <p className="comentario-usuario"><strong>{comentario.usuarioNombre}</strong></p>
                                                        <p className="comentario-texto">{comentario.comentario}</p>
                                                    </div>
                                                )}
                                            </div>
                                            <div className="comentario-fecha text-muted">
                                                <p>{new Date(comentario.fechaCreacion).toLocaleString()}</p>
                                            </div>
                                        </div>

                                        {comentario.usuarioId === usuario.id && comentarioEditado !== comentario.id && (
                                            <div className="d-flex justify-content-end">
                                                <button 
                                                    className="btn text-dark me-2 editar-eliminar-boton" 
                                                    onClick={() => handleDeleteComment(comentario.id)}
                                                >
                                                    Eliminar
                                                </button>
                                                <button 
                                                    className="btn text-dark editar-eliminar-boton" 
                                                    onClick={() => handleEditComment(comentario.id, comentario.comentario)}
                                                >
                                                    Editar
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {comentarioEditado === null && (
                            <div className="crear-comentario d-flex align-items-center mt-4">
                                <textarea
                                    className="form-control me-3"
                                    placeholder="Escribe tu comentario"
                                    value={nuevoComentario}
                                    onChange={(e) => setNuevoComentario(e.target.value)}
                                    rows="3"
                                />
                                <button 
                                    className="btn btn-dark rounded-circle d-flex justify-content-center align-items-center" 
                                    onClick={handleAddComment}
                                    style={{
                                        width: '40px',
                                        height: '40px',
                                        padding: '0',
                                        display: 'flex',
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                    }}
                                >
                                    <i className="bi bi-arrow-right" style={{ fontSize: '20px', color: 'white' }}></i> 
                                </button>
                            </div>
                        )}
                    </div>
                </>
            )}


                        
                    </div>

                </div>
    );
};

export default ProductoDetails;