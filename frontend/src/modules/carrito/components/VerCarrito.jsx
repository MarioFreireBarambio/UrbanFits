import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import * as actions from '../actions';

const VerCarrito = () => {
    const { id } = useParams();
    const carrito = useSelector((state) => state.carritos.carrito);
    const dispatch = useDispatch();
    const [showWarning, setShowWarning] = useState(true);
    const [showPagoInfo, setShowPagoInfo] = useState(false);

    useEffect(() => {
        dispatch(actions.getCarritoAction(id));
    }, [dispatch, id]);

    const getProductImage = (linea) => {
        const imageBase64 = linea?.productoSummaryAndImagenDto?.image;
        const imageType = linea?.productoSummaryAndImagenDto?.type;
        return imageBase64 && imageType
            ? `data:image/${imageType};base64,${imageBase64}`
            : '/LogoUrbanFits.jpg';
    };

    const handleEliminarLinea = (lineaId) => {
        if (!id) return;
        
        dispatch(actions.eliminarLineaCarritoAction(id, lineaId, () => {
            dispatch(actions.getCarritoAction(id)); 
        }, (error) => {
            console.error("Error al eliminar la línea del carrito:", error);
        }));
    };

    const handleActualizarCantidad = (lineaId, nuevaCantidad) => {
        if (!id || nuevaCantidad < 1) return;

        dispatch(actions.actualizarCantidadCarritoAction(id, lineaId, nuevaCantidad, () => {
            dispatch(actions.getCarritoAction(id));
        }, (error) => {
            console.error("Error al actualizar la cantidad:", error);
        }));
    };

    const handleCerrarAdvertencia = () => {
        setShowWarning(false);
    };

    const handleProcederPago = () => {
        setShowPagoInfo(true);
    };

    if (!carrito || carrito.lineasCarrito.length === 0) {
        return (
            <div className="text-center" style={{ padding: '20px', marginTop: '80px' }}>
                <h2
                    className="text-white mb-4"
                    style={{
                        fontFamily: 'Poppins, sans-serif',
                        fontWeight: '900',
                        fontSize: '6rem',
                        letterSpacing: '6px',
                        textTransform: 'uppercase',
                        textShadow: '3px 3px 5px rgba(0, 0, 0, 0.7)',
                    }}
                >
                    CARRITO
                </h2>
                <p className="text-muted" style={{ fontSize: '1.25rem' }}>No tienes productos en el carrito.</p>
            </div>
        );
    }

    return (
        <div className="text-center" style={{ padding: '20px', marginTop: '40px' }}>
            <div style={{ marginBottom: '40px' }}>
                <h2
                    className="text-white mb-4"
                    style={{
                        fontFamily: 'Poppins, sans-serif',
                        fontWeight: '900',
                        fontSize: '6rem',
                        letterSpacing: '6px',
                        textTransform: 'uppercase',
                        textShadow: '3px 3px 5px rgba(0, 0, 0, 0.7)',
                    }}
                >
                    CARRITO
                </h2>
            </div>

            {showWarning && (
                <div className="alert alert-warning alert-dismissible fade show" role="alert">
                    <strong>¡Atención!</strong> Los productos se eliminarán de tu carrito en los próximos 30 minutos si no procedes con la compra.
                    <button type="button" className="btn-close" onClick={handleCerrarAdvertencia}></button>
                </div>
            )}

            <div className="card shadow-lg mb-5" style={{ maxWidth: '1300px', margin: 'auto', paddingTop: '80px' }}>
                <div className="card-body">
                    <div className="row">
                        {carrito.lineasCarrito.map((linea, index) => (
                            <div className="col-md-12 mb-4" key={index}>
                                <div className="card shadow-sm rounded-lg" style={{ backgroundColor: '#fff', border: '1px solid #ddd', borderRadius: '8px', overflow: 'hidden' }}>
                                    <div className="card-body d-flex align-items-center" style={{ padding: '15px', display: 'flex', justifyContent: 'space-between' }}>
                                        <div className="product-image-wrapper" style={{ width: '150px', height: '150px' }}>
                                            <img
                                                src={getProductImage(linea)}
                                                alt={linea.productoSummaryAndImagenDto?.path || 'Producto'}
                                                className="card-img-top"
                                                style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '8px' }}
                                            />
                                        </div>

                                        <div className="product-info d-flex justify-content-between align-items-center" style={{ flex: 1, marginLeft: '20px', marginRight: '20px' }}>
                                            <h5 className="product-name" style={{ fontSize: '1rem', color: '#333' }}>
                                                {linea.nombreProducto || 'Nombre del Producto'}
                                            </h5>

                                            <div className="d-flex align-items-center" style={{ marginLeft: '10px' }}>
                                                <label htmlFor="cantidad" style={{ marginRight: '10px', fontSize: '1rem', color: '#333' }}>Cantidad:</label>
                                                <input
                                                    type="number"
                                                    value={linea.quantity}
                                                    min="1"
                                                    onChange={(e) => handleActualizarCantidad(linea.id, parseInt(e.target.value))}
                                                    style={{
                                                        width: '60px',
                                                        padding: '8px',
                                                        borderRadius: '10px',
                                                        border: '1px solid #ddd',
                                                        textAlign: 'center',
                                                        fontSize: '1rem',
                                                        outline: 'none',
                                                    }}
                                                    className="input-cantidad"
                                                />
                                            </div>

                                            <div className="product-price" style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#333' }}>
                                                {`$ ${(linea.price * linea.quantity).toFixed(2)}`}
                                            </div>

                                            <button 
                                                className="btn btn-white border-0 shadow-sm"
                                                onClick={() => handleEliminarLinea(linea.id)}
                                                style={{
                                                    marginLeft: '10px',
                                                    borderRadius: '50%',
                                                    backgroundColor: '#fff',
                                                    border: '1px solid #000',
                                                    padding: '10px',
                                                    color: '#000',
                                                    transition: 'background-color 0.3s ease',
                                                }}
                                                onMouseOver={(e) => e.target.style.backgroundColor = '#f2f2f2'}
                                                onMouseOut={(e) => e.target.style.backgroundColor = '#fff'}
                                            >
                                                <i className="fas fa-trash" style={{ fontSize: '20px', color: 'black' }}></i>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {showPagoInfo && (
                        <div className="alert alert-info alert-dismissible fade show mt-4" role="alert">
                            El pago no está disponible en esta versión de demostración.
                            <button type="button" className="btn-close" onClick={() => setShowPagoInfo(false)}></button>
                        </div>
                    )}

                    <div className="d-flex justify-content-center align-items-center mt-5">
                        <button className="btn btn-dark" onClick={handleProcederPago}>
                            Proceder al Pago
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VerCarrito;
