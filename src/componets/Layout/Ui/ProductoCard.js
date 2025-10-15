import React, { useState } from 'react';
import { useCarrito } from '../../context/CarritoContext';

const ProductoCard = ({ producto }) => {
  const [cantidad, setCantidad] = useState(1);
  const { agregarAlCarrito } = useCarrito();
  
  const handleCantidadChange = (e) => {
    const value = parseInt(e.target.value);
    setCantidad(value > 0 ? value : 1);
  };
  
  const handleAgregarAlCarrito = () => {
    agregarAlCarrito(producto, cantidad);
    setCantidad(1); // Resetear cantidad después de agregar
    
    // Mostrar mensaje de confirmación
    const toast = new window.bootstrap.Toast(document.getElementById('carritoToast'));
    toast.show();
  };
  
  return (
    <div className="card h-100 shadow-sm">
      <img 
        src={producto.imagen || `https://via.placeholder.com/300x200?text=${producto.nombre}`} 
        className="card-img-top" 
        alt={producto.nombre} 
      />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{producto.nombre}</h5>
        <p className="card-text text-success fw-bold">${producto.precio}</p>
        <p className="card-text">
          <small className={`text-${producto.stock > 0 ? 'muted' : 'danger'}`}>
            {producto.stock > 0 ? `Stock: ${producto.stock} unidades` : 'Agotado'}
          </small>
        </p>
        <div className="mt-auto">
          <div className="input-group mb-3">
            <input 
              type="number" 
              className="form-control" 
              value={cantidad} 
              onChange={handleCantidadChange}
              min="1"
              max={producto.stock}
              disabled={producto.stock <= 0}
            />
            <button 
              className="btn btn-success" 
              onClick={handleAgregarAlCarrito}
              disabled={producto.stock <= 0}
            >
              Agregar al carrito
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductoCard;