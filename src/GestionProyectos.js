import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import SimpleReactValidator from 'simple-react-validator';
import { db, functions } from './firebase';

function GestionProyectos() {
  const [proyectos, setProyectos] = useState([]);
  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [, forceUpdate] = useState({});

  const validator = useRef(
    new SimpleReactValidator({
      messages: {
        required: 'Este campo es obligatorio.',
        min: 'La descripción debe tener al menos :min caracteres.'
      }
    })
  );

  useEffect(() => {
    const unsubscribe = db.collection('proyectos').onSnapshot((snapshot) => {
      const docs = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setProyectos(docs);
    });
    return () => unsubscribe();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validator.current.allValid()) {
      try {
        const response = await axios.get('https://jsonplaceholder.typicode.com/todos/1');
        const datoAdicional = response.data.title;

        await db.collection('proyectos').add({
          nombre,
          descripcion,
          datoAdicional,
          fechaCreacion: new Date()
        });

        setNombre('');
        setDescripcion('');
        setMostrarFormulario(false);
        validator.current.hideMessages();
      } catch (error) {
        console.error('Error al agregar el proyecto:', error);
      }
    } else {
      validator.current.showMessages();
      forceUpdate({});
    }
  };

  const handleEliminar = async (id) => {
    try {
      const eliminarProyectoFn = functions.httpsCallable('eliminarProyecto');
      await eliminarProyectoFn({ id });
    } catch (error) {
      console.error('Error al eliminar proyecto:', error);
    }
  };

  return (
    <div style={{ border: '1px solid #ccc', padding: '20px', margin: '20px 0' }}>
      <h2>CASO N°1: Gestión de Proyectos</h2>

      <button onClick={() => setMostrarFormulario(!mostrarFormulario)}>
        {mostrarFormulario ? 'Cancelar' : 'Agregar Proyecto'}
      </button>

      {mostrarFormulario && (
        <form onSubmit={handleSubmit} style={{ marginTop: '15px' }}>
          <div>
            <label>Nombre del Proyecto: </label>
            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              onBlur={() => validator.current.showMessageFor('nombre')}
            />
            {validator.current.message('nombre', nombre, 'required')}
          </div>
          <div style={{ marginTop: '10px' }}>
            <label>Descripción: </label>
            <textarea
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              onBlur={() => validator.current.showMessageFor('descripcion')}
            />
            {validator.current.message('descripcion', descripcion, 'required|min:10')}
          </div>
          <button type="submit" style={{ marginTop: '10px' }}>Guardar Proyecto</button>
        </form>
      )}

      <hr />

      {proyectos.length === 0 ? (
        <p>No hay proyectos</p>
      ) : (
        <ul>
          {proyectos.map((proj) => (
            <React.Fragment key={proj.id}>
              <li>
                <strong>{proj.nombre}</strong> - {proj.descripcion}
                <br />
                <small>Dato adicional (Axios): {proj.datoAdicional}</small>
                <br />
                <button onClick={() => handleEliminar(proj.id)} style={{ color: 'red', marginTop: '5px' }}>
                  Eliminar (Firebase Function)
                </button>
              </li>
              <br />
            </React.Fragment>
          ))}
        </ul>
      )}
    </div>
  );
}

export default GestionProyectos;