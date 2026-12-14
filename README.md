# Buscador de películas

Aplicación web hecha con Vue 3, TypeScript y Vuetify para buscar películas con la API de OMDb y consultar sus detalles.

## Requisitos

- Node.js y npm

## Uso

```bash
npm install
npm run dev
```

Abre la dirección que indique Vite (por defecto, `http://localhost:3000`).

## Comandos

- `npm run build`: comprueba los tipos y genera la versión de producción.
- `npm run lint`: revisa el formato y posibles errores.

## Estructura principal

- `src/components/BuscadorPeliculas.vue`: interfaz y resultados.
- `src/services/communicationManager.js`: consultas a OMDb.
- `src/styles/main.scss`: estilos de la aplicación.

## Capturas

### Pantalla inicial

![Pantalla inicial del buscador](capturas/pantalla-inicial.png)

### Resultados de búsqueda

![Resultados de búsqueda de películas](capturas/resultados.png)
