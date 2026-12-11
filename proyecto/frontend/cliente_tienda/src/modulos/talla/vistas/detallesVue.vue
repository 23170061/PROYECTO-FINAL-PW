<template>
   <section>
        <h3></h3>
        <h3>Detalles de ventas</h3>
        <h3></h3>
   </section>
   <table class="table table-striped text-center">
        <thead>
            <tr>
                <th>Folio</th>
                <th>Id Usuario</th>
                <th>Id Cliente</th>
                <th>Fecha</th>
                <th>Total</th>
                <th>Metodo de Pago</th>
                <th>Estatus</th>
                <th></th>
            </tr>
        </thead>
        <tbody>
            <tr v-if="detalles.length == 0">
                <td class="centrado" colspan="8">Sin ventas registradas</td>
            </tr>
            <tr v-else v-for="(detalle,index) in detalles" :key="index">
                <td>{{ detalle.folio }}</td>
                <td>{{ detalle.id_usuario }}</td>
                <td>{{ detalle.id_cliente }}</td>
                <td>{{ detalle.fecha }}</td>
                <td>{{ detalle.total }}</td>
                <td>{{ detalle.metodo_pago }}</td>
                <td>{{ detalle.estatus }}</td>
            </tr>
        </tbody>
   </table>
</template>

<script setup lang="ts">
    import { onMounted } from 'vue';
    import {useDetalles} from '../controladores/useDetalles';
    const {traeDetalles,detalles} = useDetalles();
    //¿Que pasa cuando la página se muestre en pantalla?
    onMounted(async () =>{
        await traeDetalles();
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