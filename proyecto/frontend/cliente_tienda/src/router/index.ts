import tallaAgregarVue from '@/modulos/talla/vistas/tallaAgregarVue.vue'
import tallaBorrarVue from '@/modulos/talla/vistas/tallaBorrarVue.vue'
import tallaEditarVue from '@/modulos/talla/vistas/tallaEditarVue.vue'
import tallaVue from '@/modulos/talla/vistas/tallaVue.vue'
import { createRouter, createWebHistory } from 'vue-router'
// import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    // {
    //   path: '/',
    //   name: 'home',
    //   component: HomeView,
    // },
    {
      path: '/talla',
      name: 'talla',
      component: tallaVue
    },
    {
      path: '/talla/agregar',
      name: 'tallaAgregar',
      component: tallaAgregarVue
    },
    {
      path: '/talla/:id/editar',
      name: 'tallaEditar',
      component: tallaEditarVue
    },
    {
      path: '/talla/:id/borrar',
      name: 'tallaBorrar',
      component: tallaBorrarVue
    },
  ],
})

export default router
