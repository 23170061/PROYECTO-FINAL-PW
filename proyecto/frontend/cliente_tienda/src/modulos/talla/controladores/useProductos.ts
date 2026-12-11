//Para poder usar variables en HTML
import {ref} from 'vue'; 
import productosAPI from "../api/productosAPI";
import type { Productos, ProductosAgregar } from '../interfaces/productos-interface';

export const useProductos = () =>{
    const productos = ref<Productos[]>([]);
    let mensaje = ref(0);

    const traeProductos = async () =>{
        const respuesta = await productosAPI.get<Productos[]>('/');
        productos.value = respuesta.data
        // productos.value = []
    }

     const traeProductosId = async (id:number) =>{
        const respuesta = await productosAPI.get<Productos[]>('/'+id);
        productos.value = respuesta.data
        // productos.value = []
    }

    const actualizarProductos = async (productos:Productos) =>{
        const respuesta = await productosAPI.put('/',productos);
        if(respuesta.data.affectedRows >=1){
            mensaje.value = 1
        } else {
            mensaje.value = 2
        }
    }

    const agregarProductos = async (productos:ProductosAgregar) =>{
        const respuesta = await productosAPI.post('/',productos);
        if(respuesta.data.affectedRows >= 1){
            mensaje.value = 1;
        } else {
            mensaje.value = 2
        }
    }
    const borrarProductos = async (productos:Productos) =>{
        const respuesta = await productosAPI.delete('/',{data:{id_producto: productos.id_producto}});
        if(respuesta.data.fieldCount == 0){
            mensaje.value = 1;
        } else {
            mensaje.value = 2
        }
    }

    return{
        traeProductos,
        productos,
        agregarProductos,
        mensaje,
        traeProductosId,
        actualizarProductos,
        borrarProductos
    }
}