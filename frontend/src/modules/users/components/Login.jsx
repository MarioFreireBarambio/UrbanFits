import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

import * as actions from '../actions';
import ErrorsDisplay from '../../common/components/ErrorsDisplay';

const Login = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [userName, setUserName] = useState('');
    const [password, setPassword] = useState('');
    const [backendErrors, setBackendErrors] = useState(null);
    let form;

    const handleSubmit = event => {
        event.preventDefault();

        if (form.checkValidity()) {
            dispatch(actions.login(
                userName.trim(),
                password,
                () => navigate('/'),
                errors => setBackendErrors(errors),
                () => {
                    navigate('/users/login');
                    dispatch(actions.logout());
                }
            ));
        } else {
            setBackendErrors(null);
            form.classList.add('was-validated');
        }
    };

    return (
        <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '70vh' }}>
            <div className="card bg-light border-dark shadow-lg p-4" style={{ maxWidth: '500px', width: '100%' }}>
                <h5 className="card-header text-center fs-3 mb-4" style={{ backgroundColor: '#222', color: 'white' }}>
                    Autenticarse
                </h5>
                <div className="card-body p-3">
                    {backendErrors && (
                        <ErrorsDisplay 
                            backendErrors={backendErrors} 
                            handleCancelClick={() => setBackendErrors(null)} 
                        />
                    )}
                    <form ref={node => (form = node)} className="needs-validation" noValidate onSubmit={handleSubmit}>
                        <div className="form-group mb-4">
                            <label htmlFor="userName" className="col-form-label fs-5 text-left">
                                Nombre de Usuario
                            </label>
                            <input
                                type="text"
                                id="userName"
                                className="form-control form-control-lg"
                                value={userName}
                                onChange={e => setUserName(e.target.value)}
                                autoFocus
                                required
                            />
                            <div className="invalid-feedback mt-2">Campo obligatorio</div>
                        </div>

                        <div className="form-group mb-4">
                            <label htmlFor="password" className="col-form-label fs-5 text-left">
                                Contraseña
                            </label>
                            <input
                                type="password"
                                id="password"
                                className="form-control form-control-lg"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                required
                            />
                            <div className="invalid-feedback mt-2">Campo obligatorio</div>
                        </div>

                        <div className="form-group mb-4 d-flex justify-content-center">
                            <button type="submit" id="loginButton" className="btn btn-dark btn-lg" style={{ width: '150px' }}>
                                Autenticarse
                            </button>
                        </div>
                    </form>

                    <p className="text-center mt-5 text-left">
                        ¿Aún no tienes cuenta? <Link to="/users/signup" className="text-dark">Registrarse</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
