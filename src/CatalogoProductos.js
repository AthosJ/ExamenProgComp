// src/CatalogoProductos.js
import React from 'react';
import ProductoItem from './ProductoItem';

class CatalogoProductos extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      productos: [
        { id: 1, nombre: 'Teclado Mecánico', precio: 45000 },
        { id: 2, nombre: 'Mouse Inalámbrico', precio: 22000 },
        { id: 3, nombre: 'Monitor 24"', precio: 135000 }
      ],
      carrito: []
    };
  }

  // Callback recibido desde el componente hijo para actualizar el carrito con this.setState
  handleAgregarAlCarrito = (productoSeleccionado) => {
    this.setState((prevState) => ({
      carrito: [...prevState.carrito, productoSeleccionado]
    }));
  };

  render() {
    const { productos, carrito } = this.state;
    const total = carrito.reduce((acc, item) => acc + item.precio, 0);

    return (
      <div className="card p-4 mb-4">
        <h2 className="mb-3">Ejercicio 1: Catálogo y Carrito (Padre / Hijo)</h2>

        <div className="row">
          {productos.map((producto) => (
            <ProductoItem
              key={producto.id}
              producto={producto}
              onAgregarAlCarrito={this.handleAgregarAlCarrito}
            />
          ))}
        </div>

        <div className="alert alert-info mt-3">
          <h5>Carrito de Compras ({carrito.length} productos)</h5>
          {carrito.length === 0 ? (
            <p className="mb-0">El carrito está vacío.</p>
          ) : (
            <ul className="mb-2">
              {carrito.map((item, index) => (
                <li key={`${item.id}-${index}`}>
                  {item.nombre} - ${item.precio}
                </li>
              ))}
            </ul>
          )}
          <strong>Total: ${total}</strong>
        </div>
      </div>
    );
  }
}

export default CatalogoProductos;