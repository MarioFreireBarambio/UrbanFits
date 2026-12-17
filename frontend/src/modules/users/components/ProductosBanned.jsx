import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from "react-router-dom";
import * as actions from '../../users/actions';

import "./ProductosBanned.css";

const ProductosBanned = () => {
    const productosBaneados = useSelector((state) => state.users.productosBaneados);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [delay, setDelay] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            dispatch(actions.listBannedProducts());
        }, 300);
        return () => clearTimeout(timer);
    }, [dispatch]);

    useEffect(() => {
        const spinnerTimer = setTimeout(() => {
            setDelay(false);
        }, 1000);
        return () => clearTimeout(spinnerTimer);
    }, []);

    useEffect(() => {
        if (productosBaneados.length >= 0) {
            setLoading(false);
        }
    }, [productosBaneados]);

    const handleDesbanear = (productoId) => {
        dispatch(actions.desbanearProducto(productoId, () => {
            navigate(`/productos/${productoId}/producto-details`);
        }));
    };

    if (delay || loading) {
        return (
            <div className="d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
                <div className="spinner-border text-danger" role="status">
                    <span className="visually-hidden">Cargando...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="text-center">
            <h2 className="text-white mb-5" style={{
                fontFamily: 'Poppins, sans-serif',
                fontWeight: '900',
                fontSize: '4rem',
                textTransform: 'uppercase',
                textShadow: '3px 3px 5px rgba(0, 0, 0, 0.7)'
            }}>
                Productos Baneados
            </h2>

            {productosBaneados.length > 0 ? (
                <div className="row">
                    {productosBaneados.map((producto, index) => {
                        const imageUrls = producto?.productoImagenDto?.map((imgDto) =>
                            imgDto.image
                                ? `data:image/${imgDto.type};base64,${imgDto.image}`
                                : null
                        ).filter(Boolean);

                        const defaultImage = "/LogoUrbanFits.jpg";
                        const imagesToShow = imageUrls.length > 0 ? imageUrls : [defaultImage];

                        return (
                            <div className="col-md-4 mb-4" key={index}>
                                <div className="card shadow-lg rounded-lg product-card" style={{ overflow: 'hidden' }}>
                                    <Link to={`/productos/${producto.id}/producto-details`} style={{ textDecoration: 'none' }} onClick={() => window.scrollTo(0, 0)}>
                                        <img
                                            src={imagesToShow[0]}
                                            alt={producto.nombre}
                                            className="card-img-top"
                                            style={{ height: '400px', objectFit: 'cover', width: '100%' }}
                                        />
                                    </Link>
                                    <div className="card-body text-start">
                                        <h5 className="card-title">{producto.nombre}</h5>
                                        <p className="card-text">Precio: {producto.precio} €</p>
                                        <button
                                            className="btn btn-dark text-white mt-2"
                                            onClick={() => handleDesbanear(producto.id)}
                                        >
                                            Desbanear
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            ) : (
                <p className="text-muted text-center">No hay productos baneados actualmente.</p>
            )}
        </div>
    );
};

export default ProductosBanned;