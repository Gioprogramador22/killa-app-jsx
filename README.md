# KILLA — Restaurante Peruano

Aplicación de reservas y pedidos para un restaurante peruano, construida con
**React 19 + Vite + JavaScript (JSX) + Tailwind CSS v4**. Todo el estado importante
se guarda en `localStorage`, así que las reservas, la sesión, la carta y los
pedidos sobreviven a un refresco de página.

## Cómo correrlo

```bash
npm install
npm run dev
```

Abre la URL que muestra Vite (por defecto `http://localhost:5173`).

Para generar la build de producción:

```bash
npm run build
npm run preview
```

## Credenciales de prueba

| Rol    | Correo            | Contraseña |
|--------|--------------------|------------|
| Cliente | `user@killa.com`  | `user123`  |
| Admin   | `admin@killa.com` | `admin123` |

## Estructura del proyecto

```
src/
  data/              Datos semilla (menú, reservas, pedidos, usuarios de ejemplo)
  lib/               Lógica de negocio pura (auth.js, reservas.js)
  hooks/
    useLocalStorage.js   Hook genérico: como useState pero persistido
  components/
    layout/          Nav y Footer (se usan en la home)
    home/            Secciones de la landing: Hero, Carta, Especiales, etc.
    dashboard/       Piezas compartidas por los paneles: Sidebar, Calendario, Badge, StatCard
  pages/
    HomePage.jsx         Landing pública
    LoginPage.jsx         Inicio de sesión
    UserDashboard.jsx     Panel del cliente (reservar, pedir, ver historial)
    AdminDashboard.jsx    Panel del administrador (gestionar todo)
  App.jsx             Enrutamiento simple por estado + conexión con localStorage
  main.jsx            Punto de entrada de React
```

## Persistencia (localStorage)

- `killa_session` — usuario con sesión iniciada (para no perderla al refrescar)
- `killa_reservas` — todas las reservas del restaurante
- `killa_menu` — la carta y qué platos están activos/inactivos
- `killa_pedidos` — los pedidos del panel de cocina (kanban)

Si quieres reiniciar la app a su estado original, borra esas claves desde las
herramientas de desarrollador del navegador (Application → Local Storage).
