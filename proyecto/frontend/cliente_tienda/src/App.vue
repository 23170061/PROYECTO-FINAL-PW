<script setup lang="ts">
import MenuVue from './modulos/prinicipal/vistas/menuVue.vue';

</script>

<template>
  <header>
    <MenuVue/>
  </header>

  <main class="container mt-4">
    <div v-if="$route.path === '/'" class="row justify-content-center mt-5">
      <div class="col-md-8 col-lg-6">
        <div class="card shadow text-center p-4">
          <div class="mb-3">
            <img src="/tec-logo.ico" alt="Logo del proyecto" class="img-fluid rounded mx-auto d-block" style="max-height: 180px;"/>
          </div>

          <h2 class="fw-bold mb-1">Sistema de Tienda de Ropa</h2>
          <p class="text-muted mb-4">Proyecto Final - Programación Web</p>
          
          <span class="fw-bold">Integrantes:</span>
          <span>Lafarga Castañeda Raymundo</span>
          <span>Aguirre Grijalva Eduardo Agustín</span>
          <span>Cota Lugo Paola Caridwen</span>
          <br> <br>
          <span class="fw-bold">Docente:</span>
          <span>Leonardo Nevares Martín</span>
        </div>
      </div>
    </div>
  </main>



  
  <RouterView />
</template>

<style scoped>
</style>
