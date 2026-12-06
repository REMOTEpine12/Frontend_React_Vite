*Instrucciones para correr el repositorio

**Paso 1
Verificar que se tenga los sigueintes recursos esten instalados:
- Node.js
- npx
- npm 
- pnpm
- git

** Paso 2
Clonar el repositorio:

```bash
git clone https://github.com/REMOTEpine12/Frontend_React_Vite.git
```

** Paso 3
Instalar los paquetes para el proyecto:
 ```bash
 pnpm install
 ```

 Nota: si sale

 Error: ERR_PNPM_IGNORED_BUILDS

  x installing dependencies
  `-> Ignored build scripts: esbuild@0.28.2

  Debes correr el siguiente comando:

```bash
pnpm approve-builds
```

Y despues volver al  [Paso 3](#Paso 3).

**Paso 4
Y finalmente corre el front con este comando:
```bash
pnpm dev

```

## Conexión local de autenticación

Inicia primero el backend `Backend_Personal` con `pnpm dev` (API en
`http://localhost:3000`) y después el frontend con `pnpm dev` (Vite en
`http://localhost:5173`). Vite reenvía las solicitudes `/api` a la API local;
el formulario usa `POST /auth/register` y `POST /auth/login`.

El backend necesita PostgreSQL y su propia configuración local para iniciar.
El frontend guarda la sesión recibida únicamente en `sessionStorage` de la
pestaña actual. El catálogo consulta los libros con `GET /books`; los favoritos
se consultan y guardan mediante `/favorite-books`, asociados a la cuenta activa.
Las portadas se mantienen temporalmente hardcodeadas por ISBN en
`src/catalogos/data/books.ts`.

