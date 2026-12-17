# UrbanFits

UrbanFits es un **marketplace para marcas de ropa emergentes**: las marcas publican
su catálogo y los usuarios pueden explorar productos, filtrarlos y gestionar un
carrito de compra. El proyecto se desarrolló como Trabajo de Fin de Grado (TFG).

> ⚠️ Es un proyecto académico / demostración. Los datos de ejemplo (marca, productos
> e imágenes) son ficticios y no representan a ninguna marca real.

## Capturas

| Feed de productos | Detalle de producto |
|:---:|:---:|
| ![Feed](docs/screenshots/feed.jpg) | ![Detalle de producto](docs/screenshots/producto.jpg) |

| Página de marca | Crear producto (admin) |
|:---:|:---:|
| ![Marca](docs/screenshots/marca.jpg) | ![Crear producto](docs/screenshots/crear-producto.jpg) |

| Crear marca (admin) |
|:---:|
| ![Crear marca](docs/screenshots/crear-marca.jpg) |

## Tecnologías

**Backend**
- Java 17 y Spring Boot 3.4.2
- Spring Security con autenticación por **JWT** (HS512)
- Spring Data JPA / Hibernate
- Base de datos **H2** (en archivo local, sin instalación aparte)
- Maven (con el wrapper `mvnw` incluido)

**Frontend**
- React 19 con Vite
- Redux Toolkit para el estado
- React Router, React Bootstrap y React Intl

## Estructura del repositorio

```
TFG/
├── backend/    API REST (Spring Boot)
└── frontend/   Interfaz de usuario (React + Vite)
```

## Puesta en marcha

Necesitas **Java 17** y **Node.js 18 o superior**. No hace falta instalar Maven
(se usa el wrapper `./mvnw`) ni un servidor de base de datos (H2 es embebida).

### 1. Backend

El backend lee la clave de firma de los tokens JWT de un archivo `backend/.env`,
que **no está en el repositorio**. Créalo a partir de la plantilla:

```bash
cd backend
cp .env.example .env
```

Edita `backend/.env` y pon en `JWT_SECRET` una cadena aleatoria de al menos
64 caracteres. Puedes generar una con:

```bash
openssl rand -base64 64
```

Arranca la API:

```bash
./mvnw spring-boot:run
```

- La API queda disponible en **http://localhost:8080/urbanfit**
- Consola H2 (opcional): **http://localhost:8080/urbanfit/h2-console**
  (JDBC URL `jdbc:h2:~/urbanfit/db`, usuario `sa`, sin contraseña)

Al arrancar se cargan unos datos de ejemplo: un usuario administrador, la marca
ficticia *Asfalto Studio* y cuatro productos con sus imágenes.

### 2. Frontend

En otra terminal:

```bash
cd frontend
npm install
npm run dev
```

La aplicación se abre en **http://localhost:5173** y se comunica con la API
en `http://localhost:8080` (configurable en `frontend/.env.development`).

## Usuario de ejemplo

Los datos iniciales incluyen un usuario administrador de demostración:

- **Usuario:** `admin`
- **Contraseña:** `admin1234`

Son credenciales de ejemplo de un usuario ficticio, solo para probar la aplicación
en local. Para cambiarlas, sustituye el hash del usuario en
`backend/src/main/resources/data.sql`.

## Comandos útiles

```bash
# Backend: ejecutar los tests
cd backend && ./mvnw test

# Frontend: comprobar estilo con ESLint
cd frontend && npm run lint

# Frontend: compilar para producción
cd frontend && npm run build
```

## Limitaciones conocidas

Al tratarse de un proyecto académico, hay aspectos que quedaron fuera del alcance
y que se abordarían en una versión de producción:

- **Autorización:** varios endpoints identifican al usuario o al administrador a
  partir de un identificador enviado por el cliente (parámetro o cabecera) en
  lugar de derivarlo del token JWT, y la configuración de seguridad es permisiva
  (`permitAll` y CORS abierto). En un entorno real, la identidad y los permisos
  deberían obtenerse siempre del token verificado.
- **Catálogo (feed):** el listado de productos recupera un primer bloque de
  resultados y aplica el filtrado en el navegador. Lo adecuado sería filtrar y
  paginar en el servidor, y resolver la carga de imágenes para evitar consultas
  N+1.

## Notas

- `backend/.env` contiene secretos y está ignorado por Git. Usa `.env.example`
  como referencia de las variables necesarias.
- La base de datos H2 se crea en tu carpeta de usuario (`~/urbanfit/db`), fuera
  del repositorio.
