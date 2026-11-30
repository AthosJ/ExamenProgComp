// src/App.js
import React from 'react';
import CatalogoProductos from './CatalogoProductos';
import RegistroCloud from './RegistroCloud';

function App() {
  return (
    <div className="container py-4">
      <h1 className="text-center mb-4">Examen - Programación de Componentes</h1>
      <CatalogoProductos />
      <RegistroCloud />
    </div>
  );
}

export default App;