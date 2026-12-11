//Para poder usar variables en HTML
import {ref} from 'vue'; 
import colorAPI from "../api/colorAPI";
import type { Color, ColorAgregar } from '../interfaces/color-interface';

export const useColor = () =>{
    const color = ref<Color[]>([]);
    let mensaje = ref(0);

    const traeColor = async () =>{
        const respuesta = await colorAPI.get<Color[]>('/');
        color.value = respuesta.data
        // color.value = []
    }

     const traeColorId = async (id:number) =>{
        const respuesta = await colorAPI.get<Color[]>('/'+id);
        color.value = respuesta.data
        // color.value = []
    }

    const actualizarColor = async (color:Color) =>{
        const respuesta = await colorAPI.put('/',color);
        if(respuesta.data.affectedRows >=1){
            mensaje.value = 1
        } else {
            mensaje.value = 2
        }
    }

    const agregarColor = async (color:Color) =>{
        const respuesta = await colorAPI.post('/',color);
        if(respuesta.data.affectedRows >= 1){
            mensaje.value = 1;
        } else {
            mensaje.value = 2
        }
    }
    const borrarColor = async (color:Color) =>{
        const respuesta = await colorAPI.delete('/',{data:{id_color: color.id_color}});
        if(respuesta.data.fieldCount == 0){
            mensaje.value = 1;
        } else {
            mensaje.value = 2
        }
    }

    return{
        traeColor,
        color,
        agregarColor,
        mensaje,
        traeColorId,
        actualizarColor,
        borrarColor
    }
}