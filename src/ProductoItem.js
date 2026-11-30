    // src/ProductoItem.js
import React from 'react';

function ProductoItem(props) {
  const { producto, onAgregarAlCarrito } = props;

  return (
    <div className="col-md-4 mb-3">
      <div className="card h-100 shadow-sm">
        <div className="card-body d-flex flex-column justify-content-between">
          <div>
            <h5 className="card-title">{producto.nombre}</h5>
            <p className="card-text text-muted">${producto.precio}</p>
          </div>
          <button
            type="button"
            className="btn btn-primary mt-2"
            onClick={() => onAgregarAlCarrito(producto)}
          >
            Agregar al carrito
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductoItem;