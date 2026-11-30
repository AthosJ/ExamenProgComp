# Examen Final - Programación de Componentes (PROC0923_EX)

Aplicación web y móvil híbrida desarrollada con **React**, **Bootstrap**, **Firebase** (Authentication, Firestore, Storage y Cloud Functions) y empaquetada para **Android** mediante **Apache Cordova** y **Gradle**.

## Enlaces del Proyecto

- **Repositorio GitHub:** [https://github.com/AthosJ/ExamenProgComp](https://github.com/AthosJ/ExamenProgComp)
- **Despliegue Web (Netlify)**:https://programaciondecomponentes.netlify.app/
- **Video de Presentación**: https://youtu.be/trGvQJ104sc?si=EwUTSl4KJobvTC5v

---

## Estructura del Proyecto

```text
taller2-react/
├── public/
│   └── index.html              # Plantilla HTML principal
├── src/
│   ├── App.js                  # Componente raíz, navegación y gestión de estado principal
│   ├── index.js                # Punto de entrada de la aplicación React
│   ├── firebase.js             # Configuración e inicialización de Firebase v8
│   ├── CatalogoProductos.js    # Componente padre del listado de productos y carrito
│   ├── ProductoItem.js         # Componente hijo para cada tarjeta de producto (props y eventos)
│   └── RegistroCloud.js        # Formulario validado e integración con Auth, Storage y Firestore
├── functions/                  # Cloud Functions de Firebase (opcional/servidor)
├── package.json                # Dependencias y scripts de compilación
└── README.md                   # Documentación del proyecto
```

---

## Tecnologías y Dependencias Utilizadas

- **React** (Componentes funcionales, Hooks `useState` / `useEffect`, comunicación Padre-Hijo mediante `props` y callbacks)
- **Bootstrap 5** (Diseño responsivo y estilizado de interfaz)
- **Simple React Validator** (`simple-react-validator` para validación de campos en tiempo real)
- **Firebase (`firebase@8.10.1`)**:
  - **Authentication:** Registro e inicio de sesión de usuarios con correo y contraseña.
  - **Cloud Firestore:** Almacenamiento y consulta en tiempo real de registros.
  - **Cloud Storage:** Carga de archivos/imágenes asociados a los registros.
  - **Cloud Functions:** Lógica serverless complementaria.
- **Apache Cordova / Android SDK / Gradle:** Empaquetado híbrido, generación de paquete de lanzamiento y firma digital (`app-firmada.apk`).

---

## Requisitos Previos

- **Node.js** (v16 o superior) y **npm**
- **Cuenta y proyecto en Firebase** con Authentication, Firestore y Storage habilitados
- Para compilación móvil Android:
  - **Java JDK 17**
  - **Android Studio / Android SDK** (`platform-tools`, `build-tools`, `cmdline-tools`)
  - **Apache Cordova** (`npm install -g cordova`)

---

## Instalación y Ejecución en Local (Web)

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/AthosJ/ExamenProgComp.git
   cd ExamenProgComp
   ```

2. Instalar las dependencias del proyecto:
   ```bash
   npm install
   ```

3. Ejecutar el servidor de desarrollo:
   ```bash
   npm start
   ```
   La aplicación quedará disponible en `http://localhost:3000`.

4. Generar la compilación de producción:
   ```bash
   npm run build
   ```

---

## Despliegue Web en Netlify

1. Conectar el repositorio `https://github.com/AthosJ/ExamenProgComp` en Netlify.
2. Configurar los parámetros de compilación:
   - **Build command:** `npm run build`
   - **Publish directory:** `build`
3. Ejecutar el despliegue continuo desde la rama `main`.

---

## Empaquetado y Firma de APK Android (Cordova)

1. Crear el proyecto Cordova y agregar la plataforma Android:
   ```bash
   cordova create examen-android cl.examen.taller2 ExamenProgComp
   cd examen-android
   cordova platform add android
   ```

2. Copiar la compilación `build/` de React dentro de `www/` ajustando las rutas relativas en `www/index.html`.

3. Compilar el paquete release con Gradle:
   ```bash
   ./platforms/android/gradlew.bat -p ./platforms/android assembleRelease
   ```

4. Generar el certificado y firmar el APK con `apksigner`:
   ```bash
   keytool -genkey -v -keystore examen-release.keystore -alias examen_key -keyalg RSA -keysize 2048 -validity 10000
   apksigner sign --ks examen-release.keystore --ks-key-alias examen_key --out app-firmada.apk platforms/android/app/build/outputs/apk/release/app-release-unsigned.apk
   ```

5. Instalar y probar en dispositivo o emulador Android:
   ```bash
   adb install -r app-firmada.apk
   ```

---

## Funcionalidades Implementadas

1. **Catálogo y Carrito de Compras (Ejercicio 1):**
   - Renderizado dinámico de productos mediante componentes padre e hijo (`CatalogoProductos` y `ProductoItem`).
   - Comunicación mediante `props` y funciones callback para agregar productos y calcular el total dinámicamente.
2. **Formulario con Validación (Ejercicio 2):**
   - Validación de campos obligatorios, formato de correo electrónico y reglas personalizadas usando `simple-react-validator`.
3. **Integración con Firebase (Ejercicio 3):**
   - Autenticación de usuarios, carga de archivos a Storage y persistencia/listado de datos en Firestore.
