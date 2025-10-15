import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = () => {
  const location = useLocation();
  
  // Determinar qué enlace está activo basado en la ruta actual
  const isActive = (path) => {
    return location.pathname === path ? 'active fw-bold' : '';
  };

  return (
    <div className="d-flex flex-column flex-shrink-0 p-3 text-white bg-dark" style={{ width: '240px', minHeight: '100vh' }}>
      <Link to="/" className="d-flex align-items-center mb-3 mb-md-0 me-md-auto text-white text-decoration-none">
        <span className="fs-4">🌿 Huerto Online</span>
      </Link>
      <hr />
      <ul className="nav nav-pills flex-column mb-auto">
        <li className="nav-item">
          <Link to="/" className={`nav-link text-white ${isActive('/')}`}>
            Inicio
          </Link>
        </li>
        <li>
          <Link to="/stock" className={`nav-link text-white ${isActive('/stock')}`}>
            Stock y Precios
          </Link>
        </li>
        <li>
          <Link to="/informacion" className={`nav-link text-white ${isActive('/informacion')}`}>
            Información y Cuidados
          </Link>
        </li>
        <li>
          <Link to="/registro" className={`nav-link text-white ${isActive('/registro')}`}>
            Registro
          </Link>
        </li>
        <li>
          <Link to="/carrito" className={`nav-link text-white ${isActive('/carrito')}`}>
            Carrito de Compras
          </Link>
        </li>
      </ul>
      <hr />
      <div className="dropdown">
        <a href="#" className="d-flex align-items-center text-white text-decoration-none dropdown-toggle" id="dropdownUser1" data-bs-toggle="dropdown" aria-expanded="false">
          <img src="https://github.com/mdo.png" alt="" width="32" height="32" className="rounded-circle me-2" />
          <strong>Usuario</strong>
        </a>
        <ul className="dropdown-menu dropdown-menu-dark text-small shadow" aria-labelledby="dropdownUser1">
          <li><a className="dropdown-item" href="#">Perfil</a></li>
          <li><a className="dropdown-item" href="#">Configuración</a></li>
          <li><hr className="dropdown-divider" /></li>
          <li><a className="dropdown-item" href="#">Cerrar sesión</a></li>
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;