import { useState, useEffect, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import * as actions from '../actions';
import ErrorsDisplay from '../../common/components/ErrorsDisplay';

const EditarMarca = () => {
    const { id } = useParams();
    const user = useSelector((state) => state.users.user);
    const marca = useSelector((state) => state.marcas.marca);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const formRef = useRef(null);

    const [nombre, setNombre] = useState('');
    const [descripcion, setDescripcion] = useState('');
    const [imagen, setImagen] = useState(null);
    const [imagenPreview, setImagenPreview] = useState('');
    const [backendErrors, setBackendErrors] = useState(null);

    useEffect(() => {
        dispatch(actions.findMarcaById(id));
    }, [dispatch, id]);

    useEffect(() => {
        if (marca) {
            setNombre(marca.nombre || '');
            setDescripcion(marca.descripcion || '');
            if (marca.marcaImageDto?.image) {
                setImagenPreview(`data:image/${marca.marcaImageDto.type};base64,${marca.marcaImageDto.image}`);
            } else {
                setImagenPreview('ruta/a/imagen/por_defecto.png');
            }
        }
    }, [marca]);

    useEffect(() => {
        if (backendErrors) {
            window.scrollTo(0, 0);
        }
    }, [backendErrors]);

    const handleSubmit = event => {
        event.preventDefault();
        if (formRef.current.checkValidity()) {
            const formData = new FormData();
            formData.append('userId', user.id);
            if (nombre.trim()) formData.append('nombre', nombre.trim());
            if (descripcion.trim()) formData.append('descripcion', descripcion.trim());
            if (imagen) formData.append('image', imagen);

            dispatch(actions.editarMarca(
                { id, formData },
                () => navigate(`/marcas/marca-details/${id}`),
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
            <div className="card bg-light border-dark shadow-lg" style={{ width: '70rem', padding: '40px' }}>
                <h5 className="card-header text-center fs-3 mb-0" style={{ backgroundColor: '#222', color: 'white' }}>Editar Marca</h5>
                <div className="card-body p-3">
                    {backendErrors && (
                        <ErrorsDisplay 
                            backendErrors={backendErrors} 
                            handleCancelClick={() => setBackendErrors(null)} 
                        />
                    )}
                    <div className="row">
                        <div className="col-md-5 text-center">
                            <div className="border p-4" style={{ marginTop: '16px', maxWidth: '100%' }}>
                                <label className="form-label fs-5 mb-3 text-start">Logo Actual</label>
                                <div>
                                    <img 
                                        src={imagenPreview} 
                                        alt="Logo de la marca" 
                                        className="img-fluid rounded mb-3" 
                                        style={{ width: '100%', height: 'auto' }} 
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="col-md-7" style={{ paddingLeft: '45px' }}>
                            <form ref={formRef} className="needs-validation" noValidate onSubmit={handleSubmit}>
                                <div className="form-group mb-3">
                                <label htmlFor="nombre" className="form-label fs-5 text-start w-100">Nombre</label>
                                <input 
                                        type="text" id="nombre" className="form-control form-control-lg"
                                        value={nombre} onChange={e => setNombre(e.target.value)} required
                                    />
                                    <div className="invalid-feedback mt-2">Campo obligatorio</div>
                                </div>
                                <div className="form-group mb-3">
                                <label htmlFor="descripcion" className="form-label fs-5 text-start w-100">Descripción</label>
                                <textarea 
                                        id="descripcion" className="form-control form-control-lg"
                                        value={descripcion} onChange={e => setDescripcion(e.target.value)} required
                                        style={{ minHeight: '150px' }} 

                                    />
                                    <div className="invalid-feedback mt-2">Campo obligatorio</div>
                                </div>
                                <div className="form-group mb-3">
                                    <label htmlFor="imagen" className="form-label fs-5 text-start w-100">Logo</label>
                                    <input 
                                        type="file" id="imagen" className="form-control form-control-lg"
                                        onChange={handleImageChange} 
                                    />
                                </div>
                                <div className="form-group text-center" style={{ marginTop: '60px' }}>
                                    <button 
                                        type="submit" 
                                        className="btn" 
                                        style={{
                                            backgroundColor: '#000', 
                                            color: '#fff', 
                                            fontSize: '1.2rem',
                                            padding: '12px 40px',
                                            border: 'none',
                                            borderRadius: '30px',
                                            textTransform: 'uppercase',
                                        }}
                                    >
                                        Guardar Cambios
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EditarMarca;
