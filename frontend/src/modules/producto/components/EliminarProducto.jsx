import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { eliminarProducto } from '../../producto/actions';
import { Card, Button } from 'react-bootstrap';

const EliminarProducto = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { id, pid } = useParams();
    const userId = useSelector((state) => state.users.user?.id);
    const producto = useSelector((state) => state.productos.producto);
    const [activeImageIndex, setActiveImageIndex] = useState(0);

    const handleEliminar = async () => {
        await dispatch(eliminarProducto(id, pid, userId));
        navigate(`/marcas/marca-details/${id}`);
    };

    if (!producto) {
        return <div>Producto no encontrado</div>;
    }

    const imageUrls = producto?.productoImagenDto?.map((imgDto) =>
        imgDto.image ? `data:image/${imgDto.type};base64,${imgDto.image}` : 'ruta/a/imagen/por_defecto.png'
    ) || ['ruta/a/imagen/por_defecto.png'];

    return (
        <div className="container mt-5">
            <Card className="shadow-lg p-4">
                <div className="row">
                    <div className="col-lg-6 col-md-6 col-12">
                        <div className="d-flex flex-column align-items-center">
                            <img 
                                src={imageUrls[activeImageIndex]} 
                                alt={producto.nombre} 
                                className="img-fluid mb-3"
                                style={{ maxHeight: '500px', objectFit: 'cover' }}
                            />
                            <div className="d-flex mt-2">
                                {imageUrls.map((img, index) => (
                                    <img 
                                        key={index} 
                                        src={img} 
                                        alt={`Miniatura ${index + 1}`} 
                                        className={`thumbnail-img mx-1 ${activeImageIndex === index ? 'border border-dark' : ''}`}
                                        style={{ width: '60px', height: '60px', cursor: 'pointer', objectFit: 'cover' }}
                                        onClick={() => setActiveImageIndex(index)}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-6 col-md-6 col-12">
                        <div className="d-flex flex-column align-items-start">
                            <h2 className="mb-2 mt-3" 
                                style={{ fontSize: '2rem', fontWeight: 'bold', textTransform: 'uppercase' }}>
                                {producto.nombre}
                            </h2>

                            <h3 className="mb-3" 
                                style={{ fontSize: '1.7rem', fontWeight: 'bold', color: '#333' }}>
                                {producto.precio} EUR
                            </h3>

                            <hr style={{ border: '1px solid #000', width: '100%' }} />

                            <p className="text-muted mb-3" 
                                style={{ fontSize: '1.1rem', lineHeight: '1.6', textAlign: 'left' }}>
                                {producto.descripcion}
                            </p>

                            <hr style={{ border: '1px solid #000', width: '100%' }} />

                            {/* Mensaje de confirmación mostrado directamente */}
                            <div className="text-center mt-4">
                                <p style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'black' }}>
                                    ¿Estás seguro de que deseas eliminar este producto?
                                </p>

                                <div className="d-flex justify-content-center mt-3">
                                    <Button 
                                        variant="dark" 
                                        className="mt-4 mx-2 w-auto"
                                        onClick={handleEliminar}
                                        style={{
                                            width: '120px', 
                                            height: '40px',
                                        }}
                                    >
                                        Eliminar
                                    </Button>

                                    <Button 
                                        variant="dark" 
                                        className="mt-4 mx-2 w-auto"
                                        onClick={() => navigate(`/productos/${pid}/producto-details/`)}
                                        style={{
                                            width: '120px', 
                                            height: '40px',
                                        }}
                                    >
                                        Cancelar
                                    </Button>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </Card>
        </div>
    );
};

export default EliminarProducto;
