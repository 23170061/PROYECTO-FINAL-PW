<template>
    <div v-if="clientes[0]" class="container mt-5">
        <div class="card">
            <div class="card-header">
                <h4>Editar Cliente</h4>
            </div>
            <div v-if="mensaje == 1">
                {{ $router.back() }}
            </div>
            <div v-else-if="mensaje == 2" class="alert alert-danger" role="alert">
                Error al editar los datos
            </div>
            <div class="card-body">
                <div class="mb-3">
                    Nombre
                    <input type="text" class="form-control" v-model="clientes[0].nombre" autofocus>
                </div>
                <div class="mb-3">
                    Teléfono
                    <input type="text" class="form-control" v-model="clientes[0].telefono">
                </div>
                <div class="mb-3">
                    Correo
                    <input type="text" class="form-control" v-model="clientes[0].correo">
                </div>
                <div class="mb-3">
                    Dirección
                    <input type="text" class="form-control" v-model="clientes[0].direccion">
                </div>
                <div class="mb-3">
                    Estatus
                    <input type="text" class="form-control" v-model="clientes[0].estatus">
                </div>
                <div class="mb-3">
                   <button class="btn btn-primary" @click="actualizarClientes(clientes[0])">
                        Actualizar
                   </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref,onMounted } from 'vue'
import { useRoute } from 'vue-router';
import { useClientes } from '../controladores/useClientes';
const { traeClientesId,actualizarClientes,clientes,mensaje } = useClientes();
let idCliente = 0;
const route = useRoute();
onMounted(async () =>{
    idCliente = Number(route.params.id);
    await traeClientesId(idCliente);
})
   
</script>

<style scoped>

</style>