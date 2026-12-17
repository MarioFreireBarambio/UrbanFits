import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import * as actions from '../actions';
import { Card } from 'react-bootstrap';

const AddImagenesProducto = () => {
  const { id, pid } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [images, setImages] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);

    if (files.length + images.length > 6) {
      setError('Puedes seleccionar un máximo de 6 imágenes');
      return;
    }

    setError(null);
    setImages((prevImages) => [...prevImages, ...files]);

    const previews = files.map((file) => URL.createObjectURL(file));
    setImagePreviews((prevPreviews) => [...prevPreviews, ...previews]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (images.length === 0) {
      setError('Por favor, selecciona al menos una imagen');
      return;
    }

    setLoading(true);
    setError(null);

    dispatch(actions.anadirImagenesProducto(id, pid, images, 
      () => {
        dispatch(actions.resetProductoCreado()); 
        setLoading(false);
        navigate(`/productos/${pid}/producto-details`);
      },
      (err) => {
        setLoading(false);
        setError(err.message || 'Ocurrió un error al subir las imágenes');
      }
    ));
  };

  const handleDeleteImage = (index) => {
    const newImages = [...images];
    const newImagePreviews = [...imagePreviews];
    
    newImages.splice(index, 1); 
    newImagePreviews.splice(index, 1); 
    setImages(newImages);
    setImagePreviews(newImagePreviews);
  };

  return (
      <div className="card bg-white border-0 shadow-lg" style={{ width: '70rem', padding: '40px' }}>
        <Card.Title className="text-center fs-3 mb-4" style={{ backgroundColor: '#222', color: 'white' }}>
          Añadir Imágenes al Producto
        </Card.Title>
        <div className="card-body p-3">
          {error && <div className="alert alert-danger">{error}</div>}

          <form onSubmit={handleSubmit} className="text-center">
            <div className="form-group mb-4">
              <label htmlFor="imageUpload" className="fs-5 fw-bold text-dark">Seleccionar Imágenes</label>
              <input 
                type="file" 
                className="form-control mt-2" 
                id="imageUpload" 
                multiple 
                accept="image/*"
                onChange={handleImageChange} 
                style={{ maxWidth: '600px', margin: '0 auto' }}
              />
              <small className="text-muted">{images.length} / 6 imágenes seleccionadas</small>
            </div>

            {imagePreviews.length > 0 && (
              <div className="mt-4 d-flex flex-wrap justify-content-center">
                {imagePreviews.map((preview, index) => (
                  <div key={index} className="position-relative m-2">
                    <img 
                      src={preview} 
                      alt={`Imagen ${index + 1}`} 
                      className="img-thumbnail"
                      style={{ width: '150px', height: '150px', objectFit: 'cover', border: '2px solid #333' }}
                    />
                    <button 
                      type="button" 
                      className="btn btn-danger position-absolute top-0 end-0 m-1 p-1"
                      style={{
                        borderRadius: '50%',
                        backgroundColor: '#fff',  
                        border: '2px solid #333',
                        boxShadow: '0px 2px 5px rgba(0, 0, 0, 0.3)',
                        fontSize: '16px',
                        color: '#333',
                        cursor: 'pointer',
                        padding: '0.5rem',
                        width: '30px',
                        height: '30px',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}
                      onClick={() => handleDeleteImage(index)}
                    >
                      <svg width="16" height="16" fill="none" stroke="#333" className="bi bi-x" viewBox="0 0 16 16">
                        <path d="M11.742 4.742a1 1 0 0 0-1.414 0L8 6.586 5.672 4.258a1 1 0 1 0-1.414 1.414L6.586 8l-2.328 2.328a1 1 0 1 0 1.414 1.414L8 9.414l2.328 2.328a1 1 0 1 0 1.414-1.414L9.414 8l2.328-2.328a1 1 0 0 0 0-1.414z"/>
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-4">
              <button 
                type="submit" 
                className="btn btn-dark btn-lg"
                disabled={loading}
                style={{ backgroundColor: '#333', borderColor: '#333' }}
              >
                {loading ? 'Subiendo...' : 'Subir Imágenes'}
              </button>
            </div>
          </form>
        </div>
      </div>
  );
};

export default AddImagenesProducto;
