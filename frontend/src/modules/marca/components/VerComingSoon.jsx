import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useParams, Link } from "react-router-dom";
import * as actions from '../actions';
import { FaRegHeart, FaHeart } from 'react-icons/fa';

import "./VerComingSoon.css";

const VerComingSoon = () => {
    const { id } = useParams();
    const productos = useSelector((state) => state.marcas.productosComingSoon);
    const marca = useSelector((state) => state.marcas.marca);
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(true);
    const [delay, setDelay] = useState(true);

    const imageDataUrl = marca?.marcaImageDto?.image
        ? `data:image/${marca.marcaImageDto.type};base64,${marca.marcaImageDto.image}`
        : '/LogoUrbanFits.png';

    useEffect(() => {
        const timer = setTimeout(() => {
            dispatch(actions.findProductosComingSoon(id));
        }, 300);
        return () => clearTimeout(timer);
    }, [dispatch, id]);

    useEffect(() => {
        const spinnerTimer = setTimeout(() => {
            setDelay(false);
        }, 1000);
        return () => clearTimeout(spinnerTimer);
    }, []);

    useEffect(() => {
        if (productos.length > 0) {
            setLoading(false); 
        } else if (productos.length === 0) {
            setLoading(false);
        }
    }, [productos]);

    if (delay || loading) {
        return (
            <div className="d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Cargando...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="text-center">
            <div
                className="marca-image-container"
                style={{
                    width: '150px',
                    height: '150px',
                    borderRadius: '50%',
                    overflow: 'hidden',
                    margin: '0 auto 30px',
                }}
            >
                <img
                    src={imageDataUrl}
                    alt={marca?.nombre || 'Marca'}
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                    }}
                />
            </div>

            <h2
                className="text-white mb-5"
                style={{
                    fontFamily: 'Poppins, sans-serif',
                    fontWeight: '900',
                    fontSize: '6rem',
                    letterSpacing: '6px',
                    textTransform: 'uppercase',
                    textShadow: '3px 3px 5px rgba(0, 0, 0, 0.7)',
                }}
            >
                COMING SOON
            </h2>

            {productos.length > 0 ? (
                <div className="row">
                    {productos.map((producto, index) => {
                        const imageUrls = producto?.productoImagenDto?.map((imgDto) =>
                            imgDto.image
                                ? `data:image/${imgDto.type};base64,${imgDto.image}`
                                : null
                        ).filter(Boolean); 

                        const defaultImage = "/LogoUrbanFits.jpg";
                        const imagesToShow = imageUrls.length > 0 ? imageUrls : [defaultImage];

                        return (
                            <div className="col-md-4 mb-4" key={index}>
                                <Link to={`/productos/${producto.id}/producto-details`} style={{ textDecoration: 'none' }}     onClick={() => window.scrollTo(0, 0)}    >
                                    <div className="card shadow-lg rounded-lg product-card" style={{ overflow: 'hidden' }}>
                                        <img
                                            src={imagesToShow[0]} 
                                            alt={producto.nombre}
                                            className="card-img-top"
                                            style={{
                                                height: '400px',
                                                objectFit: 'cover',
                                                width: '100%',
                                                objectPosition: 'center',
                                            }}
                                        />
                                        <div className="card-body text-start">
                                            <h5 className="card-title">{producto.nombre}</h5>
                                            <p className="card-text">Precio estimado: {producto.precio} €</p>

                                            <div className="d-flex align-items-center">
                                                <button
                                                    className="btn"
                                                    style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                                                >
                                                    {producto.likes > 0 ? (
                                                        <FaHeart color="red" size={20} />
                                                    ) : (
                                                        <FaRegHeart color="grey" size={20} />
                                                    )}
                                                </button>
                                                <span className="ms-2">{producto.likes} {producto.likes === 1 ? 'Like' : 'Likes'}</span>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            </div>
                        );
                    })}
                </div>
            ) : (
                <p className="text-muted text-center">
                    {marca?.nombre} está trabajando en próximos artículos. ¡Mantente atento!
                </p>
            )}
        </div>
    );
};

export default VerComingSoon;
