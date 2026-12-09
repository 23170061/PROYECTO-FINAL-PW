<template>
    <div v-if="color[0]" class="container mt-5">
        <div class="card">
            <div class="card-header">
                <h4>Borrar Color</h4>
            </div>
            <div class="alert alert-warning" role="alert">
                ¿Seguro de borrar la información?
                <i class="fa fa-warning"></i>
            </div>
            <div class="card-body">
                <div class="mb-3">
                    Nombre
                    <input disabled type="text" class="form-control" v-model="color[0].nombre" autofocus>
                </div>
                <div class="mb-3">
                    Estatus
                    <input disabled type="text" class="form-control" v-model="color[0].estatus">
                </div>
                <div class="mb-3">
                   <button class="btn btn-danger" @click="borrarColor(color[0])">
                        Borrar
                   </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { onMounted, watch } from 'vue'
import { useRoute,useRouter } from 'vue-router';
import { useColor } from '../controladores/useColor';
const { traeColorId,borrarColor,color,mensaje } = useColor();
let idColor = 0;
//Para los parámetros de la URL
const route = useRoute();
//Para moverme de URL (cambiar de pantalla)
const routerRedirect = useRouter()
watch(
    () => mensaje.value, //variable que espero cambios
    newId =>{ //una vez que cambia hacemos una acción
        routerRedirect.push('/color');
    }
)
onMounted(async () =>{
    idColor = Number(route.params.id);
    await traeColorId(idColor);
})
   
</script>

<style scoped>

</style>