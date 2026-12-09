import express,{type Response,type Request} from "express";
import * as productosServices from '../services/productosServices.js';
//Activamos las rutas
const router = express.Router();

// http://localhost:3001/api/productos <----
router.get('/',async(_req:Request,res:Response) =>{
    let productos = await productosServices.obtieneProductos();
    res.send(productos);
})

// http://localhost:3001/api/productos/1 <---- id del producto
router.get('/:id',async (req:Request,res:Response) =>{
    let productos = await productosServices.encuentraProducto(Number(req.params.id));
    res.send(productos);
});
//Agregar datos a la tabla de productos
router.post('/',async (req:Request,res:Response) =>{
    try {
        const {codigo, nombre, descripcion, id_categoria, id_talla, id_color, precio_compra, precio_venta, existencia, estatus} = req.body;
        const nuevo = await productosServices.agregarProducto({
            codigo,
            nombre,
            descripcion,
            id_categoria,
            id_talla,
            id_color,
            precio_compra,
            precio_venta,
            existencia,
            estatus
        });
            res.send(nuevo);
    } catch (error) {
        res.send("Error en los datos");
    }
});

//Actualizar datos del producto
router.put('/',async (req:Request,res:Response) =>{
    try {
        const {id_producto,codigo,nombre,descripcion,id_categoria,id_talla,id_color,precio_compra,precio_venta,existencia,estatus} = req.body;
        const actualizado = await productosServices.actualizarProducto({
            id_producto,codigo,nombre,descripcion,id_categoria,id_talla,id_color,precio_compra,precio_venta,existencia,estatus
        });
        res.send(actualizado);
    } catch (error) {
        res.send("Error en los datos");
    }
})

//Eliminar o borrar un registro de productos
router.delete('/', async (req:Request,res:Response) =>{
    try {
        const {id_producto} = req.body; // cast <---- string a number
        const borrar = await productosServices.borrarProducto(Number(id_producto));
        res.send(borrar);
    } catch (error) {
        res.send("Error, no se puede borrar el producto");
    }
});


export default router;