<template>
   <section>
        <h3></h3>
        <h3>Tallas</h3>
        <div>
            <RouterLink to="/talla/agregar">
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
            <tr v-if="talla.length == 0">
                <td class="centrado" colspan="6">Sin tallas registradas</td>
            </tr>
            <tr v-else v-for="(talla,index) in talla" :key="index">
                <td>{{ talla.id_talla }}</td>
                <td>{{ talla.nombre }}</td>
                <td>{{ talla.estatus }}</td>

                <td>
                    <div class="btn-group" role="group" aria-label="Basic outlined example">
                        <button class="btn btn-sm btn-outline-primary">
                            <RouterLink class="nav-link item" :to="{path:'/talla/'+talla.id_talla+'/editar'}">
                                <i class="fa fa-pencil"></i>
                            </RouterLink>
                        </button>
                        <button class="btn btn-sm btn-outline-danger">
                            <RouterLink class="nav-link item" :to="{path:'/talla/'+talla.id_talla+'/borrar'}">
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
    import {useTalla} from '../controladores/useTalla';
    const {traeTalla,talla} = useTalla();
    //¿Que pasa cuando la página se muestre en pantalla?
    onMounted(async () =>{
        await traeTalla();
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