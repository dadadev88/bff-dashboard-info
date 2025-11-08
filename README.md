## Requisitos
- Node (v18+)
- NPM

## Instalación ambiente local
- Una vez clonado el repositorio,  ejecutar el siguiente comando:
```bash
npm install
```
- Clonar archivo de variables de entorno:
```bash
cp .env.example .env
```
- Configurar variables de entorno en el archivo .env.
  - Se debe obtener agregar la api key en la variable de entorno WEATHER_API_KEY
```bash
WEATHER_API_KEY=<YOUR_WEATHER_API_KEY>
```
- Iniciar el servidor:
```bash
npm run dev
```

## Endpoints
- GET /dashboard?city={city}&crypto={cryptoName}


