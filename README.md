# Bendito Arte — E-commerce

Tienda de productos sublimados personalizados (remeras, tazas, botellas y más).
Tercera entrega: frontend en **React + React Router** conectado a un **backend propio en Express**
(`backend-ecommerce`), con **autenticación JWT**, carrito de compras global, imágenes en
**Cloudinary** y pagos con **MercadoPago Checkout Pro**.

**Sitio publicado:** https://agustinalba98.github.io/HTML-A-React-MockAPI/
**Backend:** https://backend-ecommerce-9xa2.onrender.com

## Tecnologías utilizadas

- React 19 + Vite
- React Router DOM (navegación entre vistas)
- Axios (peticiones HTTP a la API, `baseURL` configurable con `VITE_BACKEND_URL`)
- React Hook Form (validación de formularios)
- SweetAlert2 (alertas de éxito/error)
- FontAwesome (`@fortawesome/react-fontawesome`, iconos sólidos, regulares y de marcas)
- JWT (token de sesión en `localStorage`)
- CSS propio (sin Bootstrap)

## Estructura

```text
src/
├── assets/images
├── components/
│   ├── product-card/ProductCard.jsx
│   ├── product-container/ProductContainer.jsx
│   ├── product-row/ProductRow.jsx
│   ├── ProtectedRoute.jsx      ← guard de rutas por rol (admin)
│   └── ui/ (Button.jsx, Loader.jsx)
├── context/
│   ├── AuthContext.jsx         ← sesión (login/logout, usuario en localStorage)
│   └── OrderContext.jsx        ← carrito: order, count, total, addItemToCart,
│                                 clearCart, createOrder y checkout (pagar)
├── layout/
│   ├── header/Header.jsx       ← navbar dinámico + badge del carrito
│   └── footer/Footer.jsx
├── pages/
│   ├── home/Home.jsx
│   ├── products/Products.jsx
│   ├── product-detail/ProductDetail.jsx
│   ├── register/Register.jsx
│   ├── login/Login.jsx
│   ├── about/About.jsx
│   ├── contact/Contact.jsx
│   ├── cart/Cart.jsx
│   ├── payment/PaymentResult.jsx  ← /payment/success | failure | pending
│   ├── admin/products/AdminProducts.jsx
│   ├── admin/users/AdminUsers.jsx
│   └── not-found/NotFound.jsx
├── services/
│   ├── api.js                 ← axios con baseURL (VITE_BACKEND_URL) + token
│   ├── products.service.js    ← CRUD de productos contra el backend
│   └── users.service.js       ← login/registro contra el backend
├── App.jsx (rutas + ProtectedRoute)
└── main.jsx (OrderProvider + AuthProvider + BrowserRouter)
```

## Rutas

| Ruta | Página |
|------|--------|
| `/` | Home (banner, hero, destacados, beneficios) |
| `/products` | Catálogo con filtros por categoría y precio |
| `/products/:id` | Detalle de producto (dinámico con `useParams`) |
| `/register` | Registro (hashea en el backend con bcrypt) |
| `/login` | Login real contra `POST /api/users/login` (JWT) |
| `/about` | Acerca de |
| `/contact` | Contacto con mapa y tarjetas |
| `/cart` | Canasta (OrderContext: ver, cantidades, vaciar, finalizar compra) |
| `/payment/success` | Retorno de MercadoPago — pago aprobado |
| `/payment/failure` | Retorno de MercadoPago — pago rechazado |
| `/payment/pending` | Retorno de MercadoPago — pago pendiente |
| `/admin/products` | CRUD de productos (solo `admin`, protegida) |
| `/admin/users` | CRUD de usuarios (solo `admin`, protegida) |

## Pasos para clonar e instalar

```bash
git clone https://github.com/agustinalba98/HTML-A-React-MockAPI.git
cd HTML-A-React-MockAPI
npm install
npm run dev
```

La app corre en `http://localhost:5173` por defecto.

### Variables de entorno

- `.env` (local, no se sube al repo): `VITE_BACKEND_URL=http://localhost:3000/api`
- `.env.production` (se sube): `VITE_BACKEND_URL=https://backend-ecommerce-9xa2.onrender.com/api`

## Flujo de compra

1. El usuario agrega productos al carrito (`OrderContext` → `localStorage`).
2. **"Finalizar compra"** → `checkout()`:
   - registra la orden en el backend (`POST /api/orders`, queda en `paymentStatus: pending`),
   - crea la preferencia de MercadoPago (`POST /api/payments/create-preference`),
   - redirige a la `init_point` de MP.
3. MercadoPago procesa el pago y redirige a `/payment/success|failure|pending`.
4. En paralelo, MP notifica al webhook del backend, que actualiza el estado de la orden.

## Deploy

- **Frontend**: GitHub Pages vía GitHub Actions (`.github/workflows/deploy.yml`).
  El workflow copia `index.html` a `404.html` para que las rutas internas del SPA
  (como `/payment/success`) funcionen en Pages.
- **Backend**: ver README del repositorio [`backend-ecommerce`](https://github.com/agustinalba98/backend-ecommerce).
