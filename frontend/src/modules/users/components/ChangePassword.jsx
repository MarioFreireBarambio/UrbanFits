import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import * as actions from '../actions';
import * as selectors from '../selectors';
import ErrorsDisplay from '../../common/components/ErrorsDisplay';

const ChangePassword = () => {

    const user = useSelector(selectors.getUser);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [oldPassword, setOldPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmNewPassword, setConfirmNewPassword] = useState('');
    const [backendErrors, setBackendErrors] = useState(null);
    const [passwordsDoNotMatch, setPasswordsDoNotMatch] = useState(false);
    let form;
    let confirmNewPasswordInput;

    const handleSubmit = event => {
        event.preventDefault();
        if (form.checkValidity() && checkConfirmNewPassword()) {
            dispatch(actions.changePassword(user.id, oldPassword, newPassword,
                () => navigate('/'),
                errors => setBackendErrors(errors)));
        } else {
            setBackendErrors(null);
            form.classList.add('was-validated');
        }
    }

    const checkConfirmNewPassword = () => {
        if (newPassword !== confirmNewPassword) {
            confirmNewPasswordInput.setCustomValidity('error');
            setPasswordsDoNotMatch(true);
            return false;
        } else {
            return true;
        }
    }

    const handleConfirmNewPasswordChange = event => {
        confirmNewPasswordInput.setCustomValidity('');
        setConfirmNewPassword(event.target.value);
        setPasswordsDoNotMatch(false);
    }

    return (
        <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '70vh' }}>
            <div className="card bg-light border-dark shadow-lg" style={{ width: '40rem', padding: '25px' }}>
                <h5 className="card-header text-center fs-3 mb-0" style={{ backgroundColor: '#222', color: 'white' }}>Cambiar contraseña</h5>
                <div className="card-body p-3">
                    {backendErrors && (
                        <ErrorsDisplay
                            backendErrors={backendErrors}
                            handleCancelClick={() => setBackendErrors(null)}
                        />
                    )}
                    <form ref={node => form = node} className="needs-validation" noValidate onSubmit={handleSubmit}>
                        <div className="form-group mb-4">
                            <label htmlFor="oldPassword" className="col-form-label fs-5">
                                Contraseña Antigua
                            </label>
                            <input type="password" id="oldPassword" className="form-control form-control-lg"
                                value={oldPassword}
                                onChange={e => setOldPassword(e.target.value)}
                                autoFocus
                                required />
                            <div className="invalid-feedback mt-2">
                                Campo obligatorio
                            </div>
                        </div>
                        <div className="form-group mb-4">
                            <label htmlFor="newPassword" className="col-form-label fs-5">
                                Contraseña Nueva
                            </label>
                            <input type="password" id="newPassword" className="form-control form-control-lg"
                                value={newPassword}
                                onChange={e => setNewPassword(e.target.value)}
                                required />
                            <div className="invalid-feedback mt-2">
                                Campo obligatorio
                            </div>
                        </div>
                        <div className="form-group mb-4">
                            <label htmlFor="confirmNewPassword" className="col-form-label fs-5">
                                Confirmar Contraseña
                            </label>
                            <input ref={node => confirmNewPasswordInput = node}
                                type="password" id="confirmNewPassword" className="form-control form-control-lg"
                                value={confirmNewPassword}
                                onChange={handleConfirmNewPasswordChange}
                                required />
                            <div className="invalid-feedback mt-2">
                                {passwordsDoNotMatch ? "Las contraseñas no coinciden" : "Campo obligatorio"}
                            </div>
                        </div>
                        <div className="form-group mb-4 d-flex justify-content-center">
                            <button type="submit" className="btn" style={{
                                backgroundColor: '#000',
                                color: '#fff',
                                fontSize: '1.2rem',
                                padding: '12px 40px',
                                border: 'none',
                                borderRadius: '30px',
                                textTransform: 'uppercase',
                            }}>
                                Guardar
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default ChangePassword;
