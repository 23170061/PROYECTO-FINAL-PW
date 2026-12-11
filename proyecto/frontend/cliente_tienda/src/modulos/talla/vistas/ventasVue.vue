<template>
   <section>
        <h3>Registro de ventas</h3>
   </section>

   <div class="container mt-4">
        <div v-if="mensaje == 1" class="alert alert-success" role="alert">
            Venta guardada con éxito
        </div>
        <div v-if="mensaje == 2" class="alert alert-danger" role="alert">
            No hay productos en la venta
        </div>
        <div v-if="aviso != ''" class="alert alert-warning" role="alert">
            {{ aviso }}
        </div>

        <div class="card">
            <div class="card-header">
                <h4>Agregar producto</h4>
            </div>
            <div class="card-body">
                <div class="mb-3">
                    Clave del producto
                    <div class="input-group">
                        <input type="number" class="form-control" v-model="id_producto" autofocus>
                        <button class="btn btn-outline-primary" @click="buscar">
                            Buscar <i class="fa fa-search"></i>
                        </button>
                    </div>
                </div>
                <div class="mb-3">
                    Precio de venta
                    <input type="text" class="form-control" v-model="precio" disabled>
                </div>
                <div class="mb-3">
                    Cantidad
                    <input type="number" class="form-control" v-model="cantidad">
                </div>
                <div class="mb-3">
                    Total
                    <input type="text" class="form-control" :value="total" disabled>
                </div>
                <div class="mb-3">
                    Clave del cliente
                    <input type="number" class="form-control" v-model="id_cliente">
                </div>
                <div class="mb-3">
                    <button class="btn btn-primary" @click="agregar">
                        Agregar <i class="fa fa-plus"></i>
                    </button>
                </div>
            </div>
        </div>
   </div>

   <table class="table table-striped text-center mt-4">
        <thead>
            <tr>
                <th>Clave producto</th>
                <th>Producto</th>
                <th>Cantidad</th>
                <th>Total</th>
                <th>Cliente</th>
            </tr>
        </thead>
        <tbody>
            <tr v-if="carrito.length == 0">
                <td class="centrado" colspan="5">Sin productos agregados</td>
            </tr>
            <tr v-else v-for="(linea,index) in carrito" :key="index">
                <td>{{ linea.id_producto }}</td>
                <td>{{ linea.nombre }}</td>
                <td>{{ linea.cantidad }}</td>
                <td>{{ linea.total }}</td>
                <td>{{ linea.id_cliente }}</td>
            </tr>
        </tbody>
   </table>

   <section>
        <div>
            <button class="btn btn-success" @click="guardarVenta">
                Guardar <i class="fa fa-save"></i>
            </button>
        </div>
   </section>
</template>

<script setup lang="ts">
    import { ref, computed, onMounted } from 'vue';
    import { useVentas } from '../controladores/useVenta';
    const { carrito, mensaje, traeCarrito, buscarProducto, agregarAlCarrito, guardarVenta } = useVentas();

    let id_producto = ref(0);
    let precio = ref(0);
    let cantidad = ref(1);
    let id_cliente = ref(0);
    let aviso = ref('');

    const total = computed(() => precio.value * cantidad.value);

    const buscar = async () =>{
        aviso.value = '';
        const resultado = await buscarProducto(id_producto.value);
        if(resultado == null){
            precio.value = 0;
            aviso.value = 'Producto no encontrado';
        }else{
            precio.value = resultado;
        }
    }

    const agregar = async () =>{
        aviso.value = '';
        mensaje.value = 0;
        if(precio.value == 0){
            aviso.value = 'Primero busca el producto';
            return;
        }
        await agregarAlCarrito({
            id_producto: id_producto.value,
            cantidad: cantidad.value,
            total: total.value,
            id_cliente: id_cliente.value
        });

        id_producto.value = 0;
        precio.value = 0;
        cantidad.value = 1;
    }


    onMounted(async () =>{
        await traeCarrito();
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