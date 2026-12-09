<template>
   <section>
        <h3></h3>
        <h3>Clientes</h3>
        <div>
            <RouterLink to="/clientes/agregar">
                <button class="btn btn-sm btn-outline-primary">
                    Agregar <i class="fa fa-plus"></i>
                </button>
            </RouterLink>
        </div>
   </section>
   <table class="table table-striped text-center">
        <thead>
            <tr>
                <th>Nombre</th>
                <th>Teléfono</th>
                <th>Correo</th>
                <th>Dirección</th>
                <th>Estatus</th>
                <th></th>
            </tr>
        </thead>
        <tbody>
            <tr v-if="clientes.length == 0">
                <td class="centrado" colspan="6">Sin clientes registrados</td>
            </tr>
            <tr v-else v-for="(cliente,index) in clientes" :key="index">
                <td>{{ cliente.nombre }}</td>
                <td>{{ cliente.telefono }}</td>
                <td>{{ cliente.correo }}</td>
                <td>{{ cliente.direccion }}</td>
                <td>{{ cliente.estatus }}</td>

                <td>
                    <div class="btn-group" role="group" aria-label="Basic outlined example">
                        <button class="btn btn-sm btn-outline-primary">
                            <RouterLink class="nav-link item" :to="{path:'/clientes/'+cliente.id_cliente+'/editar'}">
                                <i class="fa fa-pencil"></i>
                            </RouterLink>
                        </button>
                        <button class="btn btn-sm btn-outline-danger">
                            <RouterLink class="nav-link item" :to="{path:'/clientes/'+cliente.id_cliente+'/borrar'}">
                                <i class="fa fa-trash"></i>
                            </RouterLink>
                        </button>
                    </div>
                </td>
            </tr>
        </tbody>
   </table>
</template>

<script setup lang="ts">
    import { onMounted } from 'vue';
    import {useClientes} from '../controladores/useClientes';
    const {traeClientes,clientes} = useClientes();
    //¿Que pasa cuando la página se muestre en pantalla?
    onMounted(async () =>{
        await traeClientes();
    })
    
</script>

<style scoped>
    section{
        display: flex;
        flex-flow: row wrap;
        justify-content: space-around;
        margin-top: 20px;
    }
    .centrado{
        text-align: center;
    }
</style>