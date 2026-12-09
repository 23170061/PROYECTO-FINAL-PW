<template>
   <section>
        <h3></h3>
        <h3>Colores</h3>
        <div>
            <RouterLink to="/color/agregar">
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
                <th>Estatus</th>
                <th></th>
            </tr>
        </thead>
        <tbody>
            <tr v-if="color.length == 0">
                <td class="centrado" colspan="6">Sin colores registrados</td>
            </tr>
            <tr v-else v-for="(color,index) in color" :key="index">
                <td>{{ color.id_color }}</td>
                <td>{{ color.nombre }}</td>
                <td>{{ color.estatus }}</td>

                <td>
                    <div class="btn-group" role="group" aria-label="Basic outlined example">
                        <button class="btn btn-sm btn-outline-primary">
                            <RouterLink class="nav-link item" :to="{path:'/color/'+color.id_color+'/editar'}">
                                <i class="fa fa-pencil"></i>
                            </RouterLink>
                        </button>
                        <button class="btn btn-sm btn-outline-danger">
                            <RouterLink class="nav-link item" :to="{path:'/color/'+color.id_color+'/borrar'}">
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
    import {useColor} from '../controladores/useColor';
    const {traeColor,color} = useColor();
    //¿Que pasa cuando la página se muestre en pantalla?
    onMounted(async () =>{
        await traeColor();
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