import { useState, useEffect, useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";
import * as actions from "../actions";
import { Link } from "react-router-dom";
import { FaFilter, FaSearch } from "react-icons/fa";

import "./ProductosFeed.css";

const ESTADOS_OCULTOS = ["COMING_SOON", "BANNED"];

const ProductosFeed = () => {
  const productosFeed = useSelector((state) => state.productos.productosFeed);
  const dispatch = useDispatch();

  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    category: "",
    size: "",
    minPrice: 0,
    maxPrice: 150,
  });
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 9;

  // Al cambiar cualquier filtro se vuelve a la primera página de resultados.
  const updateFilters = (changes) => {
    setFilters((prev) => ({ ...prev, ...changes(prev) }));
    setCurrentPage(1);
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleCategorySelect = (category) => {
    updateFilters((prev) => ({ category: prev.category === category ? "" : category }));
  };

  const handleSizeSelect = (size) => {
    updateFilters((prev) => ({ size: prev.size === size ? "" : size }));
  };

  const toggleFilterDropdown = () => {
    setIsFilterOpen(!isFilterOpen);
  };

  useEffect(() => {
    dispatch(actions.findProductosFeed());
  }, [dispatch]);

  const filteredProductos = useMemo(() => {
    const productos = productosFeed?.content ?? [];
    const search = searchTerm.toLowerCase();
    const minPrice = Number(filters.minPrice);
    const maxPrice = Number(filters.maxPrice);

    return productos.filter((producto) =>
      !ESTADOS_OCULTOS.includes(producto.estado) &&
      (!search ||
        producto.nombre.toLowerCase().includes(search) ||
        producto.nombreMarca.toLowerCase().includes(search)) &&
      (!filters.category ||
        producto.categoria.toLowerCase() === filters.category.toLowerCase()) &&
      (!filters.size ||
        producto.talla?.some((t) => t.talla.toLowerCase() === filters.size.toLowerCase())) &&
      producto.precio >= minPrice &&
      producto.precio <= maxPrice
    );
  }, [productosFeed, searchTerm, filters]);


  const getProductImage = (producto) => {
    const imageBase64 = producto?.productoSummaryAndImagenDto?.image;
    const imageType = producto?.productoSummaryAndImagenDto?.type;

    return imageBase64 && imageType
      ? `data:image/${imageType};base64,${imageBase64}`
      : '/LogoUrbanFits.jpg';
  };

  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProductos = filteredProductos.slice(indexOfFirstProduct, indexOfLastProduct);

  const totalPages = Math.ceil(filteredProductos.length / productsPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  return (
    <div className="container mt-5">
      <div className="mb-4 d-flex justify-content-between">
        <div className="d-flex">
          <input
            type="text"
            className="form-control"
            placeholder="Buscar productos..."
            value={searchTerm}
            onChange={handleSearchChange}
          />
          <button className="btn btn-dark ms-2">
            <FaSearch />
          </button>
        </div>

        <button
          className="btn btn-outline-dark"
          onClick={toggleFilterDropdown}
        >
          <FaFilter /> Filtros
        </button>
      </div>

      {isFilterOpen && (
        <div
          className="filter-dropdown mt-4"
          style={{ backgroundColor: "#fff" }}
        >
          <div className="filter-options-container">
            <div className="filter-category mb-4">
              <h5>Categoría</h5>
              <div className="filter-list">
                {["Camiseta", "Sudadera", "Pantalon", "Chaqueta"].map(
                  (category) => (
                    <button
                      key={category}
                      className={`filter-option ${
                        filters.category === category ? "selected" : ""
                      }`}
                      onClick={() => handleCategorySelect(category)}
                    >
                      {category}
                    </button>
                  )
                )}
              </div>
            </div>
            <hr className="my-3" />
            <div className="filter-size mb-4">
              <h5>Tamaño</h5>
              <div className="filter-list">
                {["XS", "S", "M", "L", "XL", "XXL"].map((size) => (
                  <button
                    key={size}
                    className={`filter-option ${
                      filters.size === size ? "selected" : ""
                    }`}
                    onClick={() => handleSizeSelect(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
            <hr className="my-3" />
            <div className="filter-price mb-4">
              <h5>Precio</h5>
              <div className="price-slider">
                <div className="slider-range">
                  <input
                    type="range"
                    name="price"
                    min="0"
                    max="150"
                    step="1"
                    value={filters.minPrice}
                    onChange={(e) =>
                      updateFilters((prev) => ({
                        minPrice: Math.min(Number(e.target.value), prev.maxPrice - 1),
                      }))
                    }
                    className="slider"
                    style={{ width: "100%" }}
                  />
                  <input
                    type="range"
                    name="price"
                    min="0"
                    max="150"
                    step="1"
                    value={filters.maxPrice}
                    onChange={(e) =>
                      updateFilters((prev) => ({
                        maxPrice: Math.max(Number(e.target.value), prev.minPrice + 1),
                      }))
                    }
                    className="slider"
                    style={{ width: "100%" }}
                  />
                </div>
                <div className="price-values">
                  <span>{filters.minPrice} €</span> -{" "}
                  <span>{filters.maxPrice} €</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="row mt-4">
        {currentProductos.length > 0 ? (
          currentProductos.map((producto) => (
            <div className="col-md-4 mb-4" key={producto.id}>
                <div
                  className="card shadow-sm rounded-lg product-card"
                  style={{
                    backgroundColor: '#fff',
                    border: '1px solid #ddd',
                    height: "550px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    position: "relative", 
                  }}
                >
                  <div
                    className="card-img-top"
                    style={{
                      backgroundImage: `url(${getProductImage(producto)})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                      height: "350px",
                      objectFit: "cover",
                    }}
                  ></div>
                  <div className="card-body" style={{ padding: "20px" }}>
                    <h5 className="card-title" style={{ textAlign: "left" }}>
                      {/* stretched-link hace que toda la tarjeta enlace al detalle del producto */}
                      <Link
                        to={`/productos/${producto.id}/producto-details`}
                        className="stretched-link text-reset text-decoration-none"
                      >
                        {producto.nombre}
                      </Link>
                    </h5>
                    <p className="card-text" style={{ textAlign: "left" }}>
                      {producto.descripcion}
                    </p>
                    <p className="card-text" style={{ textAlign: "left" }}>
                      {producto.precio} EUR
                    </p>
                    <p className="card-text" style={{ textAlign: "left" }}>
                    <Link
                      to={`/marcas/marca-details/${producto.marcaId}`}
                      className="marca-link position-relative"
                      style={{ zIndex: 2 }}
                      onClick={() => window.scrollTo(0, 0)}
                    >
                      {producto.nombreMarca}
                    </Link>
                  </p>
                  </div>
                </div>
            </div>
          ))
        ) : (
          <div className="col-12">
            <p>No se encontraron productos.</p>
          </div>
        )}
      </div>

      {currentProductos.length > 0 && (
        <div className="pagination">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="pagination-button"
          >
            &#8592;
          </button>
          <span>
            Página {currentPage} de {totalPages}
          </span>
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="pagination-button"
          >
            &#8594;
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductosFeed;
