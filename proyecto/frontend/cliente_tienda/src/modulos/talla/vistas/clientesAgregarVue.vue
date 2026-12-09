<template>
    <div class="container mt-5">
        <div class="card">
            <div class="card-header">
                <h4>Agregar Cliente</h4>
            </div>
            <div v-if="mensaje == 1" class="alert alert-success" role="alert">
                Datos agregados con éxito
            </div>
            <div class="card-body">
                <div class="mb-3">
                    Nombre
                    <input type="text" class="form-control" v-model="cliente.nombre" autofocus>
                </div>
                <div class="mb-3">
                    Teléfono
                    <input type="text" class="form-control" v-model="cliente.telefono">
                </div>
                <div class="mb-3">
                    Correo
                    <input type="text" class="form-control" v-model="cliente.correo">
                </div>
                <div class="mb-3">
                    Dirección
                    <input type="text" class="form-control" v-model="cliente.direccion">
                </div>
                <div class="mb-3">
                    Estatus
                    <input type="text" class="form-control" v-model="cliente.estatus">
                </div>
                <div class="mb-3">
                    <button class="btn btn-primary" @click="agregarClientes(cliente)">
                        Agregar
                   </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { ClientesAgregar } from '../interfaces/clientes-interface';
import { useClientes } from '../controladores/useClientes';
const { agregarClientes,mensaje } = useClientes();
    let cliente = ref<ClientesAgregar>({
        nombre: '',
        telefono: '',
        correo: '',
        direccion: '',
        estatus: 1
    })
</script>

<style scoped>

</style>