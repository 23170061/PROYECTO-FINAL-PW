<template>
    <div v-if="productos[0]" class="container mt-5">
        <div class="card">
            <div class="card-header">
                <h4>Editar Producto</h4>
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
                    <input type="text" class="form-control" v-model="productos[0].nombre" autofocus>
                </div>
                <div class="mb-3">
                    Descripción
                    <input type="text" class="form-control" v-model="productos[0].descripcion">
                </div>
                <div class="mb-3">
                    Categoria
                    <input type="text" class="form-control" v-model="productos[0].id_categoria">
                </div>
                <div class="mb-3">
                    Talla
                    <input type="text" class="form-control" v-model="productos[0].id_talla">
                </div>
                <div class="mb-3">
                    Color
                    <input type="text" class="form-control" v-model="productos[0].id_color">
                </div>
                <div class="mb-3">
                    Precio Compra
                    <input type="number" class="form-control" v-model="productos[0].precio_compra">
                </div>
                <div class="mb-3">
                    Precio Venta
                    <input type="number" class="form-control" v-model="productos[0].precio_venta">
                </div>
                <div class="mb-3">
                    Existencia
                    <input type="number" class="form-control" v-model="productos[0].existencia">
                </div>
                <div class="mb-3">
                    Estatus
                    <input type="text" class="form-control" v-model="productos[0].estatus">
                </div>
                <div class="mb-3">
                   <button class="btn btn-primary" @click="actualizarProductos(productos[0])">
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
import { useProductos } from '../controladores/useProductos';
const { traeProductosId,actualizarProductos,productos,mensaje } = useProductos();
let idProducto = 0;
const route = useRoute();
onMounted(async () =>{
    idProducto = Number(route.params.id);
    await traeProductosId(idProducto);
})
   
</script>

<style scoped>

</style>