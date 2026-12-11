<template>
    <div v-if="talla[0]" class="container mt-5">
        <div class="card">
            <div class="card-header">
                <h4>Editar Talla</h4>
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
                    <input type="text" class="form-control" v-model="talla[0].nombre" autofocus>
                </div>
                <div class="mb-3">
                    Estatus
                    <input type="text" class="form-control" v-model="talla[0].estatus">
                </div>
                <div class="mb-3">
                   <button class="btn btn-primary" @click="actualizarTalla(talla[0])">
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
import { useTalla } from '../controladores/useTalla';
const { traeTallaId,actualizarTalla,talla,mensaje } = useTalla();
let idTalla = 0;
const route = useRoute();
onMounted(async () =>{
    idTalla = Number(route.params.id);
    await traeTallaId(idTalla);
})
   
</script>

<style scoped>

</style>