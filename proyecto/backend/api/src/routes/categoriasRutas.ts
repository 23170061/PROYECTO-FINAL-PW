import express,{type Response,type Request} from "express";
import * as categoriasServices from '../services/categoriasServices.js';
//Activamos las rutas
const router = express.Router();

// http://localhost:3001/api/categorias/ <----
router.get('/',async(_req:Request,res:Response) =>{
    let categorias = await categoriasServices.obtieneCategorias();
    res.send(categorias);
})

// http://localhost:3001/api/categorias/1 <---- id de la categoria
router.get('/:id',async (req:Request,res:Response) =>{
    let categoria = await categoriasServices.encuentraCategoria(Number(req.params.id));
    res.send(categoria);
});
//Agregar datos a la tabla de ropa
router.post('/',async (req:Request,res:Response) =>{
    try {
        const {nombre,descripcion,estatus} = req.body;
        const nuevo = await categoriasServices.agregarCategoria({
            nombre,
            descripcion,
            estatus
        });
            res.send(nuevo);
    } catch (error) {
        res.send("Error en los datos");
    }
});

//Actualizar datos de la categoria
router.put('/',async (req:Request,res:Response) =>{
    try {
        const {id_categoria,nombre,descripcion, estatus} = req.body;
        const actualizado = await categoriasServices.actualizarCategoria({
            id_categoria,
            nombre,
            descripcion,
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
        const {id_categoria} = req.body; // cast <---- string a number
        const borrar = await categoriasServices.borrarCategoria(Number(id_categoria));
        res.send(borrar);
    } catch (error) {
        res.send("Error, no se puede borrar la categoria");
    }
});


export default router;