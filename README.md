# 🎬 MovieFlix - Catálogo de Películas

Una aplicación web de catálogo de películas construida con **React + Vite** que usa la API de [The Movie Database (TMDB)](https://www.themoviedb.org/) para mostrar información sobre películas populares y mejor calificadas.

## 🚀 Características

- 📋 **Lista de películas populares:** Muestra las películas más populares del momento
- 🏆 **Películas mejor calificadas:** Lista de las películas con mejor puntuación
- 🔍 **Detalle de película:** Información completa de cada película (póster, sinopsis, calificación, géneros, etc.)
- 📱 **Diseño responsive:** Adaptable a dispositivos móviles y de escritorio
- 🧭 **Navegación simple:** Uso de React Router para navegar entre secciones

## 🛠️ Tecnologías utilizadas

- **React 19** - Librería para construir interfaces de usuario
- **Vite** - Herramienta de construcción y desarrollo
- **React Router** - Manejo de rutas
- **TMDB API** - Fuente de datos de películas

## 📦 Instalación y configuración

### 1. Clonar el repositorio (o descargar los archivos)

### 2. Instalar dependencias

```bash
cd movie
npm install
```

### 3. Configurar variables de entorno

1. Copia el archivo `.env.example` y renómbralo a `.env`:
   ```bash
   cp .env.example .env
   ```
   
2. Obtén tu API Key de TMDB:
   - Crea una cuenta en [The Movie Database](https://www.themoviedb.org/signup)
   - Ve a [Configuración > API](https://www.themoviedb.org/settings/api)
   - Copia tu "API Key (v3 auth)"

3. Abre el archivo `.env` y reemplaza `tu_api_key_aqui` por tu API Key real:
   ```env
   VITE_API_KEY=tu_api_key_real_aqui
   ```

### 4. Ejecutar la aplicación

```bash
npm run dev
```

La aplicación se abrirá automáticamente en `http://localhost:5173/` (o en el puerto que Vite indique si el 5173 está ocupado).

## 📁 Estructura del proyecto

```
movie/
├── public/
├── src/
│   ├── components/
│   │   ├── style/
│   │   │   └── Header.module.css
│   │   ├── Inicio.jsx          # Página de inicio
│   │   ├── MovieListContainer.jsx  # Lista de películas populares
│   │   ├── Destacadas.jsx      # Lista de películas mejor calificadas
│   │   ├── DetalleMovie.jsx    # Detalle de película
│   │   ├── Header.jsx          # Encabezado con navegación
│   │   ├── Footer.jsx          # Pie de página
│   │   └── Layout.jsx          # Layout principal
│   ├── App.jsx                 # Configuración de rutas
│   └── main.jsx                # Punto de entrada
├── .env                        # Variables de entorno (NO SUBIR A GIT!)
├── .env.example                # Ejemplo de variables de entorno
├── .gitignore
├── package.json
└── vite.config.js
```

## 📝 Scripts disponibles

- `npm run dev`: Inicia el servidor de desarrollo
- `npm run build`: Crea la versión de producción
- `npm run preview`: Previsualiza la versión de producción

## 🎨 Funcionalidades extra

- Efecto de zoom al pasar el cursor sobre las tarjetas de películas
- Manejo de estado de carga y errores
- Paginación (puedes expandirla fácilmente usando la API de TMDB)

## 📝 Notas importantes

- **Nunca compartas tu API Key:** El archivo `.env` está en `.gitignore` para evitar que se suba a repositorios públicos.
- **TMDB API:** Asegúrate de cumplir con los términos de uso de TMDB.

## 👨‍💻 Autor

Proyecto de ejemplo para aprender React + Vite + API REST.

## 📄 Licencia

MIT
