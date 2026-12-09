<template>
   <section>
        <h3></h3>
        <h3>Productos</h3>
        <div>
            <RouterLink to="/productos/agregar">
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
                <th>Existencia</th>
                <th>Estatus</th>
                <th></th>
            </tr>
        </thead>
        <tbody>
            <tr v-if="productos.length == 0">
                <td class="centrado" colspan="6">Sin productos registrados</td>
            </tr>
            <tr v-else v-for="(producto,index) in productos" :key="index">
                <td>{{ producto.id_producto }}</td>
                <td>{{ producto.nombre }}</td>
                <td>{{ producto.descripcion }}</td>
                <td>{{ producto.existencia }}</td>
                <td>{{ producto.estatus }}</td>

                <td>
                    <div class="btn-group" role="group" aria-label="Basic outlined example">
                        <button class="btn btn-sm btn-outline-primary">
                            <RouterLink class="nav-link item" :to="{path:'/productos/'+producto.id_producto+'/editar'}">
                                <i class="fa fa-pencil"></i>
                            </RouterLink>
                        </button>
                        <button class="btn btn-sm btn-outline-danger">
                            <RouterLink class="nav-link item" :to="{path:'/productos/'+producto.id_producto+'/borrar'}">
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
    import {useProductos} from '../controladores/useProductos';
    const {traeProductos,productos} = useProductos();
    //¿Que pasa cuando la página se muestre en pantalla?
    onMounted(async () =>{
        await traeProductos();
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