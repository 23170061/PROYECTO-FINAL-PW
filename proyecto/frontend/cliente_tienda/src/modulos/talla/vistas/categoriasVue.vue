<template>
   <section>
        <h3></h3>
        <h3>Categorías de Ropa</h3>
        <div>
            <RouterLink to="/categorias/agregar">
                <button class="btn btn-sm btn-outline-primary">
                    Agregar <i class="fa fa-plus"></i>
                </button>
            </RouterLink>
        </div>
   </section>
   <table class="table table-striped text-center">
        <thead>
            <tr>
                <th>Clave</th>
                <th>Nombre</th>
                <th>Descripción</th>
                <th>Estatus</th>
                <th></th>
            </tr>
        </thead>
        <tbody>
            <tr v-if="categorias.length == 0">
                <td class="centrado" colspan="6">Sin categorías registradas</td>
            </tr>
            <tr v-else v-for="(categoria,index) in categorias" :key="index">
                <td>{{ categoria.id_categoria }}</td>
                <td>{{ categoria.nombre }}</td>
                <td>{{ categoria.descripcion }}</td>
                <td>{{ categoria.estatus }}</td>

                <td>
                    <div class="btn-group" role="group" aria-label="Basic outlined example">
                        <button class="btn btn-sm btn-outline-primary">
                            <RouterLink class="nav-link item" :to="{path:'/categorias/'+categoria.id_categoria+'/editar'}">
                                <i class="fa fa-pencil"></i>
                            </RouterLink>
                        </button>
                        <button class="btn btn-sm btn-outline-danger">
                            <RouterLink class="nav-link item" :to="{path:'/categorias/'+categoria.id_categoria+'/borrar'}">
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
    import {useCategorias} from '../controladores/useCategorias';
    const {traeCategorias,categorias} = useCategorias();
    //¿Que pasa cuando la página se muestre en pantalla?
    onMounted(async () =>{
        await traeCategorias();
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