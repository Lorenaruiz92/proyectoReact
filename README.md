🌍 WildSoul Travels ✈️

Proyecto final Full Stack.

La aplicación permite explorar viajes por continente, ver detalles de cada viaje, gestionar favoritos, añadir viajes a un carrito y realizar una reserva simulada. Incluye autenticación de usuarios y un panel básico de administración.



🛠️ Tecnologías utilizadas

 Frontend:

* React
* React Router
* Context API + Custom Hooks
* CSS puro

 Backend:

* Node.js
* Express
* MongoDB + Mongoose
* bcrypt (encriptación de contraseñas)

 Otros:

* Cloudinary (gestión de imágenes)
* LocalStorage (persistencia de carrito)



 Estructura del proyecto:


frontend/
 ├─ src/
 │  ├─ components/
 │  ├─ pages/
 │  ├─ hooks/
 │  ├─ context/
 │  ├─ services/
 │  └─ App.jsx

backend/
 ├─ controllers/
 ├─ models/
 ├─ routes/
 ├─ config/
 └─ index.js




🔐 Autenticación:

* Registro y login de usuarios
* Contraseñas cifradas con bcrypt
* Roles de usuario (user / admin)



 Funcionalidades principales:

* Búsqueda de viajes por continente
* Visualización de detalles de un viaje
* Gestión de favoritos
* Carrito de viajes
* Reserva simulada (checkout)
* Persistencia del carrito con LocalStorage
* Gestión de imágenes con Cloudinary



 🛒 Arquitectura del carrito (Context + Hook)

CartProvider: almacena únicamente el estado del carrito
useCart: encapsula toda la lógica (añadir, eliminar, reservar)

Este enfoque sigue buenas prácticas y separación de responsabilidades.



🚀 Instalación y ejecución

 Backend:

npm install
npm start


Frontend:

npm install
npm run dev




 📌 Notas finales

Proyecto desarrollado con fines educativos siguiendo una estructura clara, escalable y académicamente correcta.



👩‍💻 Autor/a: Lorena Ruiz Lara
📚 Curso: Desarrollo Web Full Stack
