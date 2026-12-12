import { ref } from 'vue';
import ventasAPI from "../api/ventasAPI";
import ventaGuardarAPI from "../api/ventaGuardarAPI";
import productosAPI from "@/modulos/talla/api/productosAPI"; 
import type { ventaSimple, ventaSimpleNueva } from '../interfaces/venta-interface';

export const useVentas = () => {
    const carrito = ref<ventaSimple[]>([]);
    const mensaje = ref(0);

    const traeCarrito = async () => {
        const respuesta = await ventasAPI.get<ventaSimple[]>('/');
        carrito.value = respuesta.data;
        // venta.value = []
    }

    const buscarProducto = async (id: number) => {
        const respuesta = await productosAPI.get('/' + id);
        if (respuesta.data.length > 0) {
            return respuesta.data[0].precio_venta;
        }
        return null;
    }

    const agregarAlCarrito = async (linea: ventaSimpleNueva) => {
        const respuesta = await ventasAPI.post('/', linea);
        if (respuesta.data.affectedRows >= 1) {
            await traeCarrito();
        }
    }

    const guardarVenta = async () => {
        const respuesta = await ventaGuardarAPI.post('/');
        if (respuesta.data.error) {
            mensaje.value = 2;
        } else {
            mensaje.value = 1;
        }
        await traeCarrito();
    }

    return { carrito, mensaje, traeCarrito, buscarProducto, agregarAlCarrito, guardarVenta }
}