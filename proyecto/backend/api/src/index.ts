import express from 'express';
import cors from 'cors'
//Crear la aplicación a través del paquete express y llamamos al constructor
const app = express();
//Todo lo que regrese al usuario debe ser JSON
app.use(express.json());
//Damos permiso a cualquier aplicación a 
//usar nuestra API
app.use(cors());
//Importamos las rutas para la talla
import tallaRutas from './routes/tallaRutas.js'
import coloresRutas from './routes/coloresRutas.js'
import productosRutas from './routes/productosRutas.js'
import categoriasRutas from './routes/categoriasRutas.js'
import clientesRutas from './routes/clientesRutas.js'
import ventaSimpleRutas from './routes/ventaSimpleRutas.js'
import ventaRutas from './routes/ventaRutas.js'
//Activar una ruta base para talla
app.use('/api/talla',tallaRutas);
app.use('/api/colores',coloresRutas);
app.use('/api/productos',productosRutas);
app.use('/api/categorias',categoriasRutas);
app.use('/api/clientes',clientesRutas);
app.use('/api/ventaSimple',ventaSimpleRutas);
app.use('/api/venta',ventaRutas);
//Puerto para escuchar las peticiones del cliente (FrontEnd);
const PUERTO = 3001;
//Agregar la ruta Raíz (/)
app.get('/',(_req,res) =>{
    let fecha = new Date().toLocaleDateString();
    res.send('La fecha de hoy es: '+fecha);
})

//Encender el servidor y lo ponemos en escucha
app.listen(PUERTO,() =>{
    console.log("Servidor en ejecución y escuchando en el puerto "+PUERTO);
})
