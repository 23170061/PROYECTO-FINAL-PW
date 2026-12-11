<template>
    <div class="container mt-5">
        <div class="card">
            <div class="card-header">
                <h4>Agregar Color</h4>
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
                    <input type="text" class="form-control" v-model="color.nombre" autofocus>
                </div>
                <div class="mb-3">
                    Estatus
                    <input type="text" class="form-control" v-model="color.estatus">
                </div>
                <div class="mb-3">
                   <button class="btn btn-primary" @click="agregarColor(color)">
                        Agregar
                   </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { ColorAgregar } from '../interfaces/color-interface';
import { useColor } from '../controladores/useColor';
const { agregarColor,mensaje } = useColor();
    let color = ref<ColorAgregar>({
        id_color: 0,
        nombre: '',
        estatus: 1
    })
</script>

<style scoped>

</style>