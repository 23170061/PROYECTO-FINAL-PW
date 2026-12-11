//Para poder usar variables en HTML
import {ref} from 'vue'; 
import tallaAPI from "../api/tallaAPI";
import type { Talla, TallaAgregar } from '../interfaces/talla-interface';

export const useTalla = () =>{
    const talla = ref<Talla[]>([]);
    let mensaje = ref(0);

    const traeTalla = async () =>{
        const respuesta = await tallaAPI.get<Talla[]>('/');
        talla.value = respuesta.data
        // talla.value = []
    }

     const traeTallaId = async (id:number) =>{
        const respuesta = await tallaAPI.get<Talla[]>('/'+id);
        talla.value = respuesta.data
        // talla.value = []
    }

    const actualizarTalla = async (talla:Talla) =>{
        const respuesta = await tallaAPI.put('/',talla);
        if(respuesta.data.affectedRows >=1){
            mensaje.value = 1
        } else {
            mensaje.value = 2
        }
    }

    const agregarTalla = async (talla:Talla) =>{
        const respuesta = await tallaAPI.post('/',talla);
        if(respuesta.data.affectedRows >= 1){
            mensaje.value = 1;
        } else {
            mensaje.value = 2
        }
    }
    const borrarTalla = async (talla:Talla) =>{
        const respuesta = await tallaAPI.delete('/',{data:{id_talla: talla.id_talla}});
        if(respuesta.data.fieldCount == 0){
            mensaje.value = 1;
        } else {
            mensaje.value = 2
        }
    }

    return{
        traeTalla,
        talla,
        agregarTalla,
        mensaje,
        traeTallaId,
        actualizarTalla,
        borrarTalla
    }
}