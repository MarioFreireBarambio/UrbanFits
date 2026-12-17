import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import * as actions from '../actions';
import ErrorsDisplay from '../../common/components/ErrorsDisplay';
import { FaTrashAlt } from 'react-icons/fa';

const ListaUsuarios = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const users = useSelector(state => state.users.users);
    const currentUser = useSelector(state => state.users.user); 
    const [loading, setLoading] = useState(true);
    const [backendErrors, setBackendErrors] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null); 

    useEffect(() => {
        if (!currentUser || currentUser.role !== "ADMIN") {
            navigate("/"); 
            return;
        }

        dispatch(actions.listUsers(
            () => setLoading(false),
            errors => {
                setBackendErrors(errors);
                setLoading(false);
            }
        ));
    }, [dispatch, currentUser, navigate]);

    const confirmDeleteUser = (user) => {
        setSelectedUser(user);
        setShowModal(true);
    };

    const handleCancelDelete = () => {
        setSelectedUser(null);
        setShowModal(false);
    };

    const handleDeleteUser = () => {
        if (!selectedUser || !currentUser) return;

        const adminId = currentUser.id; 

        dispatch(actions.deleteUser(
            selectedUser.id, 
            adminId, 
            () => {
                setLoading(true);
                dispatch(actions.listUsers(() => setLoading(false))); 
                setShowModal(false); 
                setSelectedUser(null); 
            },
            (errors) => setBackendErrors(errors)
        ));
    };

    if (!currentUser || currentUser.role !== "ADMIN") {
        return null;
    }

    return (
        <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '70vh' }}>
            <div className="card bg-light border-dark shadow-lg p-4" style={{ width: '40rem' }}>
                <h5 className="card-header text-center fs-3 mb-4" style={{ backgroundColor: '#222', color: 'white' }}>
                    Lista de Usuarios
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
                            {users.length > 0 ? (
                                users.map(user => (
                                    <li key={user.id} className="list-group-item d-flex justify-content-between align-items-center">
                                        <div>
                                            {user.firstName} {user.lastName} - {user.email}
                                        </div>
                                        {user.role !== "ADMIN" && (
                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={() => confirmDeleteUser(user)} 
                                            >
                                                <FaTrashAlt />
                                            </button>
                                        )}
                                    </li>
                                ))
                            ) : (
                                <p className="text-center">No hay usuarios disponibles.</p>
                            )}
                        </ul>
                    )}
                </div>
            </div>

            {showModal && selectedUser && (
                <div className="modal fade show d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Confirmar Eliminación</h5>
                                <button type="button" className="btn-close" onClick={handleCancelDelete}></button>
                            </div>
                            <div className="modal-body">
                                <p>¿Estás seguro de que quieres eliminar a este usuario?</p>
                                <p><strong>{selectedUser.firstName} {selectedUser.lastName}</strong></p>
                                <p>Email: <strong>{selectedUser.email}</strong></p>
                            </div>
                            <div className="modal-footer justify-content-center">
                                <button className="btn btn-secondary" onClick={handleCancelDelete}>Cancelar</button>
                                <button className="btn btn-danger" onClick={handleDeleteUser}>Eliminar</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ListaUsuarios;
