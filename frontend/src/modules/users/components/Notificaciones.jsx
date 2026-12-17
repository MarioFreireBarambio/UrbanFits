import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import * as actions from '../actions'; 
import ErrorsDisplay from '../../common/components/ErrorsDisplay';

import "./Notificaciones.css";

const Notificaciones = () => {
    const dispatch = useDispatch();
    const notificaciones = useSelector(state => state.users.notificaciones);  
    const currentUser = useSelector(state => state.users.user); 
    const [loading, setLoading] = useState(true);
    const [backendErrors, setBackendErrors] = useState(null);

    useEffect(() => {
        if (!currentUser) return;

        dispatch(actions.obtenerNotificacionesMarcadas(
            currentUser.id,
            () => setLoading(false),  
            errors => {
                setBackendErrors(errors);
                setLoading(false);
            }
        ));
    }, [dispatch, currentUser]);

    if (!currentUser) {
        return null; 
    }

    return (
        <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '70vh' }}>
            <div className="card bg-light border-dark shadow-lg p-4" style={{ width: '40rem' }}>
                <h5 className="card-header text-center fs-3 mb-4" style={{ backgroundColor: '#222', color: 'white' }}>
                    Notificaciones
                </h5>
                <div className="card-body p-3">
                    {backendErrors && (
                        <ErrorsDisplay 
                            backendErrors={backendErrors} 
                            handleCancelClick={() => setBackendErrors(null)} 
                        />
                    )}

                    {loading ? (
                        <p className="text-center">Cargando...</p>
                    ) : (
                        <ul className="list-group">
                            {notificaciones && notificaciones.length > 0 ? (
                                notificaciones.map(notificacion => (
                                    <Link 
                                        key={notificacion.id} 
                                        to={`/productos/${notificacion.productoId}/producto-details/`} 
                                        className="notificacion-link"
                                    >
                                        <li className="list-group-item d-flex flex-column justify-content-between align-items-start mb-3 p-3">
                                            <div>
                                                <strong>Baneo de: {notificacion.productoNombre}</strong>
                                            </div>
                                            <div className="mb-2">
                                                {notificacion.mensaje ? (
                                                    <p>{notificacion.mensaje}</p>
                                                ) : (
                                                    <p><strong>Motivo:</strong> No disponible</p>
                                                )}
                                            </div>
                                            <div className="text-muted" style={{ fontSize: '0.9rem' }}>
                                                {new Date(notificacion.fechaCreacion).toLocaleString()}
                                            </div>
                                        </li>
                                    </Link>
                                ))
                            ) : (
                                <p className="text-center">No hay notificaciones disponibles.</p>
                            )}
                        </ul>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Notificaciones;
