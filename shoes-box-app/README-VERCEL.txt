SHOES BOX - PAQUETE PARA VERCEL

IMPORTANTE: los archivos de la aplicación están directamente en la raíz del ZIP (package.json, package-lock.json y src).
Al extraerlo, debes ver package.json, package-lock.json, next.config.mjs, la carpeta src y la carpeta public.
NO configures shoes-box como Root Directory: la raíz del proyecto es ./ (la carpeta donde está package.json).

CONFIGURACIÓN EN VERCEL
1. Extrae este ZIP en tu computador.
2. Sube a GitHub el CONTENIDO de la carpeta extraída (no una carpeta adicional que contenga todo).
3. En Vercel abre el proyecto Shoes Box > Settings > General > Root Directory.
4. Selecciona ./ (raíz del repositorio) y guarda.
5. En Settings > Build and Deployment verifica:
   - Framework Preset: Next.js
   - Build Command: npm run build (predeterminado)
   - Install Command: npm install (predeterminado) o npm ci
   - Output Directory: dejar vacío / predeterminado de Next.js
6. En Deployments, abre el menú del último despliegue y elige Redeploy.
7. Abre el dominio shoesboxapp.vercel.app.

ESTRUCTURA
- src/app/page.jsx: página principal (ruta /)
- src/app/layout.jsx: layout raíz
- src/app/globals.css: estilos
- public/: logo, icono y manifest

Si el proyecto ya está conectado a GitHub, reemplaza los archivos del repositorio por el contenido de este ZIP y haz commit/push. Vercel desplegará los cambios.

NOTA: los datos de esta versión se guardan en localStorage del navegador. No se sincronizan entre equipos ni usuarios; para operación multiusuario se requiere conectar una base de datos/backend. Los informes de inventario y clientes se filtran por fecha de creación cuando ese dato está disponible; los registros antiguos sin fecha se incluyen para no perder información.
