import mysql from 'mysql2/promise';
import type {VentaSimpleNueva } from '../tiposVentaSimple.js';

const conexion = mysql.createPool({
    host: 'localhost',
    database: 'tiendaropa',
    user: 'root',
    password: '',
    port: 3306,
    decimalNumbers: true
});

export const obtieneVentaSimple = async () =>{
    try {
        const [results] = await conexion.query("SELECT vs.*, p.nombre FROM ventasimple vs JOIN productos p ON vs.id_producto = p.id_producto");
        return results;
    } catch (error) {
        return {error: "No se puede obtener el carrito"};
    }
}
export const encuentraVentaSimple = async (id:number) =>{
    try {
        const [results] = await conexion.query('SELECT * FROM ventasimple WHERE id_ventasimple = ? LIMIT 1',id);
        return results;
    } catch (error) {
        return {error: "No se puede obtener esa venta simple"}
    }
}
export const agregarVentaSimple = async (nuevo: VentaSimpleNueva) =>{
    try {
        const [results] = await conexion.query("INSERT INTO ventasimple(id_producto, cantidad, total, id_cliente) values(?,?,?,?)",[nuevo.id_producto, nuevo.cantidad, nuevo.total, nuevo.id_cliente]);
        return results;
    } catch (error) {
        return {error: "No se puede agregar la venta simple"}
    }
}
