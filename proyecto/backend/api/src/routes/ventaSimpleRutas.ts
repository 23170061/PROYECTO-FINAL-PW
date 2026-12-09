import express,{type Response,type Request} from "express";
import * as ventaSimpleServices from '../services/ventaSimpleServices.js';
//Activamos las rutas
const router = express.Router();

// http://localhost:3001/api/ventaSimple/ <----
router.get('/',async(_req:Request,res:Response) =>{
    let ventaSimple = await ventaSimpleServices.obtieneVentaSimple();
    res.send(ventaSimple);
})

// http://localhost:3001/api/ventaSimple/1 <---- id de la venta simple
router.get('/:id',async (req:Request,res:Response) =>{
    let ventaSimple = await ventaSimpleServices.encuentraVentaSimple(Number(req.params.id));
    res.send(ventaSimple);
});
//Agregar datos a la tabla de ventas simples
router.post('/',async (req:Request,res:Response) =>{
    try {
        const {id_producto, cantidad, total, id_cliente} = req.body;
        const nuevo = await ventaSimpleServices.agregarVentaSimple({
            id_producto,
            cantidad,
            total,
            id_cliente
        });
            res.send(nuevo);
    } catch (error) {
        res.send("Error en los datos");
    }
});


export default router;