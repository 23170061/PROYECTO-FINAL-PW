import express,{type Response,type Request} from "express";
import * as ventaServices from '../services/ventaServices.js';
//Activamos las rutas
const router = express.Router();

// http://localhost:3001/api/venta/ <----
router.get('/',async(_req:Request,res:Response) =>{
    let venta = await ventaServices.obtieneVenta();
    res.send(venta);
})

// http://localhost:3001/api/venta/1 <---- id de la venta
router.get('/:id',async (req:Request,res:Response) =>{
    let venta = await ventaServices.encuentraVenta(Number(req.params.id));
    res.send(venta);
});

//Guardar la venta con lo que hay en ventaSimple
router.post('/', async (_req:Request, res:Response) => {
    try {
        const nuevo = await ventaServices.guardarVenta();
        res.send(nuevo);
    } catch (error) {
        res.send("Error al guardar la venta");
    }
});


export default router;