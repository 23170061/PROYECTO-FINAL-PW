<template>
    <div v-if="clientes[0]" class="container mt-5">
        <div class="card">
            <div class="card-header">
                <h4>Borrar Cliente</h4>
            </div>
            <div class="alert alert-warning" role="alert">
                ¿Seguro de borrar la información?
                <i class="fa fa-warning"></i>
            </div>
            <div class="card-body">
                <div class="mb-3">
                    Nombre
                    <input disabled type="text" class="form-control" v-model="clientes[0].nombre" autofocus>
                </div>
                <div class="mb-3">
                    Teléfono
                    <input disabled type="text" class="form-control" v-model="clientes[0].telefono">
                </div>
                <div class="mb-3">
                    Correo
                    <input disabled type="text" class="form-control" v-model="clientes[0].correo">
                </div>
                <div class="mb-3">
                    Dirección
                    <input disabled type="text" class="form-control" v-model="clientes[0].direccion">
                </div>
                <div class="mb-3">
                    Estatus
                    <input disabled type="text" class="form-control" v-model="clientes[0].estatus">
                </div>
                <div class="mb-3">
                   <button class="btn btn-danger" @click="borrarClientes(clientes[0])">
                        Borrar
                   </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { onMounted, watch } from 'vue'
import { useRoute,useRouter } from 'vue-router';
import { useClientes } from '../controladores/useClientes';
const { traeClientesId,borrarClientes,clientes,mensaje } = useClientes();
let idCliente = 0;
//Para los parámetros de la URL
const route = useRoute();
//Para moverme de URL (cambiar de pantalla)
const routerRedirect = useRouter()
watch(
    () => mensaje.value, //variable que espero cambios
    newId =>{ //una vez que cambia hacemos una acción
        routerRedirect.push('/clientes');
    }
)
onMounted(async () =>{
    idCliente = Number(route.params.id);
    await traeClientesId(idCliente);
})
   
</script>

<style scoped>

</style>