import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import SimpleReactValidator from 'simple-react-validator';
import { db, functions } from './firebase';

function GestionTareas() {
  const [tareas, setTareas] = useState([]);
  const [nombre, setNombre] = useState('');
  const [fechaLimite, setFechaLimite] = useState('');
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [, forceUpdate] = useState({});

  const validator = useRef(
    new SimpleReactValidator({
      messages: {
        required: 'Este campo es obligatorio.'
      }
    })
  );

  useEffect(() => {
    const unsubscribe = db.collection('tareas').onSnapshot((snapshot) => {
      const docs = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setTareas(docs);
    });
    return () => unsubscribe();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validator.current.allValid()) {
      try {
        const response = await axios.get('https://jsonplaceholder.typicode.com/posts/1');
        const prioridadSugerida = response.data.id % 2 === 0 ? 'Media' : 'Alta (Sugerida)';

        await db.collection('tareas').add({
          nombre,
          fechaLimite,
          prioridad: prioridadSugerida,
          creadaEn: new Date()
        });

        setNombre('');
        setFechaLimite('');
        setMostrarFormulario(false);
        validator.current.hideMessages();
      } catch (error) {
        console.error('Error al crear tarea:', error);
      }
    } else {
      validator.current.showMessages();
      forceUpdate({});
    }
  };

  const handleEliminar = async (id) => {
    try {
      const eliminarTareaFn = functions.httpsCallable('eliminarTarea');
      await eliminarTareaFn({ id });
    } catch (error) {
      console.error('Error al eliminar tarea:', error);
    }
  };

  return (
    <div style={{ border: '1px solid #ccc', padding: '20px', margin: '20px 0' }}>
      <h2>CASO N°2: Gestión de Tareas</h2>

      <button onClick={() => setMostrarFormulario(!mostrarFormulario)}>
        {mostrarFormulario ? 'Cancelar' : 'Agregar Tarea'}
      </button>

      {mostrarFormulario && (
        <form onSubmit={handleSubmit} style={{ marginTop: '15px' }}>
          <div>
            <label>Nombre de la Tarea: </label>
            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              onBlur={() => validator.current.showMessageFor('nombre')}
            />
            {validator.current.message('nombre', nombre, 'required')}
          </div>
          <div style={{ marginTop: '10px' }}>
            <label>Fecha Límite: </label>
            <input
              type="date"
              value={fechaLimite}
              onChange={(e) => setFechaLimite(e.target.value)}
              onBlur={() => validator.current.showMessageFor('fechaLimite')}
            />
            {validator.current.message('fechaLimite', fechaLimite, 'required')}
          </div>
          <button type="submit" style={{ marginTop: '10px' }}>Guardar Tarea</button>
        </form>
      )}

      <hr />

      {tareas.length === 0 ? (
        <p>No hay tareas pendientes</p>
      ) : (
        <ul>
          {tareas.map((task) => (
            <React.Fragment key={task.id}>
              <li>
                <strong>{task.nombre}</strong> - Fecha Límite: {task.fechaLimite}
                <br />
                <small>Prioridad obtenida (Axios): {task.prioridad}</small>
                <br />
                <button onClick={() => handleEliminar(task.id)} style={{ color: 'red', marginTop: '5px' }}>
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

export default GestionTareas;