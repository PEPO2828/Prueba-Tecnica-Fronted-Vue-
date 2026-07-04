# Overskull Product Frontend

Frontend de la prueba técnica Full Stack Laravel + Vue para la gestión de productos y categorías.

Este proyecto consume la API REST del backend Laravel.

## Requisitos

Antes de ejecutar el frontend, tener instalado:

- Node.js
- npm

También debe estar levantado el backend en:

```bash
http://127.0.0.1:8000
```

## Instalación

Clonar el proyecto e ingresar a la carpeta:

```bash
cd front-vue
```

Instalar dependencias:

```bash
npm install
```

## Ejecutar en local

```bash
npm run dev
```

El frontend se ejecuta en:

```bash
http://localhost:5173
```

## API backend

El frontend consume la API desde:

```bash
http://127.0.0.1:8000/api
```

La URL base está configurada en:

```bash
src/services/api.js
```

## Rutas disponibles

| Ruta | Descripción |
|---|---|
| `/` | Dashboard |
| `/products` | Listado de productos |
| `/products/create` | Crear producto |
| `/products/:id/edit` | Editar producto |
| `/categories` | Gestión de categorías |

## Funcionalidades

- Dashboard con resumen de productos, categorías y stock.
- CRUD de productos.
- CRUD de categorías.
- Validaciones en formularios.
- Manejo de estados de carga, éxito y error.
- Consumo de API con Axios.
- Interceptor global para errores HTTP.
- Estado global con Pinia.
- Navegación con Vue Router.
- Estilos con Tailwind CSS.

## Estructura principal

```bash
src/
├─ assets/
├─ components/
├─ router/
├─ services/
├─ stores/
├─ utils/
├─ views/
├─ App.vue
└─ main.js
```

## Comandos útiles

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Docker

No se incluye Docker en este frontend.  
La prueba lo considera opcional.

## Nota

Si el backend usa otra URL o puerto, actualizar el `baseURL` en:

```bash
src/services/api.js
```