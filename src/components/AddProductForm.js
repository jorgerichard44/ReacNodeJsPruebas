// src/components/AddProductForm.jsx
import { useState } from 'react';

function AddProductForm({ onAddProduct, onCancel }) {
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    stock: '',
    category: 'Verduras',
    image: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newProduct = {
      ...formData,
      price: parseFloat(formData.price),
      stock: parseInt(formData.stock)
    };

    onAddProduct(newProduct);
    
    setFormData({
      name: '',
      price: '',
      stock: '',
      category: 'Verduras',
      image: ''
    });
  };

  return (
    <div className="add-product-form">
      <h2>➕ Agregar Nuevo Producto</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Nombre del Producto:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Precio:</label>
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            required
            min="0"
          />
        </div>

        <div className="form-group">
          <label>Stock:</label>
          <input
            type="number"
            name="stock"
            value={formData.stock}
            onChange={handleChange}
            required
            min="0"
          />
        </div>

        <div className="form-group">
          <label>Categoría:</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
          >
            <option value="Verduras">Verduras</option>
            <option value="Hierbas">Hierbas</option>
            <option value="Frutas">Frutas</option>
          </select>
        </div>

        <div className="form-group">
          <label>URL de Imagen:</label>
          <input
            type="url"
            name="image"
            value={formData.image}
            onChange={handleChange}
            placeholder="https://ejemplo.com/imagen.jpg"
            required
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary">
            ✅ Agregar
          </button>
          <button type="button" onClick={onCancel} className="btn-secondary">
            ❌ Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddProductForm;
