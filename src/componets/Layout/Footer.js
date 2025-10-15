import React from 'react';
import { Link } from 'react-router-dom';
import { useCarrito } from '../../context/CarritoContext';

const Menu = () => {
  const { cantidadItems } = useCarrito();

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light border-bottom">
      <div className="container-fluid">
        <Link className="navbar-brand d-lg-none" to="/">🌿 Huerto Online</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link" to="/">Inicio</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/stock">Stock</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/informacion">Información</Link>
            </li>
          </ul>
          <div className="d-flex">
            <Link to="/registro" className="btn btn-outline-primary me-2">
              Registro
            </Link>
            <Link to="/carrito" className="btn btn-success position-relative">
              <i className="bi bi-cart"></i> Carrito
              {cantidadItems > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                  {cantidadItems}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Menu;