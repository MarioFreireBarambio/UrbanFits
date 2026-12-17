import { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';

import * as actions from '../actions';
import ErrorsDisplay from '../../common/components/ErrorsDisplay';

const SignUp = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [userName, setUserName] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [backendErrors, setBackendErrors] = useState(null);
    const [passwordsDoNotMatch, setPasswordsDoNotMatch] = useState(false);
    let form;
    let confirmPasswordInput;

    useEffect(() => {
        if (backendErrors) {
            window.scrollTo(0, 0);
        }
    }, [backendErrors]);

    const handleSubmit = event => {
        event.preventDefault();
        if (form.checkValidity() && checkConfirmPassword()) {
            dispatch(actions.signUp(
                {
                    userName: userName.trim(),
                    password: password,
                    firstName: firstName.trim(),
                    lastName: lastName.trim(),
                    email: email.trim(),
                },
                () => navigate('/'),
                errors => setBackendErrors(errors),
                () => {
                    navigate('/users/api/login');
                    dispatch(actions.logout());
                }
            ));
        } else {
            setBackendErrors(null);
            form.classList.add('was-validated');
        }
    };

    const checkConfirmPassword = () => {
        if (password !== confirmPassword) {
            confirmPasswordInput.setCustomValidity('error');
            setPasswordsDoNotMatch(true);
            return false;
        } else {
            return true;
        }
    };

    const handleConfirmPasswordChange = value => {
        confirmPasswordInput.setCustomValidity('');
        setConfirmPassword(value);
        setPasswordsDoNotMatch(false);
    };

    return (
        <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '70vh' }}>
            <div className="card bg-light border-dark shadow-lg p-4" style={{ width: '40rem' }}>
                <h5 className="card-header text-center fs-3 mb-4" style={{ backgroundColor: '#222', color: 'white' }}>
                    Registrarse
                </h5>
                <div className="card-body p-3">
                    {backendErrors && (
                        <ErrorsDisplay 
                            backendErrors={backendErrors} 
                            handleCancelClick={() => setBackendErrors(null)} 
                        />
                    )}
                    <form ref={node => form = node} className="needs-validation" noValidate onSubmit={handleSubmit}>
                        <div className="form-group mb-3">
                            <label htmlFor="userName" className="form-label fs-5">Nombre de Usuario</label>
                            <input type="text" id="userName" className="form-control form-control-lg"
                                value={userName} onChange={e => setUserName(e.target.value)} required autoFocus />
                            <div className="invalid-feedback mt-2">Campo obligatorio</div>
                        </div>
                        <div className="form-group mb-3">
                            <label htmlFor="password" className="form-label fs-5">Contraseña</label>
                            <input type="password" id="password" className="form-control form-control-lg"
                                value={password} onChange={e => setPassword(e.target.value)} required />
                            <div className="invalid-feedback mt-2">Campo obligatorio</div>
                        </div>
                        <div className="form-group mb-3">
                            <label htmlFor="confirmPassword" className="form-label fs-5">Confirmar Contraseña</label>
                            <input ref={node => confirmPasswordInput = node} type="password" id="confirmPassword" className="form-control form-control-lg"
                                value={confirmPassword} onChange={e => handleConfirmPasswordChange(e.target.value)} required />
                            <div className="invalid-feedback mt-2">
                                {passwordsDoNotMatch ? "Las contraseñas no coinciden." : "Campo obligatorio"}
                            </div>
                        </div>
                        <div className="form-group mb-3">
                            <label htmlFor="firstName" className="form-label fs-5">Nombre</label>
                            <input type="text" id="firstName" className="form-control form-control-lg"
                                value={firstName} onChange={e => setFirstName(e.target.value)} required />
                            <div className="invalid-feedback mt-2">Campo obligatorio</div>
                        </div>
                        <div className="form-group mb-3">
                            <label htmlFor="lastName" className="form-label fs-5">Apellidos</label>
                            <input type="text" id="lastName" className="form-control form-control-lg"
                                value={lastName} onChange={e => setLastName(e.target.value)} required />
                            <div className="invalid-feedback mt-2">Campo obligatorio</div>
                        </div>
                        <div className="form-group mb-3">
                            <label htmlFor="email" className="form-label fs-5">Correo Electrónico</label>
                            <input type="email" id="email" className="form-control form-control-lg"
                                value={email} onChange={e => setEmail(e.target.value)} required />
                            <div className="invalid-feedback mt-2">El correo electrónico no es válido</div>
                        </div>
                        <div className="form-group mb-4 text-center">
                            <button type="submit" className="btn btn-dark btn-lg" style={{ width: '150px' }}>
                                Registrarse
                            </button>
                        </div>
                    </form>

                    <p className="text-center mt-5">
                        ¿Ya tienes cuenta? <Link to="/users/login" className="text-dark">Iniciar Sesión</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default SignUp;
