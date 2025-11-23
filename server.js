const express = require('express');
const app = express();
const cors = require('cors');
//RUTAS
const clientesRouter = require('./router/cliente.routes');
const conductoresRouter = require('./router/conductor.routes');
const vehiculosRouter = require('./router/vehiculo.routes');
const alertasVehiculoRouter = require('./router/alertasVehiculo.routes');
const serviciosRouter = require('./router/servicio.routes');
const cancelacionRouter = require('./router/cancelacion.routes');
const pagosRouter = require('./router/pago.routes');
const emergenciasRouter = require('./router/emergencia.routes');
const usuariosSistemaRouter = require('./router/usuariosSistema.routes');
const rolRouter = require('./router/rol.routes');
const configuracionSeguridadRouter = require('./router/configuracionSeguridad.routes');
const palabrasClaveRouter = require('./router/palabrasClave.routes');
const deteccionIARouter = require('./router/deteccionIA.routes');
const ubicacionEmergenciaRouter = require('./router/ubicacionEmergencia.routes');
const contactosEmergenciaRouter = require('./router/contactosEmergencia.routes');
const notificacionesAutoridadesRouter = require('./router/notificacionesAutoridades.routes');
const soporteEmergenciaRouter = require('./router/soporteEmergencia.routes');
const bitacoraSoporteRouter = require('./router/bitacoraSoporte.routes');
const historialLlamadasRouter = require('./router/historialLlamadas.routes');
const chatRouter = require('./router/chat.routes');
const calificacionRouter = require('./router/calificacion.routes');
const clientesHasCalificacionRouter = require('./router/clientesHasCalificacion.routes');
const conductoresHasCalificacionRouter = require('./router/conductoresHasCalificacion.routes');

// CORS
app.use(cors(
    {
        origin: 'http://localhost:5173',
        metyhods: ['GET', 'POST', 'PUT', 'DELETE'],
        allowedHeaders: ['Content-Type'],
       
    }   
));
app.use(express.json());

app.use('api/clientes', clientesRouter);
app.use('api/conductores', conductoresRouter);
app.use('api/vehiculos', vehiculosRouter);
app.use('api/alertasVehiculo', alertasVehiculoRouter);
app.use('api/servicios', serviciosRouter);
app.use('api/cancelacion', cancelacionRouter);
app.use('api/pagos', pagosRouter);
app.use('api/emergencias', emergenciasRouter);
app.use('api/usuariosSistema', usuariosSistemaRouter);
app.use('api/rol', rolRouter);
app.use('api/configuracionSeguridad', configuracionSeguridadRouter);
app.use('api/palabrasClave', palabrasClaveRouter);
app.use('api/deteccionIA', deteccionIARouter);
app.use('api/ubicacionEmergencia', ubicacionEmergenciaRouter);
app.use('api/contactosEmergencia', contactosEmergenciaRouter);
app.use('api/notificacionesAutoridades', notificacionesAutoridadesRouter);
app.use('api/soporteEmergencia', soporteEmergenciaRouter);
app.use('api/bitacoraSoporte', bitacoraSoporteRouter);
app.use('api/historialLlamadas', historialLlamadasRouter);
app.use('api/chat', chatRouter);
app.use('api/calificacion', calificacionRouter);
app.use('api/clientesHasCalificacion', clientesHasCalificacionRouter);
app.use('api/conductoresHasCalificacion', conductoresHasCalificacionRouter);

const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`Servidor corriendo en el puerto ${port}`);
});