<template>
    <div class="container mt-5">
        <div class="card">
            <div class="card-header">
                <h4>Agregar Categoría</h4>
            </div>
            <div v-if="mensaje == 1">
                {{ $router.back() }}
            </div>
            <div v-else-if="mensaje == 2" class="alert alert-danger" role="alert">
                Error al agregar los datos
            </div>
            <div class="card-body">
                <div class="mb-3">
                    Nombre
                    <input type="text" class="form-control" v-model="categoria.nombre" autofocus>
                </div>
                <div class="mb-3">
                    Descripción
                    <input type="text" class="form-control" v-model="categoria.descripcion">
                </div>
                <div class="mb-3">
                    Estatus
                    <input type="text" class="form-control" v-model="categoria.estatus">
                </div>
                <div class="mb-3">
                   <button class="btn btn-primary" @click="agregarCategorias(categoria)">
                        Agregar
                   </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { CategoriasAgregar } from '../interfaces/categorias-interface';
import { useCategorias } from '../controladores/useCategorias';
const { agregarCategorias,mensaje } = useCategorias();
    let categoria = ref<CategoriasAgregar>({
        id_categoria: 0,
        nombre: '',
        descripcion: '',
        estatus: 1
    })
</script>

<style scoped>

</style>