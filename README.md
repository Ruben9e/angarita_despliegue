# Frontend + Backend sencillo sin base de datos (listo para Vercel)

Este proyecto incluye:
- **Frontend estático** en [`public/index.html`](public/index.html)
- **Backend Serverless** en [`api/hola.js`](api/hola.js) (`GET /api/hola` y `POST /api/hola`, sin base de datos)
- **Servidor local** en [`dev-server.js`](dev-server.js) para probar todo en tu PC antes de desplegar

## 1. Probar en local

```bash
npm run dev
```

Abre en tu navegador: `http://localhost:3000`

## 2. Desplegar en Vercel (opción recomendada: con GitHub)

1. Crea un repositorio en GitHub y sube esta carpeta (`git init`, `git add .`, `git commit -m "Inicio"`, `git push`).
2. Entra a https://vercel.com e inicia sesión con GitHub.
3. Haz clic en **Add New... -> Project**.
4. Importa tu repositorio.
5. En configuración deja todo por defecto (Framework Preset: **Other**) y haz clic en **Deploy**.
6. Al terminar, Vercel te dará una URL pública como `https://tu-proyecto.vercel.app`.

## 3. Desplegar en Vercel desde la terminal (sin GitHub)

```bash
npm i -g vercel
vercel login
vercel --prod
```

## Nota sobre tu `HolaController` en Java Spring Boot

Vercel no ejecuta Java/Spring Boot directamente. Por eso aquí el backend está en Node.js (`api/hola.js`), respondiendo exactamente la misma estructura JSON.
Si quieres usar tu backend Java en **Azure** junto con este frontend en **Vercel**:
1. Agrega `@CrossOrigin(origins = "*")` en tu `HolaController.java`.
2. Despliega el backend Java en Azure App Service.
3. En la web desplegada en Vercel, abre el apartado opcional y pega la URL de Azure (o cámbiala en `public/app.js`).
