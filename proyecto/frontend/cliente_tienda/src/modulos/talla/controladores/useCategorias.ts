//Para poder usar variables en HTML
import {ref} from 'vue'; 
import categoriasAPI from "../api/categoriasAPI";
import type { Categorias, CategoriasAgregar } from '../interfaces/categorias-interface';

export const useCategorias = () =>{
    const categorias = ref<Categorias[]>([]);
    let mensaje = ref(0);

    const traeCategorias = async () =>{
        const respuesta = await categoriasAPI.get<Categorias[]>('/');
        categorias.value = respuesta.data
        // categorias.value = []
    }

     const traeCategoriasId = async (id:number) =>{
        const respuesta = await categoriasAPI.get<Categorias[]>('/'+id);
        categorias.value = respuesta.data
        // categorias.value = []
    }

    const actualizarCategorias = async (categorias:Categorias) =>{
        const respuesta = await categoriasAPI.put('/',categorias);
        if(respuesta.data.affectedRows >=1){
            mensaje.value = 1
        } else {
            mensaje.value = 2
        }
    }

    const agregarCategorias = async (categorias:Categorias) =>{
        const respuesta = await categoriasAPI.post('/',categorias);
        if(respuesta.data.affectedRows >= 1){
            mensaje.value = 1;
        } else {
            mensaje.value = 2
        }
    }
    const borrarCategorias = async (categorias:Categorias) =>{
        const respuesta = await categoriasAPI.delete('/',{data:{id_categoria: categorias.id_categoria}});
        if(respuesta.data.fieldCount == 0){
            mensaje.value = 1;
        } else {
            mensaje.value = 2
        }
    }

    return{
        traeCategorias,
        categorias,
        agregarCategorias,
        mensaje,
        traeCategoriasId,
        actualizarCategorias,
        borrarCategorias
    }
}