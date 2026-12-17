import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useParams, useNavigate, Link } from 'react-router-dom';
import * as actions from '../actions';

import "./MarcaDetails.css";

const MarcaDetails = () => {
    const marca = useSelector((state) => state.marcas.marca);
    const navigate = useNavigate();
    const { id } = useParams();
    const currentUser = useSelector((state) => state.users.user)|| { id: 0 };

    
    const [loading, setLoading] = useState(false);  
    const imageDataUrl = marca?.marcaImageDto?.image
        ? `data:image/${marca.marcaImageDto.type};base64,${marca.marcaImageDto.image}`
        : 'ruta/a/imagen/por_defecto.png';

    const dispatch = useDispatch();

    useEffect(() => {
        const marcaId = Number(id);
        if (!Number.isNaN(marcaId)) {
            setLoading(true); 
            const timer = setTimeout(() => {
                dispatch(actions.findMarcaById(marcaId));
            }, 300);
            return () => clearTimeout(timer);
        }
    }, [id, dispatch]);

    useEffect(() => {
        if (marca) {
            const timer = setTimeout(() => {
                setLoading(false); 
            }, 300); 
            return () => clearTimeout(timer);
        }
    }, [marca]);

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
                <div className="spinner-border text-dark" role="status">
                    <span className="visually-hidden">Cargando...</span>
                </div>
            </div>
        );
    }

    if (!marca) {
        return null;  
    }

    const productosVenta = marca.productosVenta || [];

    const handleEditClick = () => {
        window.scrollTo(0, 0);
        navigate(`/marcas/${id}/editar`);
    };

    const handleAddProductClick = () => {
        window.scrollTo(0, 0);
        navigate(`/marcas/${id}/anadir-producto`);
    };

    const handleComingSoonClick = () => {
        if (!currentUser) {
            navigate('/users/login');
        } else {
            window.scrollTo(0, 0);
            navigate(`/marcas/${id}/coming-soon`);
        }
    };

    const getProductImage = (producto) => {
        const imageBase64 = producto?.productoSummaryAndImagenDto?.image;
        const imageType = producto?.productoSummaryAndImagenDto?.type;
        return imageBase64 && imageType
            ? `data:image/${imageType};base64,${imageBase64}`
            : '/LogoUrbanFits.jpg';
    };

    const isOwner = marca.userId === currentUser.id;

    return (
        <div className="container">
            <div className="card shadow-lg mb-5" style={{ maxWidth: '1300px', margin: 'auto' }}>
                <div className="card-body">
                    <div style={{ display: 'flex', justifyContent: 'flex-end', position: 'absolute', top: '10px', right: '20px' }}>
                        {isOwner && (
                            <button
                                className="btn"
                                style={{
                                    fontSize: '1.5rem',
                                    color: 'black',
                                    width: '50px',
                                    height: '50px',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    backgroundColor: 'black',
                                    border: 'none',
                                }}
                                onClick={handleEditClick}
                            >
                                <i className="fas fa-pencil-alt" style={{ color: 'white' }}></i>
                            </button>
                        )}
                    </div>

                    <div className="row align-items-center">
                        <div className="col-md-4">
                            <img
                                src={imageDataUrl}
                                alt={marca.nombre}
                                className="img-fluid rounded-circle shadow-lg"
                                style={{
                                    maxHeight: '500px',
                                    width: 'auto',
                                    objectFit: 'cover',
                                    marginRight: '70px',
                                    transition: 'transform 0.3s ease',
                                    borderRadius: '50%',
                                    border: '5px solid #f2f2f2',
                                }}
                            />
                        </div>
                        <div className="col-md-8 text-start" style={{ paddingRight: '20px', paddingLeft: '80px' }}> 
                            <h5 className="card-title" style={{
                                fontFamily: 'Poppins, sans-serif',
                                fontWeight: '900',
                                fontSize: '3rem',
                                letterSpacing: '6px',
                                textTransform: 'uppercase',
                                textShadow: '3px 3px 5px rgba(188, 187, 187, 0.7)',
                                color: 'black',
                                padding: '10px',
                                WebkitTextStroke: '2px black',
                            }}>
                                {marca.nombre}
                            </h5>

                            <div style={{
                                fontSize: '1.2rem', 
                                width: '650px',
                                height: '270px',
                                overflowY: 'auto',
                                whiteSpace: 'pre-wrap',
                                wordWrap: 'break-word',
                                padding: '10px',
                                borderRadius: '5px',
                                marginTop: '10px',
                            }}>
                                {marca.descripcion}
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            <hr className="my-5" style={{ borderWidth: '5px', borderColor: '#ccc' }} />

            <div className="card shadow-lg mb-5" style={{ maxWidth: '1300px', margin: 'auto' }}>
                <div className="d-flex justify-content-center mb-4">
                    <h5 style={{
                        fontFamily: 'Poppins, sans-serif',
                        fontWeight: '900',
                        fontSize: '6rem',
                        letterSpacing: '6px',
                        textTransform: 'uppercase',
                        textShadow: '3px 3px 5px rgba(188, 187, 187, 0.7)',
                        color: 'black',
                        marginBottom: '0'
                    }}>
                        CATÁLOGO
                    </h5>
                </div>
                <div className="card-body">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                        <div className="d-flex justify-content-end w-100">
                            {isOwner && (
                                <button
                                    className="btn btn-dark me-3"
                                    style={{
                                        width: '50px',
                                        height: '50px',
                                        borderRadius: '50%',
                                        fontSize: '1.5rem',
                                        display: 'flex',
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        padding: '0',
                                        border: 'none',
                                    }}
                                    onClick={handleAddProductClick}
                                >
                                    <i className="fas fa-plus" style={{ color: 'white' }}></i>
                                </button>
                            )}
                                {currentUser.id !== 0 && (
                                    <button
                                        className="btn btn-coming-soon"
                                        style={{
                                            fontSize: '1.25rem',
                                            padding: '10px 20px',
                                            borderRadius: '25px',
                                            backgroundColor: 'black',
                                            color: 'white',
                                            border: 'none',
                                            cursor: 'pointer',
                                        }}
                                        onClick={handleComingSoonClick}
                                    >
                                        Coming Soon
                                    </button>
                                )}

                        </div>
                    </div>

                    <div className="mt-5">
                        {productosVenta.length > 0 ? (
                            <div className="row">
                                {productosVenta.map((producto, index) => {
                                    if (producto.estado === 'BANNED' && !isOwner) {
                                        return null;
                                    }
                                    
                                    return (
                                        <div className="col-md-4 mb-4" key={index}>
    <Link 
        to={`/productos/${producto.id}/producto-details`} 
        style={{ textDecoration: 'none' }}
        onClick={() => window.scrollTo(0, 0)}
    >
        <div className={`card product-card shadow-sm rounded-lg ${producto.estado === 'BANNED' && isOwner ? 'banned-product' : ''}`} style={{
backgroundColor: producto.estado === 'BANNED' ? '#800000' : '#fff',
border: '1px solid #ddd',
            borderRadius: '8px',
            overflow: 'hidden',
            minHeight: '400px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
        }}>
            <div
                className="product-image-wrapper"
                style={{
                    height: '400px',
                    overflow: 'hidden',
                    position: 'relative',
                    borderBottom: '1px solid #ddd',
                }}
            >
                <img
                    src={getProductImage(producto)}
                    alt={producto.nombre}
                    className="card-img-top"
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 0.3s ease',
                    }}
                />
            </div>
            <div className="card-body text-start" style={{ padding: '15px' }}>
            
            {producto.estado === 'BANNED' ? (
            <h5 className="card-title" style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '5px', color: '#fff' }}>
            {producto.nombre}
            </h5>
                ) : (
                    <h5 className="card-title" style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '5px', color: 'black' }}>
                    {producto.nombre}
                </h5>
                )}

                {/* Mostrar el mensaje de Producto Baneado en lugar del precio */}
                {producto.estado === 'BANNED' ? (
                    <p className="card-text" style={{ fontSize: '1rem', color: '#fff' }}>
                        PRODUCTO BANEADO
                    </p>
                ) : (
                    <p className="card-text" style={{ fontSize: '1rem', color: '#666' }}>
                        Precio: {producto.precio} €
                    </p>
                )}
            </div>
        </div>
    </Link>
</div>

                                    );
                                })}
                            </div>
                        ) : (
                            <p className="text-muted">No hay productos todavía</p>
                        )}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default MarcaDetails;
