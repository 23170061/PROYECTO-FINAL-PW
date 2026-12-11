<template>
    <div v-if="color[0]" class="container mt-5">
        <div class="card">
            <div class="card-header">
                <h4>Editar Color</h4>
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
                    <input type="text" class="form-control" v-model="color[0].nombre" autofocus>
                </div>
                <div class="mb-3">
                    Estatus
                    <input type="text" class="form-control" v-model="color[0].estatus">
                </div>
                <div class="mb-3">
                   <button class="btn btn-primary" @click="actualizarColor(color[0])">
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
import { useColor } from '../controladores/useColor';
const { traeColorId,actualizarColor,color,mensaje } = useColor();
let idColor = 0;
const route = useRoute();
onMounted(async () =>{
    idColor = Number(route.params.id);
    await traeColorId(idColor);
})
   
</script>

<style scoped>

</style>