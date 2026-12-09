<template>
   <section>
        <h3></h3>
        <h3>Detalles de ventas</h3>
        <h3></h3>
   </section>
   <table class="table table-striped text-center">
        <thead>
            <tr>
                <th>Clave</th>
                <th>Clave de venta</th>
                <th>Clave de producto</th>
                <th>Cantidad</th>
                <th>Precio unitario</th>
                <th>Descuento</th>
                <th>Importe</th>
                <th></th>
            </tr>
        </thead>
        <tbody>
            <tr v-if="detalles.length == 0">
                <td class="centrado" colspan="8">Sin ventas registradas</td>
            </tr>
            <tr v-else v-for="(detalle,index) in detalles" :key="index">
                <td>{{ detalle.id_detalle }}</td>
                <td>{{ detalle.id_venta }}</td>
                <td>{{ detalle.id_producto }}</td>
                <td>{{ detalle.cantidad }}</td>
                <td>{{ detalle.precio_unitario }}</td>
                <td>{{ detalle.descuento }}</td>
                <td>{{ detalle.importe }}</td>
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