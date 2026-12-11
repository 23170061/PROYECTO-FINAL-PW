<template>
    <div class="container mt-5">
        <div class="card">
            <div class="card-header">
                <h4>Agregar Producto</h4>
            </div>
            <div v-if="mensaje == 1">
                {{ $router.back() }}
            </div>
            <div v-else-if="mensaje == 2" class="alert alert-danger" role="alert">
                Error al agregar los datos
            </div>
            <div class="card-body">
                <div class="mb-3">
                    Codigo
                    <input type="text" class="form-control" v-model="producto.codigo" autofocus>
                </div>
                <div class="mb-3">
                    Nombre
                    <input type="text" class="form-control" v-model="producto.nombre">
                </div>
                <div class="mb-3">
                    Descripción
                    <input type="text" class="form-control" v-model="producto.descripcion">
                </div>
                <div class="mb-3">
                    Categoria
                    <input type="number" class="form-control" v-model="producto.id_categoria">
                </div>
                <div class="mb-3">
                    Talla
                    <input type="number" class="form-control" v-model="producto.id_talla">
                </div>
                <div class="mb-3">
                    Color
                    <input type="number" class="form-control" v-model="producto.id_color">
                </div>
                <div class="mb-3">
                    Precio de Compra
                    <input type="number" class="form-control" v-model="producto.precio_compra">
                </div>
                <div class="mb-3">
                    Precio de Venta
                    <input type="number" class="form-control" v-model="producto.precio_venta">
                </div>
                <div class="mb-3">
                    Existencia
                    <input type="number" class="form-control" v-model="producto.existencia">
                </div>
                <div class="mb-3">
                    Estatus
                    <input type="number" class="form-control" v-model="producto.estatus">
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
        codigo: '',
        nombre: '',
        descripcion: '',
        id_categoria: 0,
        id_talla: 0,
        id_color: 0,
        precio_compra: 0,
        precio_venta: 0,
        existencia: 0,
        estatus: 1
    })
</script>

<style scoped>

</style>