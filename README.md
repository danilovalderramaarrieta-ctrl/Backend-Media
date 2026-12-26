# Backend del catálogo audiovisual (Media)

API REST en **Node.js + Express + MongoDB** para administrar un catálogo audiovisual: géneros, directores, productoras, tipos y títulos (media), con validación de datos y relaciones entre colecciones.

Es el backend que consume [MEDIA-FRONTEND](https://github.com/danilovalderramaarrieta-ctrl/MEDIA-FRONTEND). La versión con inicio de sesión y roles está en [Api-JWT](https://github.com/danilovalderramaarrieta-ctrl/Api-JWT).

## Tecnologías

- Node.js, Express
- MongoDB con Mongoose (referencias entre modelos)
- express-validator
- CORS y dotenv

## Puesta en marcha

```bash
git clone https://github.com/danilovalderramaarrieta-ctrl/Backend-Media.git
cd Backend-Media
npm install
cp .env.example .env   # complete MONGO_URI
node index.js
```

## Endpoints

| Recurso | Rutas |
|---|---|
| Géneros | `GET/POST /genero`, `PUT/DELETE /genero/:id` |
| Directores | `GET/POST /director`, `PUT/DELETE /director/:id` |
| Productoras | `GET/POST /productora`, `PUT/DELETE /productora/:id` |
| Tipos | `GET/POST /tipo`, `PUT/DELETE /tipo/:id` |
| Media | `GET/POST /media`, `GET/PUT/DELETE /media/:id` |

## Autor

Danilo Antonio Valderrama Arrieta — Tecnólogo en Desarrollo de Software (IU Digital de Antioquia).
