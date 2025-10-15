import React, { useEffect } from 'react';

const Carrusel = () => {
  // Inicializar el carrusel de Bootstrap cuando el componente se monta
  useEffect(() => {
    // Asegurarse de que Bootstrap está disponible
    if (typeof window !== 'undefined' && window.bootstrap) {
      const carouselElement = document.getElementById('carouselHuerto');
      if (carouselElement) {
        new window.bootstrap.Carousel(carouselElement, {
          interval: 5000,
          wrap: true
        });
      }
    }
  }, []);

  return (
    <div id="carouselHuerto" className="carousel slide mb-4" data-bs-ride="carousel">
      <div className="carousel-indicators">
        <button type="button" data-bs-target="#carouselHuerto" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
        <button type="button" data-bs-target="#carouselHuerto" data-bs-slide-to="1" aria-label="Slide 2"></button>
        <button type="button" data-bs-target="#carouselHuerto" data-bs-slide-to="2" aria-label="Slide 3"></button>
      </div>
      <div className="carousel-inner rounded shadow">
        <div className="carousel-item active">
          <img src="https://via.placeholder.com/1200x400?text=Huerto+Online" className="d-block w-100" alt="Huerto Online" />
          <div className="carousel-caption d-none d-md-block">
            <h2>Bienvenido a Huerto Online</h2>
            <p>Los mejores productos orgánicos directamente a tu hogar</p>
          </div>
        </div>
        <div className="carousel-item">
          <img src="https://via.placeholder.com/1200x400?text=Productos+Frescos" className="d-block w-100" alt="Productos Frescos" />
          <div className="carousel-caption d-none d-md-block">
            <h2>Productos Frescos</h2>
            <p>Cultivados con amor y cuidado para tu familia</p>
          </div>
        </div>
        <div className="carousel-item">
          <img src="https://via.placeholder.com/1200x400?text=Cultivo+Orgánico" className="d-block w-100" alt="Cultivo Orgánico" />
          <div className="carousel-caption d-none d-md-block">
            <h2>Cultivo Orgánico</h2>
            <p>Respetando el medio ambiente y tu salud</p>
          </div>
        </div>
      </div>
      <button className="carousel-control-prev" type="button" data-bs-target="#carouselHuerto" data-bs-slide="prev">
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Anterior</span>
      </button>
      <button className="carousel-control-next" type="button" data-bs-target="#carouselHuerto" data-bs-slide="next">
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Siguiente</span>
      </button>
    </div>
  );
};

export default Carrusel;