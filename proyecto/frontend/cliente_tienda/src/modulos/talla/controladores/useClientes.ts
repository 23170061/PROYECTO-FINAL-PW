//Para poder usar variables en HTML
import {ref} from 'vue'; 
import clientesAPI from "../api/clientesAPI";
import type { Clientes, ClientesAgregar } from '../interfaces/clientes-interface';

export const useClientes = () =>{
    const clientes = ref<Clientes[]>([]);
    let mensaje = ref(0);

    const traeClientes = async () =>{
        const respuesta = await clientesAPI.get<Clientes[]>('/');
        clientes.value = respuesta.data
        // clientes.value = []
    }

     const traeClientesId = async (id:number) =>{
        const respuesta = await clientesAPI.get<Clientes[]>('/'+id);
        clientes.value = respuesta.data
        // clientes.value = []
    }

    const actualizarClientes = async (clientes:Clientes) =>{
        const respuesta = await clientesAPI.put('/',clientes);
        if(respuesta.data.affectedRows >=1){
            mensaje.value = 1
        } else {
            mensaje.value = 2
        }
    }

    const agregarClientes = async (clientes:ClientesAgregar) =>{
        const respuesta = await clientesAPI.post('/',clientes);
        if(respuesta.data.affectedRows >= 1){
            mensaje.value = 1;
        } else {
            mensaje.value = 2
        }
    }
    const borrarClientes = async (clientes:Clientes) =>{
        const respuesta = await clientesAPI.delete('/',{data:{id_cliente: clientes.id_cliente}});
        if(respuesta.data.fieldCount == 0){
            mensaje.value = 1;
        } else {
            mensaje.value = 2
        }
    }

    return{
        traeClientes,
        clientes,
        agregarClientes,
        mensaje,
        traeClientesId,
        actualizarClientes,
        borrarClientes
    }
}