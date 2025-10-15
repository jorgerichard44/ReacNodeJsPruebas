import React from 'react';
import { useCarrito } from '../../context/CarritoContext';

const CarritoItem = ({ item }) => {
  const { actualizarCantidad, eliminarDelCarrito } = useCarrito();
  
  const handleCantidadChange = (e) => {
    const nuevaCantidad = parseInt(e.target.value);
    actualizarCantidad(item.id, nuevaCantidad);
  };
  
  const subtotal = item.precio * item.cantidad;
  
  return (
    <tr>
      <td>
        <div className="d-flex align-items-center">
          <img 
            src={item.imagen || `https://via.placeholder.com/50x50?text=${item.nombre}`} 
            alt={item.nombre}
            className="me-2"
            style={{ width: '50px', height: '50px', objectFit: 'cover' }}
          />
          <span>{item.nombre}</span>
        </div>
      </td>
      <td>${item.precio}</td>
      <td>
        <input
          type="number"
          className="form-control form-control-sm"
          style={{ width: '70px' }}
          value={item.cantidad}
          onChange={handleCantidadChange}
          min="1"
        />
      </td>
      <td>${subtotal}</td>
      <td>
        <button 
          className="btn btn-sm btn-outline-danger"
          onClick={() => eliminarDelCarrito(item.id)}
        >
          <i className="bi bi-trash"></i> Eliminar
        </button>
      </td>
    </tr>
  );
};

export default CarritoItem;