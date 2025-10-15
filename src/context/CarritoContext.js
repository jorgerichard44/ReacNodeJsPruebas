import React, { createContext, useContext, useState, useEffect } from 'react';

const CarritoContext = createContext();

export const CarritoProvider = ({ children }) => {
  const [items, setItems] = useState(() => {
    // Intentar recuperar carrito del localStorage
    const guardados = localStorage.getItem('carrito');
    return guardados ? JSON.parse(guardados) : [];
  });

  // Guardar carrito en localStorage cuando cambia
  useEffect(() => {
    localStorage.setItem('carrito', JSON.stringify(items));
  }, [items]);

  // Añadir un producto al carrito
  const agregarAlCarrito = (producto, cantidad = 1) => {
    setItems(prev => {
      const itemExistente = prev.find(item => item.id === producto.id);
      
      if (itemExistente) {
        // Si el producto ya está en el carrito, actualizar cantidad
        return prev.map(item => 
          item.id === producto.id 
            ? { ...item, cantidad: item.cantidad + cantidad } 
            : item
        );
      } else {
        // Si es un producto nuevo, añadirlo al carrito
        return [...prev, { ...producto, cantidad }];
      }
    });
  };

  // Eliminar un producto del carrito
  const eliminarDelCarrito = (id) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  // Actualizar cantidad de un producto
  const actualizarCantidad = (id, cantidad) => {
    if (cantidad <= 0) {
      eliminarDelCarrito(id);
      return;
    }
    
    setItems(prev => 
      prev.map(item => 
        item.id === id ? { ...item, cantidad } : item
      )
    );
  };

  // Vaciar carrito
  const vaciarCarrito = () => {
    setItems([]);
  };

  // Calcular total del carrito
  const total = items.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);

  // Calcular número total de items
  const cantidadItems = items.reduce((sum, item) => sum + item.cantidad, 0);

  const value = {
    items,
    agregarAlCarrito,
    eliminarDelCarrito,
    actualizarCantidad,
    vaciarCarrito,
    total,
    cantidadItems
  };

  return (
    <CarritoContext.Provider value={value}>
      {children}
    </CarritoContext.Provider>
  );
};

export const useCarrito = () => {
  const context = useContext(CarritoContext);
  if (!context) {
    throw new Error('useCarrito debe usarse dentro de un CarritoProvider');
  }
  return context;
};