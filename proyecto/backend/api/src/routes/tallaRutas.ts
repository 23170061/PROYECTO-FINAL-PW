import express,{type Response,type Request} from "express";
import * as tallaServices from '../services/tallaServices.js';
//Activamos las rutas
const router = express.Router();

// http://localhost:3001/api/personal/ <----
router.get('/',async(_req:Request,res:Response) =>{
    let talla = await tallaServices.obtieneTalla();
    res.send(talla);
})

// http://localhost:3001/api/personal/1 <---- id del personal
router.get('/:id',async (req:Request,res:Response) =>{
    let talla = await tallaServices.encuentraTalla(Number(req.params.id));
    res.send(talla);
});
//Agregar datos a la tabla de tallas
router.post('/',async (req:Request,res:Response) =>{
    try {
        const {nombre,estatus} = req.body;
        const nuevo = await tallaServices.agregarTalla({
            nombre,
            estatus
        });
            res.send(nuevo);
    } catch (error) {
        res.send("Error en los datos");
    }
});

//Actualizar datos de la talla
router.put('/',async (req:Request,res:Response) =>{
    try {
        const {id_talla,nombre,estatus} = req.body;
        const actualizado = await tallaServices.actualizarTalla({
            id_talla,
            nombre,
            estatus
        });
        res.send(actualizado);
    } catch (error) {
        res.send("Error en los datos");
    }
})

//Eliminar o borrar un registro de tallas
router.delete('/', async (req:Request,res:Response) =>{
    try {
        const {id_talla} = req.body; // cast <---- string a number
        const borrar = await tallaServices.borrarTalla(Number(id_talla));
        res.send(borrar);
    } catch (error) {
        res.send("Error, no se puede borrar la talla");
    }
});


export default router;