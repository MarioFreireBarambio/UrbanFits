import { useState, useEffect, useRef } from 'react'; 
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import * as actions from '../actions';

import ErrorsDisplay from '../../common/components/ErrorsDisplay';

const CrearMarca = () => {
    
    const user = useSelector((state) => state.users.user);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const formRef = useRef(null);

    const [nombre, setNombre] = useState('');
    const [descripcion, setDescripcion] = useState('');
    const [imagen, setImagen] = useState(null);
    const [imagenPreview, setImagenPreview] = useState('');
    const [backendErrors, setBackendErrors] = useState(null);

    useEffect(() => {
        if (backendErrors) {
            window.scrollTo(0, 0);
        }
    }, [backendErrors]);

    const handleSubmit = event => {
        event.preventDefault();
        if (formRef.current.checkValidity() && imagen) {
            const formData = new FormData();
            formData.append('nombre', nombre.trim());
            formData.append('descripcion', descripcion.trim());
            formData.append('userId', user.id);
            formData.append('image', imagen);
            
            dispatch(actions.crearMarca(
                formData,
                (marcaId) => navigate(`/marcas/marca-details/${marcaId}`),  // Redirige usando el ID de la marca
                errors => setBackendErrors(errors)
            ));
        } else {
            setBackendErrors(null);
            formRef.current.classList.add('was-validated');
        }
    };
    

    const handleImageChange = event => {
        const file = event.target.files[0];
        if (file) {
            setImagen(file);
            setImagenPreview(URL.createObjectURL(file));
        }
    };

    return (
        <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '70vh' }}>
            <div className="card bg-light border-dark" style={{ width: '40rem', padding: '25px' }}>
                <h5 className="card-header text-center fs-3 mb-0" style={{ backgroundColor: '#222', color: 'white' }}>Crear Marca</h5>
                <div className="card-body p-3">
                    {backendErrors && (
                        <ErrorsDisplay 
                            backendErrors={backendErrors} 
                            handleCancelClick={() => setBackendErrors(null)} 
                        />
                    )}
                    <form ref={formRef} className="needs-validation" noValidate onSubmit={handleSubmit}>
                        <div className="form-group mb-3">
                            <label htmlFor="nombre" className="form-label fs-5">Nombre</label>
                            <input 
                                type="text" id="nombre" className="form-control form-control-lg"
                                value={nombre} onChange={e => setNombre(e.target.value)} required autoFocus
                            />
                            <div className="invalid-feedback mt-2">Campo obligatorio</div>
                        </div>
                        <div className="form-group mb-3">
                            <label htmlFor="descripcion" className="form-label fs-5">Descripción</label>
                            <textarea 
                                id="descripcion" className="form-control form-control-lg"
                                value={descripcion} onChange={e => setDescripcion(e.target.value)} required
                            />
                            <div className="invalid-feedback mt-2">Campo obligatorio</div>
                        </div>
                        <div className="form-group mb-3">
                            <label htmlFor="imagen" className="form-label fs-5">Imagen de Marca</label>
                            <input 
                                type="file" id="imagen" className="form-control form-control-lg"
                                onChange={handleImageChange} required
                            />
                            <div className="invalid-feedback mt-2">Por favor, sube una imagen.</div>
                        </div>
                        <div>
                            {imagenPreview && (
                                <img 
                                    src={imagenPreview} 
                                    alt="Previsualización" 
                                    className="img-fluid rounded mb-3" 
                                    style={{ maxWidth: '50%', height: 'auto' }} 
                                />
                            )}
                        </div>
                        <div className="form-group mb-5 text-center">
                        <button type="submit" id="loginButton" className="btn btn-dark btn-lg" style={{ width: '150px',marginTop: '20px' }}>
                                Crear Marca
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default CrearMarca;
