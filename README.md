# NovaMarket - E-Commerce Web
NovaMarket es una PYME dedicada a la comercialización de productos tecnológicos, especializada en accesorios, periféricos y gadgets. Su modelo de ventas se ha basado principalmente en redes sociales y marketplaces de terceros. Si bien estos canales permitieron el inicio de las operaciones, generaron una dependencia total de plataformas externas, dificultando la gestión unificada del catálogo y limitando la construcción de una relación directa con los clientes.

## Objetivo del Proyecto
El objetivo principal es desarrollar un **Producto Mínimo Viable (MVP) Web** que otorgue a NovaMarket su propia **independencia digital**. La plataforma busca validar el flujo completo de venta online, ofreciendo a los clientes una experiencia de compra fluida e intuitiva, y brindando al equipo de trabajo una herramienta centralizada para administrar productos y dar seguimiento a los pedidos.

## Capturas de Pantalla

| Home | Catálogo |
| :---: | :---: |
| ![Home](docs/screenshots/Home.png) | ![Catálogo](docs/screenshots/Catalogo.png) |

| Detalle de Producto | Flujo de Carrito |
| :---: | :---: |
| ![Detalle](docs/screenshots/DetalleProducto.png) | ![Carrito](docs/screenshots/flujoCarrito.gif) |

| Panel de Cuenta | Panel de Administración |
| :---: | :---: |
| ![Cuenta](docs/screenshots/PanelCuenta.png) | ![Admin](docs/screenshots/PanelAdmin.png) |

## Funcionalidades

**Clientes**
- Registro e inicio de sesión con JWT.
- Catálogo con búsqueda, filtro por categoría y ordenamiento.
- Detalle de producto y carrito de compras.
- Checkout, historial de pedidos y cancelación de pedidos.
- Centro de ayuda (FAQ).

**Administradores**
- Alta, edición y baja lógica de productos.

## Arquitectura

Monorepo con dos aplicaciones independientes:

```text
s2620-NovaMarket/
├── backend/    # API REST (Node.js + Express + Prisma + PostgreSQL)
├── frontend/   # SPA (React + Vite + Tailwind CSS)
└── docs/       # Capturas de pantalla usadas en los README
```

| Capa | Tecnologías | Despliegue |
| :--- | :--- | :--- |
| Frontend | React 19, Vite, Tailwind CSS 4, React Router DOM, Axios | Vercel |
| Backend | Node.js 20+, Express 5, Prisma 7, JWT, bcryptjs | Render |
| Base de datos | PostgreSQL | Supabase |

El backend se organiza en capas (ruta, controlador y servicio) y solo los servicios acceden a la base de datos mediante Prisma. El frontend separa la UI de la lógica con custom hooks, usa Context API para sesión y carrito, y una capa de servicios con Axios.

## API

Prefijo base: `/api`. Los roles son `CLIENTE` (por defecto) y `ADMIN`.

| Método | Ruta | Descripción | Acceso |
| :--- | :--- | :--- | :--- |
| GET | `/health` | Health check | Público |
| POST | `/auth/register` | Registro de usuario | Público |
| POST | `/auth/login` | Login y obtención de JWT | Público |
| GET | `/auth/me` | Perfil del usuario autenticado | Autenticado |
| GET | `/categories` | Listar categorías | Público |
| GET | `/products` | Listar catálogo | Público |
| GET | `/products/category/:categoryName` | Productos por categoría | Público |
| GET | `/products/:id` | Detalle de producto | Público |
| POST | `/products` | Crear producto | ADMIN |
| PUT | `/products/:id` | Actualizar producto | ADMIN |
| DELETE | `/products/:id` | Eliminar producto (borrado lógico) | ADMIN |
| POST | `/orders` | Crear pedido | Autenticado |
| GET | `/orders/my` | Pedidos del usuario | Autenticado |
| GET | `/orders` | Todos los pedidos | ADMIN |
| GET | `/orders/:id` | Detalle de pedido | Autenticado |
| PUT | `/orders/:id/cancel` | Cancelar pedido | Autenticado |
| PUT | `/orders/:id/status` | Actualizar estado del pedido | ADMIN |

## Puesta en marcha

Requisitos: Node.js 20.19 o superior y una base de datos PostgreSQL (Supabase).

**1. Backend**

```bash
cd backend
cp .env.example .env      # completar las variables
npm install
npx prisma generate
npx prisma migrate deploy # solo si la base de datos es nueva
npx prisma db seed        # carga el catálogo inicial
npm run dev               # http://localhost:3000
```

Variables de entorno (`backend/.env`): `PORT`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `CORS_ORIGIN`, `DATABASE_URL` (Transaction Pooler, puerto 6543) y `DIRECT_URL` (puerto 5432, migraciones).

**2. Frontend**

```bash
cd frontend
cp .env.example .env      # VITE_API_URL=http://localhost:3000/api
npm install
npm run dev               # http://localhost:5173
```

## Tests

```bash
cd backend && npm test    # Jest + Supertest (servicios mockeados, sin BD)
cd frontend && npm test   # Vitest + Testing Library
```

## Documentación detallada

- [Backend](backend/README.md): stack, reglas de negocio, seed y flujo de migraciones.
- [Frontend](frontend/README.md): estructura, decisiones de arquitectura y comandos.

## Equipo

- **Fátima Paz** — Project Manager ([@falazarin](https://github.com/falazarin))
- **Gustavo Jimenez** — Backend Developer ([@gustavoJimenezz](https://github.com/gustavoJimenezz))
- **Facundo Ledesma** — Frontend Developer ([@FacuLedesmaBertalot](https://github.com/FacuLedesmaBertalot)) 
- **Diana Sofía Rodríguez Cáceres** — Data Analyst ([@SofiaRodCa](https://github.com/SofiaRodCa)) 
- **Carina Luna** — UX / UI ([@xandcari](https://github.com/xandcari))