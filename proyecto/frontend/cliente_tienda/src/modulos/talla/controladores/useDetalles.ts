//Para poder usar variables en HTML
import {ref} from 'vue'; 
import detallesAPI from "../api/detallesAPI";
import type { Detalles } from '../interfaces/detalles-interface';

export const useDetalles = () =>{
    const detalles = ref<Detalles[]>([]);
    let mensaje = ref(0);

    const traeDetalles = async () =>{
        const respuesta = await detallesAPI.get<Detalles[]>('/');
        detalles.value = respuesta.data
        // detalles.value = []
    }

    return{
        traeDetalles,
        detalles,
    }
}