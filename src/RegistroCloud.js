// src/RegistroCloud.js
import React, { useState, useRef, useEffect } from 'react';
import SimpleReactValidator from 'simple-react-validator';
import { db, auth, storage } from './firebase';

function RegistroCloud() {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');
  const [archivo, setArchivo] = useState(null);
  const [usuarioActual, setUsuarioActual] = useState(null);
  const [registros, setRegistros] = useState([]);
  const [mensajeEstado, setMensajeEstado] = useState('');
  const [, forceUpdate] = useState({});

  const validator = useRef(
    new SimpleReactValidator({
      messages: {
        required: 'Este campo es obligatorio.',
        email: 'Ingresa un correo electrónico válido.',
        min: 'Debe tener al menos :min caracteres.'
      }
    })
  );

  // Observar sesión de Firebase Auth y escuchar registros de Firestore
  useEffect(() => {
    const unsubscribeAuth = auth.onAuthStateChanged((user) => {
      setUsuarioActual(user);
    });

    const unsubscribeDb = db.collection('registros_examen').onSnapshot((snapshot) => {
      const lista = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setRegistros(lista);
    });

    return () => {
      unsubscribeAuth();
      unsubscribeDb();
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensajeEstado('');

    if (validator.current.allValid()) {
      try {
        // 1. Firebase Auth: registrar o iniciar sesión
        let credencial;
        try {
          credencial = await auth.createUserWithEmailAndPassword(correo, password);
        } catch (authError) {
          if (authError.code === 'auth/email-already-in-use') {
            credencial = await auth.signInWithEmailAndPassword(correo, password);
          } else {
            throw authError;
          }
        }

        // 2. Firebase Storage: subir archivo si se seleccionó uno
        let urlArchivo = '';
        if (archivo) {
          const refArchivo = storage.ref(`archivos_examen/${Date.now()}_${archivo.name}`);
          await refArchivo.put(archivo);
          urlArchivo = await refArchivo.getDownloadURL();
        }

        // 3. Firestore Database: guardar datos del formulario
        await db.collection('registros_examen').add({
          nombre,
          correo,
          uid: credencial.user.uid,
          urlArchivo,
          creadoEn: new Date()
        });

        setNombre('');
        setCorreo('');
        setPassword('');
        setArchivo(null);
        validator.current.hideMessages();
        setMensajeEstado('Registro guardado correctamente en Auth, Storage y Firestore.');
      } catch (error) {
        console.error('Error al procesar formulario:', error);
        setMensajeEstado(`Error: ${error.message}`);
      }
    } else {
      validator.current.showMessages();
      forceUpdate({});
    }
  };

  const handleCerrarSesion = () => {
    auth.signOut();
  };

  return (
    <div className="card p-4 mb-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="mb-0">Ejercicios 2 y 3: Formulario, Auth, Storage y Firestore</h2>
        {usuarioActual && (
          <button type="button" className="btn btn-outline-danger btn-sm" onClick={handleCerrarSesion}>
            Cerrar sesión ({usuarioActual.email})
          </button>
        )}
      </div>

      {mensajeEstado && (
        <div className="alert alert-success" role="alert">
          {mensajeEstado}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Nombre completo</label>
          <input
            type="text"
            className="form-control"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            onBlur={() => validator.current.showMessageFor('nombre')}
          />
          <div className="text-danger small">
            {validator.current.message('nombre', nombre, 'required')}
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label">Correo electrónico</label>
          <input
            type="email"
            className="form-control"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            onBlur={() => validator.current.showMessageFor('correo')}
          />
          <div className="text-danger small">
            {validator.current.message('correo', correo, 'required|email')}
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label">Contraseña (mín. 6 caracteres)</label>
          <input
            type="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onBlur={() => validator.current.showMessageFor('password')}
          />
          <div className="text-danger small">
            {validator.current.message('password', password, 'required|min:6')}
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label">Archivo adjunto (Firebase Storage - opcional)</label>
          <input
            type="file"
            className="form-control"
            onChange={(e) => setArchivo(e.target.files[0] || null)}
          />
        </div>

        <button type="submit" className="btn btn-success">
          Enviar y Guardar en Firebase
        </button>
      </form>

      <hr className="my-4" />

      <h5>Registros almacenados en Firestore</h5>
      {registros.length === 0 ? (
        <p className="text-muted">No hay registros guardados aún.</p>
      ) : (
        <ul className="list-group">
          {registros.map((reg) => (
            <li key={reg.id} className="list-group-item">
              <strong>{reg.nombre}</strong> — {reg.correo}
              {reg.urlArchivo && (
                <div>
                  <a href={reg.urlArchivo} target="_blank" rel="noreferrer">
                    Ver archivo en Storage
                  </a>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default RegistroCloud;