import React from 'react';
import { Link } from 'react-router-dom';

const NoticiaCard = ({ noticia }) => {
  return (
    <div className="card h-100 shadow-sm">
      <div className="card-body">
        <h5 className="card-title">{noticia.titulo}</h5>
        <p className="card-text text-muted">
          <small>{new Date(noticia.fecha).toLocaleDateString('es-ES')}</small>
        </p>
        <p className="card-text">{noticia.resumen}</p>
      </div>
      <div className="card-footer bg-transparent border-top-0">
        <Link to={`/noticias/${noticia.id}`} className="btn btn-outline-success">
          Leer más
        </Link>
      </div>
    </div>
  );
};

export default NoticiaCard;