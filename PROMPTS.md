## Prompts usados para agilizar el desarrollo del BFF

### Generación de proyecto
Crea una nueva carpeta en el root llamada be-dashboard, en este proyecto crearemos una API Rest usando Express. Ordena el proyecto usando una arquitectura hexagonal sencilla, donde tendremos como pricipales entidades Crypto y Wheather, para cada una de estas crea:
- Repositorio (interface y implementacion)
- Servicio (interface y implementacion)
- Controlador (interface y implementacion)

Consideraciones:
- Usa TypeScript
- Validaciones usando yup
- Crea variables de entornos para manejar las URLs y claves de las APIs externas (dotenv)
- Implementa manejo de errores con try catch devolviendo null cuando haya un error al obtener Crypto o Wheather

### Pruebas unitarias
- Configuremos supertest como cliente HTTP para probar los endpoints. Luego de esto crea una prueba unitaria para probar el caso exitoso del endpoint /dashboard, considera que esta usando DashboardService.getDashboard el cual internamente usa 2 llamadas asyncronas a WeatherRepository y CryptoRepository
- Realizar pruebas unitarias de las implementaciones de repositorios y servicios, con el fin de validar que devuelva la respuesta correctamente usando el mapper y en el caso de error, mocket fetch para generar un error y que devuelva null