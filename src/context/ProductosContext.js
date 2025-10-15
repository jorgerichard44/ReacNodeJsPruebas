import React, { createContext, useContext, useState, useEffect } from 'react';

// Datos iniciales basados en stock.html
const productosIniciales = [
  { id: 1, nombre: 'Lechuga', precio: 1200, stock: 15, imagen: '/assets/images/lechuga.jpg' },
  { id: 2, nombre: 'Tomate', precio: 1500, stock: 10, imagen: '/assets/images/tomate.jpg' },
  { id: 3, nombre: 'Zanahoria', precio: 1000, stock: 20, imagen: '/assets/images/zanahoria.jpg' },
  { id: 4, nombre: 'Espinaca', precio: 1300, stock: 8, imagen: '/assets/images/espinaca.jpg' },
  { id: 5, nombre: 'Pepino', precio: 900, stock: 12, imagen: '/assets/images/pepino.jpg' }
];

const ProductosContext = createContext();

export const ProductosProvider = ({ children }) => {
  const [productos, setProductos] = useState(() => {
    // Intentar recuperar productos del localStorage
    const guardados = localStorage.getItem('productos');
    return guardados ? JSON.parse(guardados) : productosIniciales;
  });

  // Guardar productos en localStorage cuando cambian
  useEffect(() => {
    localStorage.setItem('productos', JSON.stringify(productos));
  }, [productos]);

  // Actualizar stock de un producto
  const actualizarStock = (id, cantidad) => {
    setProductos(prev =>
      prev.map(producto => {
        if (producto.id === id) {
          const nuevoStock = Math.max(0, producto.stock + cantidad);
          return { ...producto, stock: nuevoStock };
        }
        return producto;
      })
    );
  };

  // Actualizar precio de un producto
  const actualizarPrecio = (id, nuevoPrecio) => {
    if (nuevoPrecio < 0) return;
    
    setProductos(prev =>
      prev.map(producto => {
        if (producto.id === id) {
          return { ...producto, precio: nuevoPrecio };
        }
        return producto;
      })
    );
  };

  // Añadir nuevo producto
  const agregarProducto = (nuevoProducto) => {
    const id = Math.max(0, ...productos.map(p => p.id)) + 1;
    setProductos(prev => [...prev, { ...nuevoProducto, id }]);
  };

  // Eliminar producto
  const eliminarProducto = (id) => {
    setProductos(prev => prev.filter(producto => producto.id !== id));
  };

  const value = {
    productos,
    actualizarStock,
    actualizarPrecio,
    agregarProducto,
    eliminarProducto
  };

  return (
    <ProductosContext.Provider value={value}>
      {children}
    </ProductosContext.Provider>
  );
};

export const useProductos = () => {
  const context = useContext(ProductosContext);
  if (!context) {
    throw new Error('useProductos debe usarse dentro de un ProductosProvider');
  }
  return context;
};