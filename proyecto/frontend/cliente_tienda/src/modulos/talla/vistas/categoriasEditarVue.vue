<template>
    <div v-if="categorias[0]" class="container mt-5">
        <div class="card">
            <div class="card-header">
                <h4>Editar Categoría</h4>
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
                    <input type="text" class="form-control" v-model="categorias[0].nombre" autofocus>
                </div>
                <div class="mb-3">
                    Descripción
                    <input type="text" class="form-control" v-model="categorias[0].descripcion">
                </div>
                <div class="mb-3">
                    Estatus
                    <input type="text" class="form-control" v-model="categorias[0].estatus">
                </div>
                <div class="mb-3">
                   <button class="btn btn-primary" @click="actualizarCategorias(categorias[0])">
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
import { useCategorias } from '../controladores/useCategorias';
const { traeCategoriasId,actualizarCategorias,categorias,mensaje } = useCategorias();
let idCategoria = 0;
const route = useRoute();
onMounted(async () =>{
    idCategoria = Number(route.params.id);
    await traeCategoriasId(idCategoria);
})
   
</script>

<style scoped>

</style>