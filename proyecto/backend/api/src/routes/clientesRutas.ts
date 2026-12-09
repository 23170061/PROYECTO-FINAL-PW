import express,{type Response,type Request} from "express";
import * as clientesServices from '../services/clientesServices.js';
//Activamos las rutas
const router = express.Router();

// http://localhost:3001/api/clientes/ <----
router.get('/',async(_req:Request,res:Response) =>{
    let clientes = await clientesServices.obtieneClientes();
    res.send(clientes);
})

// http://localhost:3001/api/clientes/1 <---- id del cliente
router.get('/:id',async (req:Request,res:Response) =>{
    let cliente = await clientesServices.encuentraCliente(Number(req.params.id));
    res.send(cliente);
});
//Agregar datos a la tabla de ropa
router.post('/',async (req:Request,res:Response) =>{
    try {
        const {nombre,telefono,correo,direccion,estatus} = req.body;
        const nuevo = await clientesServices.agregarCliente({
            nombre,
            telefono,
            correo,
            direccion,
            estatus
        });
            res.send(nuevo);
    } catch (error) {
        res.send("Error en los datos");
    }
});

//Actualizar datos del cliente
router.put('/',async (req:Request,res:Response) =>{
    try {
        const {id_cliente,nombre,telefono,correo,direccion,estatus} = req.body;
        const actualizado = await clientesServices.actualizarCliente({
            id_cliente,
            nombre,
            telefono,
            correo,
            direccion,
            estatus
        });
        res.send(actualizado);
    } catch (error) {
        res.send("Error en los datos");
    }
})

//Eliminar o borrar un registro de categoria
router.delete('/', async (req:Request,res:Response) =>{
    try {
        const {id_cliente} = req.body; // cast <---- string a number
        const borrar = await clientesServices.borrarCliente(Number(id_cliente));
        res.send(borrar);
    } catch (error) {
        res.send("Error, no se puede borrar el cliente");
    }
});


export default router;