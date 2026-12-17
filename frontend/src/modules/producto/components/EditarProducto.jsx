import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import * as actions from "../actions"; 
import { Card, Button, Form, Container, Row, Col, ListGroup } from "react-bootstrap";

const EditarProducto = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { id, pid } = useParams();
    
    const [producto, setProducto] = useState({
        nombre: "",
        descripcion: "",
        precio: "",
        categoria: "CAMISETA",
        estado: "EN_VENTA",
        tallas: []
    });

    const [tallaActual, setTallaActual] = useState({ talla: "", stock: "" });
    const [error, setError] = useState("");  

    const productoEditado = useSelector((state) => state.productos.producto);
    const userId = useSelector((state) => state.users.user.id);

    useEffect(() => {
        dispatch(actions.findProductoById(pid)); 
    }, [id, pid, dispatch]);

    useEffect(() => {
        if (productoEditado) {
            setProducto({
                nombre: productoEditado.nombre || "",
                descripcion: productoEditado.descripcion || "",
                precio: productoEditado.precio || "",
                categoria: productoEditado.categoria || "CAMISETA",
                estado: productoEditado.estado || "EN_VENTA",
                tallas: productoEditado.tallas || []
            });
        }
    }, [productoEditado]);

    const handleChange = (e) => {
        setProducto({ ...producto, [e.target.name]: e.target.value });
    };

    const handleTallaChange = (e) => {
        setTallaActual({ ...tallaActual, [e.target.name]: e.target.value });
    };

    const agregarTalla = () => {
        if (!tallaActual.talla || !tallaActual.stock) {
            setError("Por favor, ingresa una talla y stock válidos.");
            return;
        }

        const tallaExistente = producto.tallas.some(t => t.talla === tallaActual.talla);
        if (tallaExistente) {
            setError("Ya has agregado esta talla.");
            return;
        }

        setError(""); 
        setProducto({
            ...producto,
            tallas: [...producto.tallas, { ...tallaActual, stock: parseInt(tallaActual.stock) }]
        });
        setTallaActual({ talla: "", stock: "" });
    };

    const eliminarTalla = (index) => {
        const nuevasTallas = producto.tallas.filter((_, i) => i !== index);
        setProducto({ ...producto, tallas: nuevasTallas });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
    
        if (producto.tallas.length === 0) {
            setError("Debes agregar al menos una talla.");
            return;
        }
    
        setError("");  
    
        dispatch(actions.editarProducto(id, pid, producto, userId, 
            () => {
                navigate(`/productos/${pid}/producto-details/`);  
            },
            (err) => console.error(err)
        ));
    };
    

    return (
        <Container className="mt-4">
            <Card className="shadow-lg p-4 mx-auto" style={{ maxWidth: "600px" }}>
                <Card.Body>
                    <Card.Title className="text-center fs-3 mb-4" style={{ backgroundColor: '#222', color: 'white' }}>
                        Editar Producto
                    </Card.Title>
                    <Form onSubmit={handleSubmit}>
                        <Form.Group controlId="nombre" className="mb-4">
                            <Form.Label className="text-left">Nombre</Form.Label>
                            <Form.Control type="text" name="nombre" value={producto.nombre} onChange={handleChange} required />
                        </Form.Group>
                        
                        <Form.Group controlId="descripcion" className="mb-4">
                            <Form.Label className="text-left">Descripción</Form.Label> 
                            <Form.Control as="textarea" name="descripcion" value={producto.descripcion} onChange={handleChange} required />
                        </Form.Group>

                        <Form.Group controlId="precio" className="mb-4">
                            <Form.Label className="text-left">Precio</Form.Label> 
                            <Form.Control type="number" name="precio" value={producto.precio} onChange={handleChange} required />
                        </Form.Group>

                        <Row className="mb-4">
                            <Col>
                                <Form.Group controlId="categoria">
                                    <Form.Label className="text-left">Categoría</Form.Label>
                                    <Form.Control as="select" name="categoria" value={producto.categoria} onChange={handleChange}>
                                        <option value="CAMISETA">Camiseta</option>
                                        <option value="SUDADERA">Sudadera</option>
                                        <option value="PANTALON">Pantalón</option>
                                        <option value="CHAQUETA">Chaqueta</option>
                                    </Form.Control>
                                </Form.Group>
                            </Col>
                            <Col>
                                <Form.Group controlId="estado">
                                    <Form.Label className="text-left">Estado</Form.Label>
                                    <Form.Control as="select" name="estado" value={producto.estado} onChange={handleChange}>
                                        <option value="EN_VENTA">En Venta</option>
                                        <option value="COMING_SOON">Coming Soon</option>
                                    </Form.Control>
                                </Form.Group>
                            </Col>
                        </Row>

                        <hr className="my-4" />

                        <h4 className="mt-5 mb-4">Agregar Tallas</h4>
                        <Row className="mb-4">
                            <Col>
                                <Form.Control as="select" name="talla" value={tallaActual.talla} onChange={handleTallaChange}>
                                    <option value="">Seleccionar Talla</option>
                                    <option value="XS">XS</option>
                                    <option value="S">S</option>
                                    <option value="M">M</option>
                                    <option value="L">L</option>
                                    <option value="XL">XL</option>
                                    <option value="XXL">XXL</option>
                                </Form.Control>
                            </Col>
                            <Col>
                                <Form.Control type="number" name="stock" placeholder="Stock" value={tallaActual.stock} onChange={handleTallaChange} />
                            </Col>
                            <Col>
                                <Button variant="dark" onClick={agregarTalla}>Agregar</Button>
                            </Col>
                        </Row>

                        {error && <div className="alert alert-danger">{error}</div>}

                        <ListGroup className="mb-3">
                            {producto.tallas.map((t, index) => (
                                <ListGroup.Item key={index} className="d-flex justify-content-between align-items-center">
                                    {t.talla} - {t.stock} unidades
                                    <Button variant="outline-dark" size="sm" onClick={() => eliminarTalla(index)}>Eliminar</Button>
                                </ListGroup.Item>
                            ))}
                        </ListGroup>

                        <Button variant="dark" type="submit" className="mt-4 w-100">Editar Producto</Button>
                    </Form>
                </Card.Body>
            </Card>
        </Container>
    );
};

export default EditarProducto;
