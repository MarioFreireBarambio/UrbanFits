import { useState, useEffect } from 'react'; 
import { useSelector, useDispatch } from 'react-redux'; 
import { Link } from 'react-router-dom'; 
import { Dropdown } from 'react-bootstrap'; 
import { deleteUser, getUnreadNotificationsCount } from '../../users/actions'; 
import { findMarcaById } from '../../marca/actions'; 

import users from '../../users';

import "./Header.css";

const Header = () => {
    const dispatch = useDispatch();
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const userName = useSelector(users.selectors.getUserName);
    const userId = useSelector((state) => state.users.user?.id);
    const userRole = useSelector((state) => state.users.user?.role); 

    const marcaUserId = useSelector((state) => state.users.user?.marca);

    const unreadNotificationsCount = useSelector((state) => state.users.unreadNotificationsCount);

    useEffect(() => {
        if (marcaUserId) {
            dispatch(findMarcaById(marcaUserId));
        }
        if (userId) {
            dispatch(getUnreadNotificationsCount(userId));
        }
    }, [marcaUserId, userId, dispatch]);

    const handleDeleteAccount = () => {
        const isConfirmed = window.confirm("¿Estás seguro de que deseas eliminar tu cuenta? Esta acción es irreversible.");

        if (isConfirmed && userId) {
            const adminId = 1; 
            dispatch(deleteUser(userId, adminId, () => {
                window.location.href = '/'; 
            }, (error) => {
                console.error('Error al eliminar cuenta:', error);
            }));
        }
    };

    const handleClickNotifications = () => {
        if (userId) {
            dispatch(getUnreadNotificationsCount(userId));
        }
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-light">
            <Link to="/" style={{ margin: "0 23px 0 15px" }} onClick={() => window.scrollTo(0, 0)}>
                <img src="/urban.jpg" alt="UrbanFits Logo" style={{ height: "50px" }} />
            </Link>

            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                <span className="navbar-toggler-icon"></span>
            </button>

            <div className="collapse navbar-collapse" id="navbarSupportedContent">
                <ul className="navbar-nav mr-auto">
                    {userName ? (
                        <>
                            <li className="nav-item dropdown" style={{ marginRight: '10px' }}>
                                <Dropdown alignRight show={isDropdownOpen} onToggle={() => setIsDropdownOpen(!isDropdownOpen)}>
                                    <Dropdown.Toggle
                                        variant="link"
                                        id="loginDisplay"
                                        className="nav-link"
                                        style={{
                                            fontSize: "1.4rem",
                                            fontWeight: "bold",
                                            color: "#333",
                                            padding: "10px 15px",
                                            borderRadius: "30px",
                                            transition: "background-color 0.3s ease"
                                        }}
                                        onMouseEnter={(e) => e.target.style.backgroundColor = '#f0f0f0'}
                                        onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}>
                                        <span className="fa-solid fa-user" style={{ color: 'black' }}></span>&nbsp;{userName}
                                    </Dropdown.Toggle>

                                    <Dropdown.Menu style={{ borderRadius: "10px", padding: "10px", fontSize: "1.2rem", boxShadow: "0 8px 16px rgba(0, 0, 0, 0.1)" }}>
                                        <Dropdown.Item as={Link} to="/users/update-profile">
                                            <span className="fa-solid fa-pen"></span>&nbsp;Editar Perfil
                                        </Dropdown.Item>
                                        <Dropdown.Item as={Link} to="/users/change-password">
                                            <span className="fa-solid fa-lock"></span>&nbsp;Cambiar Contraseña
                                        </Dropdown.Item>

                                        {userRole === "ADMIN" && (
                                    <>
                                        <Dropdown.Item as={Link} to="/users/usuarios">
                                            <span className="fa-solid fa-users"></span>&nbsp;Gestión Usuarios
                                        </Dropdown.Item>
                                        <Dropdown.Item as={Link} to="/users/list-banned">
                                            <span className="fa-solid fa-boxes-stacked"></span>&nbsp;Gestión Productos
                                        </Dropdown.Item>
                                    </>
                                )}


                                        {userRole !== "ADMIN" && !marcaUserId && (
                                            <Dropdown.Item as={Link} to="/marcas/crear">
                                                <span className="fa-solid fa-plus"></span>&nbsp;Crear Marca
                                            </Dropdown.Item>
                                        )}

                                        {userRole !== "ADMIN" && marcaUserId && (
                                            <Dropdown.Item as={Link} to={`/marcas/marca-details/${marcaUserId}`}>
                                                <span className="fa-solid fa-eye"></span>&nbsp;Ver Marca
                                            </Dropdown.Item>
                                        )}

                                        <Dropdown.Divider />

                                        <Dropdown.Item as={Link} to="/users/logout" style={{ color: "red" }}>
                                            <span className="fa-solid fa-door-open"></span>&nbsp;LogOut
                                        </Dropdown.Item>
                                        <Dropdown.Item onClick={handleDeleteAccount} style={{ color: "red" }}>
                                            <span className="fa-solid fa-trash"></span>&nbsp;Eliminar Cuenta
                                        </Dropdown.Item>
                                    </Dropdown.Menu>
                                </Dropdown>
                            </li>

                            <div className="d-flex align-items-center" style={{ marginRight: '20px' }}>
                            {userRole !== "ADMIN" && (
                                <Link
                                    to={`/users/${userId}/notificacionesMarcadas`}
                                    className={`nav-link ${unreadNotificationsCount > 0 ? 'bounce-animation' : ''}`}
                                    style={{ fontSize: "1.3rem", position: "relative" }}
                                    onClick={handleClickNotifications}
                                >
                                    <span className="fa-solid fa-envelope" style={{ fontSize: "1.5rem" }}></span>
                                    {unreadNotificationsCount > 0 && (
                                        <span className="badge bounce-animation" style={{
                                            backgroundColor: "#800000",
                                            color: "white",
                                            fontSize: "0.9rem",
                                            position: "absolute",
                                            top: "-5px",
                                            right: "-8px",
                                            borderRadius: "50%",
                                            padding: "5px 8px",
                                            minWidth: "20px",
                                            textAlign: "center"
                                        }}>
                                            {unreadNotificationsCount}
                                        </span>
                                    )}
                                </Link>
                            )}

                                {!isDropdownOpen && (
                                    <div className="d-flex align-items-center ms-3">
                                        {(userRole !== "ADMIN" && !marcaUserId) && (
                                            <Link to="/marcas/crear" style={{ fontSize: "1rem", color: "#333", fontWeight: "500", textDecoration: "none" }}
                                                onMouseEnter={(e) => e.target.style.textDecoration = 'underline'}
                                                onMouseLeave={(e) => e.target.style.textDecoration = 'none'}>
                                                <span className="fa-solid fa-plus"></span>&nbsp;Crear Marca
                                            </Link>
                                        )}

                                        {(userRole !== "ADMIN" && marcaUserId) && (
                                            <Link to={`/marcas/marca-details/${marcaUserId}`} style={{ fontSize: "1rem", color: "#333", fontWeight: "500", textDecoration: "none", marginLeft: "12px" }}
                                                onMouseEnter={(e) => e.target.style.textDecoration = 'underline'}
                                                onMouseLeave={(e) => e.target.style.textDecoration = 'none'}>
                                                <span className="fa-solid fa-eye"></span>&nbsp;Ver Marca
                                            </Link>
                                        )}
                                    </div>
                                )}
                            </div>
                        </>
                    ) : (
                        <>
                            <li className="nav-item">
                                <Link className="nav-link" id="loginLink" to="/users/login" style={{ fontSize: "1.3rem", marginRight: "20px" }}>
                                    Login
                                </Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" id="signUpLink" to="/users/signup" style={{ fontSize: "1.3rem", marginRight: "20px" }}>
                                    Sign Up
                                </Link>
                            </li>
                        </>
                    )}
                </ul>

                {userRole !== "ADMIN" && (
                    <div className="ms-auto" style={{ marginRight: "20px" }}>
                        <Link
                            className="nav-link"
                            to={userId ? `/carritos/${userId}` : "/users/login"}
                            style={{ fontSize: "1.3rem", fontWeight: "500", display: "flex", alignItems: "center" }}
                            onClick={() => window.scrollTo(0, 0)}
                        >
                            <span className="fa-solid fa-cart-shopping" style={{ fontSize: "1.5rem" }}></span>
                        </Link>
                    </div>
                )}

            </div>
        </nav>
    );
};

export default Header;