<template>
    <div class="container mt-5">
        <div class="card">
            <div class="card-header">
                <h4>Agregar Producto</h4>
            </div>
            <div v-if="mensaje == 1" class="alert alert-success" role="alert">
                Datos agregados con éxito
            </div>
            <div class="card-body">
                <div class="mb-3">
                    Nombre
                    <input type="text" class="form-control" v-model="producto.nombre" autofocus>
                </div>
                <div class="mb-3">
                    Descripción
                    <input type="text" class="form-control" v-model="producto.descripcion">
                </div>
                <div class="mb-3">
                    Existencia
                    <input type="number" class="form-control" v-model="producto.existencia">
                </div>
                <div class="mb-3">
                   <button class="btn btn-primary" @click="agregarProductos(producto)">
                        Agregar
                   </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { ProductosAgregar } from '../interfaces/productos-interface';
import { useProductos } from '../controladores/useProductos';
const { agregarProductos,mensaje } = useProductos();
    let producto = ref<ProductosAgregar>({
        id_producto: 0,
        nombre: '',
        descripcion: '',
        existencia: 0,
        estatus: 0
    })
</script>

<style scoped>

</style>