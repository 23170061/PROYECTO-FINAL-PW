import tallaAgregarVue from '@/modulos/talla/vistas/tallaAgregarVue.vue'
import tallaBorrarVue from '@/modulos/talla/vistas/tallaBorrarVue.vue'
import tallaEditarVue from '@/modulos/talla/vistas/tallaEditarVue.vue'
import tallaVue from '@/modulos/talla/vistas/tallaVue.vue'

import colorAgregarVue from '@/modulos/talla/vistas/colorAgregarVue.vue'
import colorBorrarVue from '@/modulos/talla/vistas/colorBorrarVue.vue'
import colorEditarVue from '@/modulos/talla/vistas/colorEditarVue.vue'
import colorVue from '@/modulos/talla/vistas/colorVue.vue'

import categoriasAgregarVue from '@/modulos/talla/vistas/categoriasAgregarVue.vue'
import categoriasBorrarVue from '@/modulos/talla/vistas/categoriasBorrarVue.vue'
import categoriasEditarVue from '@/modulos/talla/vistas/categoriasEditarVue.vue'
import categoriasVue from '@/modulos/talla/vistas/categoriasVue.vue'

import productosAgregarVue from '@/modulos/talla/vistas/productosAgregarVue.vue'
import productosBorrarVue from '@/modulos/talla/vistas/productosBorrarVue.vue'
import productosEditarVue from '@/modulos/talla/vistas/productosEditarVue.vue'
import productosVue from '@/modulos/talla/vistas/productosVue.vue'

import clientesAgregarVue from '@/modulos/talla/vistas/clientesAgregarVue.vue'
import clientesBorrarVue from '@/modulos/talla/vistas/clientesBorrarVue.vue'
import clientesEditarVue from '@/modulos/talla/vistas/clientesEditarVue.vue'
import clientesVue from '@/modulos/talla/vistas/clientesVue.vue'

import detallesVue from '@/modulos/talla/vistas/detallesVue.vue'

import ventasVue from '@/modulos/talla/vistas/ventasVue.vue'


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

    //TALLAS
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

    //COLORES
    {
      path: '/color',
      name: 'color',
      component: colorVue
    },
    {
      path: '/color/agregar',
      name: 'colorAgregar',
      component: colorAgregarVue
    },
    {
      path: '/color/:id/editar',
      name: 'colorEditar',
      component: colorEditarVue
    },
    {
      path: '/color/:id/borrar',
      name: 'colorBorrar',
      component: colorBorrarVue
    },

    //CATEGORIAS DE ROPA
    {
      path: '/categorias',
      name: 'categorias',
      component: categoriasVue
    },
    {
      path: '/categorias/agregar',
      name: 'categoriasAgregar',
      component: categoriasAgregarVue
    },
    {
      path: '/categorias/:id/editar',
      name: 'categoriasEditar',
      component: categoriasEditarVue
    },
    {
      path: '/categorias/:id/borrar',
      name: 'categoriasBorrar',
      component: categoriasBorrarVue
    },

    //PRODUCTOS
    {
      path: '/productos',
      name: 'productos',
      component: productosVue
    },
    {
      path: '/productos/agregar',
      name: 'productosAgregar',
      component: productosAgregarVue
    },
    {
      path: '/productos/:id/editar',
      name: 'productosEditar',
      component: productosEditarVue
    },
    {
      path: '/productos/:id/borrar',
      name: 'productosBorrar',
      component: productosBorrarVue
    },

    //CLIENTES
    {
      path: '/clientes',
      name: 'clientes',
      component: clientesVue
    },
    {
      path: '/clientes/agregar',
      name: 'clientesAgregar',
      component: clientesAgregarVue
    },
    {
      path: '/clientes/:id/editar',
      name: 'clientesEditar',
      component: clientesEditarVue
    },
    {
      path: '/clientes/:id/borrar',
      name: 'clientesBorrar',
      component: clientesBorrarVue
    },

    //DETALLES DE VENTAS
    {
      path: '/detalles',
      name: 'detalles',
      component: detallesVue
    },
    {
      path: '/ventas',
      name: 'ventas',
      component: ventasVue
    },
  ],
})

export default router
