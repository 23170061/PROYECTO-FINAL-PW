import express,{type Response,type Request} from "express";
import * as personalServices from '../services/personalServices.js';
//Activamos las rutas
const router = express.Router();

// http://localhost:3001/api/personal/ <----
router.get('/',async(_req:Request,res:Response) =>{
    let personal = await personalServices.obtienePersonal();
    res.send(personal);
})

// http://localhost:3001/api/personal/1 <---- id del personal
router.get('/:id',async (req:Request,res:Response) =>{
    let personal = await personalServices.encuentraPersonal(Number(req.params.id));
    res.send(personal);
});
//Agregar datos a la tabla personal
router.post('/',async (req:Request,res:Response) =>{
    try {
        const {nombre,direccion,telefono,estatus} = req.body;
        const nuevo = await personalServices.agregarPersonal({
            nombre,
            direccion,
            telefono,
            estatus});
            res.send(nuevo);
    } catch (error) {
        res.send("Error en los datos");
    }
});

//Actualizar datos del personal
router.put('/',async (req:Request,res:Response) =>{
    try {
        const {id,nombre,direccion,telefono,estatus} = req.body;
        const actualizado = await personalServices.actualizarPersonal({
            id,nombre,direccion,telefono,estatus
        });
        res.send(actualizado);
    } catch (error) {
        res.send("Error en los datos");
    }
})

//Eliminar o borrar un registro de personal
router.delete('/', async (req:Request,res:Response) =>{
    try {
        const {id} = req.body; // cast <---- string a number
        const borrar = await personalServices.borrarPersonal(Number(id));
        res.send(borrar);
    } catch (error) {
        res.send("Error, no se puede borrar al personal");
    }
});


export default router;