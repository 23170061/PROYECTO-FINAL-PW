import express,{type Response,type Request} from "express";
import * as coloresServices from '../services/coloresServices.js';
//Activamos las rutas
const router = express.Router();

// http://localhost:3001/api/colores/ <----
router.get('/',async(_req:Request,res:Response) =>{
    let colores = await coloresServices.obtieneColores();
    res.send(colores);
})

// http://localhost:3001/api/colores/1 <---- id del color
router.get('/:id',async (req:Request,res:Response) =>{
    let colores = await coloresServices.encuentraColor(Number(req.params.id));
    res.send(colores);
});
//Agregar datos a la tabla colores
router.post('/',async (req:Request,res:Response) =>{
    try {
        const {nombre,estatus} = req.body;
        const nuevo = await coloresServices.agregarColor({
            nombre,
            estatus
        });
            res.send(nuevo);
    } catch (error) {
        res.send("Error en los datos");
    }
});

//Actualizar datos del color
router.put('/',async (req:Request,res:Response) =>{
    try {
        const {id_color,nombre,estatus} = req.body;
        const actualizado = await coloresServices.actualizarColor({
            id_color,nombre,estatus
        });
        res.send(actualizado);
    } catch (error) {
        res.send("Error en los datos");
    }
})

//Eliminar o borrar un registro de colores
router.delete('/', async (req:Request,res:Response) =>{
    try {
        const {id_color} = req.body; // cast <---- string a number
        const borrar = await coloresServices.borrarColor(Number(id_color));
        res.send(borrar);
    } catch (error) {
        res.send("Error, no se puede borrar el color");
    }
});


export default router;