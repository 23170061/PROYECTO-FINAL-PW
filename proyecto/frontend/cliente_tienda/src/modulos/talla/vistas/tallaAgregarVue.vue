<template>
    <div class="container mt-5">
        <div class="card">
            <div class="card-header">
                <h4>Agregar Talla</h4>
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
                    <input type="text" class="form-control" v-model="talla.nombre" autofocus>
                </div>
                <div class="mb-3">
                    Estatus
                    <input type="text" class="form-control" v-model="talla.estatus">
                </div>
                <div class="mb-3">
                   <button class="btn btn-primary" @click="agregarTalla(talla)">
                        Agregar
                   </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { TallaAgregar } from '../interfaces/talla-interface';
import { useTalla } from '../controladores/useTalla';
const { agregarTalla,mensaje } = useTalla();
    let talla = ref<TallaAgregar>({
        id_talla: 0,
        nombre: '',
        estatus: 1
    })
</script>

<style scoped>

</style>