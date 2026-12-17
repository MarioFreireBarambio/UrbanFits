import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import * as actions from '../actions';
import * as selectors from '../selectors';
import ErrorsDisplay from '../../common/components/ErrorsDisplay';

const UpdateProfile = () => {

    const user = useSelector(selectors.getUser);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [firstName, setFirstName] = useState(user.firstName);
    const [lastName, setLastName] = useState(user.lastName);
    const [email, setEmail] = useState(user.email);
    const [backendErrors, setBackendErrors] = useState(null);
    let form;

    const handleSubmit = event => {
        event.preventDefault();

        if (form.checkValidity()) {
            dispatch(actions.updateProfile(
                { id: user.id, firstName: firstName.trim(), lastName: lastName.trim(), email: email.trim() },
                () => navigate('/'),
                errors => setBackendErrors(errors)
            ));
        } else {
            setBackendErrors(null);
            form.classList.add('was-validated');
        }
    }

    return (
        <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '70vh' }}>
            <div className="card bg-light border-dark shadow-lg" style={{ width: '40rem', padding: '25px' }}>
                <h5 className="card-header text-center fs-3 mb-0" style={{ backgroundColor: '#222', color: 'white' }}>
                    Editar Perfil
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
                            <label htmlFor="firstName" className="form-label fs-5">
                                Nombre
                            </label>
                            <input type="text" id="firstName" className="form-control form-control-lg"
                                value={firstName}
                                onChange={e => setFirstName(e.target.value)}
                                autoFocus
                                required />
                            <div className="invalid-feedback mt-2">
                                Campo obligatorio
                            </div>
                        </div>
                        <div className="form-group mb-3">
                            <label htmlFor="lastName" className="form-label fs-5">
                                Apellidos
                            </label>
                            <input type="text" id="lastName" className="form-control form-control-lg"
                                value={lastName}
                                onChange={e => setLastName(e.target.value)}
                                required />
                            <div className="invalid-feedback mt-2">
                                Campo obligatorio
                            </div>
                        </div>
                        <div className="form-group mb-3">
                            <label htmlFor="email" className="form-label fs-5">
                                Correo
                            </label>
                            <input type="email" id="email" className="form-control form-control-lg"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                required />
                            <div className="invalid-feedback mt-2">
                                Introduzca una dirección de correo electrónico correcta
                            </div>
                        </div>
                        <div className="form-group mb-4 text-center">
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

export default UpdateProfile;
