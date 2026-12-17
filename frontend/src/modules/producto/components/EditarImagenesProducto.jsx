import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';
import * as actions from '../actions';
import { Card, Button, Form } from 'react-bootstrap';
import PropTypes from 'prop-types';
import ErrorsDisplay from '../../common/components/ErrorsDisplay';

const BotonEliminarImagen = ({ onClick }) => (
    <button
        type="button"
        className="btn btn-danger position-absolute top-0 end-0 m-1 p-1"
        style={{
            borderRadius: '50%',
            backgroundColor: '#fff',
            border: '2px solid #333',
            boxShadow: '0px 2px 5px rgba(0, 0, 0, 0.3)',
            color: '#333',
            width: '30px',
            height: '30px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
        }}
        onClick={onClick}
        aria-label="Eliminar imagen"
    >
        <svg width="16" height="16" fill="none" stroke="#333" className="bi bi-x" viewBox="0 0 16 16">
            <path d="M11.742 4.742a1 1 0 0 0-1.414 0L8 6.586 5.672 4.258a1 1 0 1 0-1.414 1.414L6.586 8l-2.328 2.328a1 1 0 1 0 1.414 1.414L8 9.414l2.328 2.328a1 1 0 1 0 1.414-1.414L9.414 8l2.328-2.328a1 1 0 0 0 0-1.414z" />
        </svg>
    </button>
);

BotonEliminarImagen.propTypes = { onClick: PropTypes.func.isRequired };

const EditarImagenesProducto = () => {
    const { pid } = useParams();
    const producto = useSelector((state) => state.productos.producto);
    const marcaId = useSelector((state) => state.marcas.marca.marcaImageDto.marcaId);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);
    const [newImages, setNewImages] = useState([]);
    const [imagePreviews, setImagePreviews] = useState([]);
    const [error, setError] = useState(null);
    const [selectedImage, setSelectedImage] = useState(null);
    const [backendErrors, setBackendErrors] = useState(null);

    useEffect(() => {
        const productoId = Number(pid);
        if (!Number.isNaN(productoId)) {
            dispatch(actions.findProductoById(productoId));
        }
    }, [pid, dispatch]);

    useEffect(() => {
        if (producto) {
            setLoading(false);

            if (producto.productoImagenDto && producto.productoImagenDto.length > 0) {
                setSelectedImage(`data:image/${producto.productoImagenDto[0].type};base64,${producto.productoImagenDto[0].image}`);
            }
        }
    }, [producto]);

    const totalImages = (producto?.productoImagenDto?.length ?? 0) + newImages.length;

    const handleImageChange = (e) => {
        const files = Array.from(e.target.files);

        if (totalImages + files.length > 6) {
            setError('Puedes seleccionar un máximo de 6 imágenes en total');
            return;
        }

        setError(null);
        setNewImages((prevImages) => [...prevImages, ...files]);

        const previews = files.map((file) => URL.createObjectURL(file));
        setImagePreviews((prevPreviews) => [...prevPreviews, ...previews]);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (newImages.length === 0 && producto.productoImagenDto.length === 0) {
            setError('Por favor, selecciona al menos una imagen');
            return;
        }

        setLoading(true);
        setError(null);

        dispatch(actions.editarImagenProducto(marcaId, pid, newImages,
            () => {
                setLoading(false);
                setNewImages([]);
                navigate(`/productos/${pid}/producto-details`);
            },
            (err) => {
                setLoading(false);
                setError(err.message || 'Ocurrió un error al subir las imágenes');
            }
        ));
    };

    // El reducer ya quita la imagen del estado al completarse el borrado.
    const handleEliminarImagen = (imageId) => {
        setBackendErrors(null);
        dispatch(actions.deleteImage(imageId, () => {}, setBackendErrors));
    };

    const handleEliminarImagenPreview = (index) => {
        const updatedImages = newImages.filter((_, i) => i !== index);
        const updatedPreviews = imagePreviews.filter((_, i) => i !== index);

        setNewImages(updatedImages);
        setImagePreviews(updatedPreviews);
    };

    const handleSelectImage = (image) => {
        setSelectedImage(image);
    };

    const isSubmitDisabled = totalImages === 0 || newImages.length === 0;

    if (loading) {
        return <div>Loading...</div>;
    }

    return (
        <div className="container mt-5">
            <Card className="shadow-lg p-4">
                <div className="text-center mb-4">
                    <Card.Title className="text-center fs-3 mb-4" style={{ backgroundColor: '#222', color: 'white' }}>
                        Editar Imágenes
                    </Card.Title>
                </div>

                <div className="row">
                    <div className="col-lg-6 col-md-6 col-12" style={{ borderRight: '2px solid #ddd', height: '400px', overflowY: 'auto' }}>
                        <h5 className="text-center mb-3" style={{ fontSize: '1.2rem', color: '#333', fontWeight: 'bold' }}>
                            Imágenes Actuales
                        </h5>

                        <div className="d-flex flex-wrap" style={{ gap: '10px' }}>
                            {producto?.productoImagenDto && producto.productoImagenDto.length > 0 ? (
                                producto.productoImagenDto.map((imgDto, index) => (
                                    <div key={index} className="mb-3" style={{ width: '48%', position: 'relative' }}>
                                        <img
                                            src={`data:image/${imgDto.type};base64,${imgDto.image}`}
                                            alt={`Imagen ${index + 1}`}
                                            className="img-fluid mb-2"
                                            style={{
                                                width: '100%',
                                                height: 'auto',
                                                objectFit: 'contain',
                                                border: selectedImage === `data:image/${imgDto.type};base64,${imgDto.image}` ? '2px solid #007bff' : 'none',
                                            }}
                                            onClick={() => handleSelectImage(`data:image/${imgDto.type};base64,${imgDto.image}`)}
                                        />
                                        <BotonEliminarImagen onClick={() => handleEliminarImagen(imgDto.id)} />
                                    </div>
                                ))
                            ) : (
                                <p>No hay imágenes para este producto.</p>
                            )}
                        </div>
                    </div>

                    <div className="col-lg-6 col-md-6 col-12 d-flex flex-column align-items-center justify-content-center">
                        <h3 className="mb-3" style={{ fontSize: '1.7rem', fontWeight: 'bold', color: '#333' }}>
                            Agregar Nueva Imagen
                        </h3>

                        <Form.Group controlId="formFile" className="mb-3">
                            <Form.Label>Selecciona una imagen</Form.Label>
                            <Form.Control
                                type="file"
                                accept="image/*"
                                multiple
                                onChange={handleImageChange}
                            />
                        </Form.Group>

                        {imagePreviews.length > 0 && (
                            <div className="mt-4 d-flex flex-wrap justify-content-center">
                                {imagePreviews.map((preview, index) => (
                                    <div key={index} className="position-relative m-2">
                                        <img
                                            src={preview}
                                            alt={`Imagen ${index + 1}`}
                                            className="img-thumbnail"
                                            style={{
                                                width: '150px',
                                                height: '150px',
                                                objectFit: 'cover',
                                                border: '2px solid #333'
                                            }}
                                        />
                                        <BotonEliminarImagen onClick={() => handleEliminarImagenPreview(index)} />
                                    </div>
                                ))}
                            </div>
                        )}

                        <div className="text-center mt-3">
                            <Button variant="dark" onClick={handleSubmit} disabled={isSubmitDisabled}>
                                Subir Imágenes
                            </Button>
                        </div>

                        {error && <div className="text-danger mt-2">{error}</div>}

                        {backendErrors && (
                            <ErrorsDisplay
                                backendErrors={backendErrors}
                                handleCancelClick={() => setBackendErrors(null)}
                            />
                        )}
                    </div>
                </div>
            </Card>
        </div>
    );
};

export default EditarImagenesProducto;
