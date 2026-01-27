# 📦 Inventory System – API REST con Base de Datos

Sistema de inventario simple desarrollado con **Python + FastAPI**, enfocado en el manejo de datos mediante una base de datos relacional y consumo desde una interfaz web con **HTML, CSS y JavaScript**.  
Proyecto ideal para demostrar conocimientos en **backend, bases de datos y APIs REST**.

---

## 🚀 Tecnologías Utilizadas

### Backend
- Python 3
- FastAPI
- Uvicorn
- SQLite
- SQLAlchemy

### Frontend
- HTML5
- CSS3
- JavaScript (Fetch API)

---

## 📁 Estructura del Proyecto

inventory-system
│
├── backend
│ ├── main.py # API FastAPI
│ ├── database.py # Conexión a la base de datos
│ ├── models.py # Modelos de datos
│
├── database
│ └── schema.sql # Estructura de la base de datos
│
├── frontend
│ ├── index.html # Interfaz de usuario
│ ├── style.css # Estilos
│ └── app.js # Conexión con la API
│
└── README.md

---

## ⚙️ Cómo Funciona el Sistema

1. **Backend (FastAPI)**  
   - Expone una API REST que permite:
     - Crear productos
     - Listar productos
     - Actualizar información
     - Eliminar productos
   - La API se ejecuta en `http://localhost:8000`.

2. **Base de Datos (SQLite)**  
   - Almacena los productos con campos como:
     - ID
     - Nombre
     - Cantidad
     - Precio
   - Se gestiona mediante SQLAlchemy.

3. **Frontend (HTML + JS)**  
   - El usuario interactúa con una interfaz web simple.
   - JavaScript utiliza `fetch()` para comunicarse con la API.
   - Las acciones del usuario (agregar, ver productos) se reflejan en tiempo real.

4. **Comunicación Cliente–Servidor**
   - El frontend envía solicitudes HTTP (GET, POST, DELETE).
   - El backend procesa los datos y responde en formato JSON.

---

## ▶️ Cómo Ejecutar el Proyecto

### 1️⃣ Instalar dependencias
```bash
pip install fastapi uvicorn sqlalchemy

##Desde la carpeta backend:

python -m uvicorn main:app --reload

##Swagger UI:

http://localhost:8000/docs