# 1. Construir el frontend

npm run build

# 2. Copiar backend a dist

xcopy backend dist\api\ /E /I /Y /H

# 3. Ir a dist/api y ejecutar el servidor

cd dist/api

# Desde dist/api/, crear nuevo entorno virtual

python -m venv .venv

# Activar el entorno virtual

.venv\Scripts\Activate.ps1

# Si da error de permisos, usar:

Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
.venv\Scripts\Activate.ps1

python -m uvicorn src.main:app --host 0.0.0.0 --port 8000

# Go Peru Now - Proyecto Fullstack Profesional

## 🚀 Descripción del Proyecto

**Go Peru Now** es una aplicación web fullstack profesional para reservas de aventuras turísticas en Perú. Combina un frontend moderno construido con **Webpack** y un backend robusto desarrollado con **FastAPI**.

## 🏗️ Arquitectura del Proyecto

```
main/
├── 📂 src/                    # Código fuente del frontend
│   ├── components/            # Componentes HTML
│   ├── css/                   # Estilos CSS/SCSS
│   ├── js/                    # JavaScript
│   └── assets/               # Imágenes y recursos
├── 📂 backend/               # Código fuente del backend
│   ├── app/                  # Aplicación FastAPI
│   │   ├── main.py          # Aplicación principal
│   │   ├── core/            # Configuración
│   │   └── api/             # Rutas API
│   ├── requirements.txt     # Dependencias Python
│   └── run_server.py       # Servidor de desarrollo
├── 📂 dist/                 # Build de producción
│   ├── backend/             # Backend listo para producción
│   ├── js/                  # JavaScript compilado (Webpack)
│   ├── css/                 # CSS compilado (Webpack)
│   ├── assets/              # Assets optimizados (Webpack)
│   └── index.html          # HTML principal (Webpack)
├── package.json            # Configuración Node.js
├── webpack.config.js       # Configuración Webpack
└── build_complete.py       # Script de construcción
```

## 🛠️ Tecnologías Utilizadas

### Frontend

- **Webpack** - Bundler y build system
- **HTML5** - Estructura semántica
- **CSS3/Tailwind** - Estilos modernos
- **JavaScript ES6+** - Funcionalidad interactiva
- **Responsive Design** - Compatible con móviles

### Backend

- **FastAPI** - Framework web moderno
- **Python 3.11+** - Lenguaje de programación
- **Uvicorn** - Servidor ASGI
- **Pydantic** - Validación de datos
- **CORS** - Configuración de seguridad

### DevOps & Producción

- **Docker** - Contenedorización
- **Nginx** - Servidor web y proxy
- **Virtual Environments** - Aislamiento de dependencias

## 📋 Funcionalidades Principales

### 🎯 Frontend

- ✅ Página principal responsive
- ✅ Formulario de reservas interactivo
- ✅ Formulario de contacto en footer
- ✅ Galería de imágenes
- ✅ Diseño mobile-first
- ✅ Optimización de assets con Webpack

### 🔧 Backend API

- ✅ **POST /book** - Procesamiento de reservas
- ✅ **POST /footer-contact** - Manejo de contactos
- ✅ **GET /api/health** - Health check
- ✅ **GET /api/config-test** - Test de configuración
- ✅ **GET /docs** - Documentación automática
- ✅ Servir archivos estáticos del frontend

## 🚀 Instalación y Configuración

### Prerrequisitos

- Python 3.11 o superior
- Node.js 18+ y npm
- Git

### 1. Clonar el Repositorio

```bash
git clone <tu-repositorio>
cd main
```

### 2. Configurar Frontend (Webpack)

```bash
# Instalar dependencias de Node.js
npm install

# Ejecutar build de producción
npm run build
```

### 3. Configurar Backend (FastAPI)

```bash
# Crear entorno virtual
cd backend
python -m venv .venv

# Activar entorno virtual
# Windows:
.venv\Scripts\activate
# Linux/Mac:
source .venv/bin/activate

# Instalar dependencias
pip install -r requirements.txt

# Configurar variables de entorno
copy .env.example .env  # Editar con tus configuraciones
```

## 🎯 Desarrollo

### Modo Desarrollo

```bash
# Terminal 1: Frontend (Webpack dev server)
npm run dev

# Terminal 2: Backend (FastAPI con reload)
cd backend
.venv\Scripts\activate
uvicorn app.main:app --reload
```

### URLs de Desarrollo

- **Frontend**: http://localhost:3000 (Webpack dev server)
- **Backend**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs

## 🏭 Producción

### Build Automático

```bash
# Ejecutar script de construcción completa
python build_complete.py
```

Este script:

1. **Ejecuta Webpack build** para optimizar el frontend
2. **Copia el backend** a la carpeta dist
3. **Crea configuraciones** Docker y Nginx
4. **Genera archivos** de producción listos

### Despliegue Manual

```bash
# Ir a la carpeta de producción
cd dist/backend

# Crear entorno virtual de producción
python -m venv .venv_prod
.venv_prod\Scripts\activate

# Instalar dependencias
pip install -r requirements.txt

# Configurar variables de entorno
copy .env.production .env  # Editar con valores reales

# Ejecutar servidor
python run_server.py
```

### Despliegue con Docker

```bash
cd dist
docker-compose up -d
```

### URLs de Producción

- **Sitio Web**: http://localhost:8000
- **API**: http://localhost:8000/api/
- **Documentación**: http://localhost:8000/docs
- **Health Check**: http://localhost:8000/api/health

## 📁 Estructura de Archivos Clave

### Configuración del Backend

```python
# backend/app/core/config.py
class Settings(BaseSettings):
    environment: str = "development"
    secret_key: str
    debug: bool = True
    database_url: str
    # ... más configuraciones
```

### Aplicación Principal

```python
# backend/app/main.py
app = FastAPI(title="Go Peru Now API")

@app.post("/book")
async def handle_booking(...):
    # Procesamiento de reservas

@app.get("/")
async def serve_homepage():
    # Servir frontend de Webpack
```

### Configuración Webpack

```javascript
// webpack.config.js
module.exports = {
  entry: "./src/js/index.js",
  output: {
    path: path.resolve(__dirname, "dist"),
    filename: "js/[name].[contenthash].js",
  },
  // ... más configuración
};
```

## 🔧 Scripts Disponibles

### Frontend (npm)

```bash
npm run build        # Build de producción
npm run dev          # Servidor de desarrollo
npm run watch        # Modo watch para desarrollo
```

### Backend (Python)

```bash
python run_server.py          # Ejecutar servidor
python build_complete.py      # Build completo del proyecto
python -m pytest tests/       # Ejecutar tests
```

## 🌐 Variables de Entorno

### Desarrollo (.env)

```env
ENVIRONMENT=development
SECRET_KEY=dev-secret-key
DEBUG=True
DATABASE_URL=sqlite:///app.db
CORS_ORIGINS=http://localhost:3000,http://localhost:8000
```

### Producción (.env.production)

```env
ENVIRONMENT=production
SECRET_KEY=CAMBIAR-EN-PRODUCCION
DEBUG=False
DATABASE_URL=postgresql://user:password@localhost/dbname
CORS_ORIGINS=https://tudominio.com
```

## 🧪 Testing

### Tests del Backend

```bash
cd backend
.venv\Scripts\activate
python -m pytest tests/ -v
```

### Verificación de Producción

```bash
python check_production_ready.py
```

## 📊 Métricas del Proyecto

- **Líneas de código**: ~2000+
- **Archivos**: 50+
- **Dependencias Python**: 15+
- **Dependencias Node.js**: 30+
- **Componentes**: 10+
- **Endpoints API**: 6+

## 🎨 Características del Frontend

### Componentes Principales

- **Homepage** - Página principal con hero section
- **Book Now** - Formulario de reservas completo
- **Footer** - Formulario de contacto integrado
- **Gallery** - Galería de imágenes responsive

### Tecnologías Frontend

- **Tailwind CSS** - Framework de utilidades
- **Vanilla JavaScript** - Sin dependencias pesadas
- **Webpack** - Optimización y bundling
- **Responsive Design** - Mobile-first approach

## 🔒 Seguridad

### Medidas Implementadas

- ✅ CORS configurado correctamente
- ✅ Validación de formularios
- ✅ Variables de entorno para secretos
- ✅ Sanitización de inputs
- ✅ Headers de seguridad

### Configuración de Producción

- ✅ Debug deshabilitado
- ✅ Secretos seguros
- ✅ HTTPS ready
- ✅ Rate limiting preparado

## 🚢 Despliegue en Servicios Cloud

### Opciones Recomendadas

#### Opción 1: Vercel + Railway

```bash
# Frontend en Vercel
vercel --prod

# Backend en Railway
railway deploy
```

#### Opción 2: Docker en cualquier VPS

```bash
# Subir carpeta dist/ al servidor
scp -r dist/ user@servidor:/app/

# En el servidor
docker-compose up -d
```

#### Opción 3: Netlify + Heroku

- Frontend: Netlify (archivos estáticos)
- Backend: Heroku (contenedor Docker)

## 📈 Optimizaciones Implementadas

### Frontend

- ✅ **Code splitting** con Webpack
- ✅ **Asset optimization** (imágenes, CSS, JS)
- ✅ **Lazy loading** de imágenes
- ✅ **Minificación** de archivos
- ✅ **Cache busting** con hashes

### Backend

- ✅ **Async/await** para operaciones no bloqueantes
- ✅ **Pydantic** para validación rápida
- ✅ **Static file serving** optimizado
- ✅ **CORS** configurado correctamente
- ✅ **Health checks** implementados

## 🐛 Solución de Problemas Comunes

### Error: Node.js no encontrado

```bash
# Desactivar entorno virtual Python
deactivate

# Verificar Node.js
node --version
npm --version

# Reactivar entorno virtual
.venv\Scripts\activate
```

### Error: Archivos estáticos no se cargan

```bash
# Verificar que el build de Webpack funcionó
ls dist/
# Debe mostrar: js/, css/, assets/, index.html

# Verificar rutas en main.py
print(f"Static path: {static_path}")
```

### Error: CORS en producción

```env
# En .env, agregar tu dominio
CORS_ORIGINS=https://tudominio.com,https://www.tudominio.com
```

## 🤝 Contribución

### Pasos para Contribuir

1. Fork del repositorio
2. Crear rama feature: `git checkout -b feature/nueva-funcionalidad`
3. Commit cambios: `git commit -am 'Agregar nueva funcionalidad'`
4. Push a la rama: `git push origin feature/nueva-funcionalidad`
5. Crear Pull Request

### Estándares de Código

- **Python**: PEP 8, type hints
- **JavaScript**: ES6+, formato con Prettier
- **CSS**: Tailwind utility classes
- **Commits**: Conventional commits

## 📞 Contacto y Soporte

- **Desarrollador**: Tu nombre
- **Email**: tu-email@dominio.com
- **LinkedIn**: tu-perfil-linkedin
- **GitHub**: tu-usuario-github

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 🎉 Agradecimientos

- **FastAPI** - Por el excelente framework
- **Webpack** - Por las herramientas de build
- **Tailwind CSS** - Por el sistema de diseño
- **Cloudinary** - Por el hosting de imágenes
- **Comunidad Open Source** - Por las herramientas increíbles

---

## 📚 Recursos Adicionales

### Documentación

- [FastAPI Docs](https://fastapi.tiangolo.com/)
- [Webpack Docs](https://webpack.js.org/)
- [Tailwind CSS](https://tailwindcss.com/)

### Tutoriales Útiles

- [Deployment con Docker](https://docs.docker.com/)
- [CI/CD con GitHub Actions](https://docs.github.com/actions)
- [Optimización Web](https://web.dev/)

---

**¡Gracias por usar Go Peru Now!** 🇵🇪 ¡Que tengas aventuras increíbles! 🏔️🐎

---

_Última actualización: $(date)_
_Versión: 1.0.0_
_Estado: ✅ Producción Ready_
