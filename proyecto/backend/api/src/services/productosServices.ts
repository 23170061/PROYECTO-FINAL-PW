import mysql from 'mysql2/promise';
import type { producto, ProductosNuevo } from '../tiposProducto.js';

const conexion = mysql.createPool({
    host: 'localhost',
    database: 'tiendaropa',
    user: 'root',
    password: '',
    port: 3306,
    decimalNumbers: true
});

export const obtieneProductos = async () =>{
    try {
        const [results] = await conexion.query("SELECT * from productos");
        return results;
    } catch (error) {
        return {error: "No se pueden obtener los productos"};
    }
}
export const encuentraProducto = async (id:number) =>{
    try {
        const [results] = await conexion.query('SELECT * FROM productos WHERE id_producto = ? LIMIT 1',id);
        return results;
    } catch (error) {
        return {error: "No se puede obtener ese producto"}
    }
}
export const agregarProducto = async (nuevo: ProductosNuevo) =>{
    try {
        const [results] = await conexion.query("INSERT INTO productos(codigo,nombre,descripcion,id_categoria,id_talla,id_color,precio_compra,precio_venta,existencia,estatus) values(?,?,?,?,?,?,?,?,?,?)",[nuevo.codigo,nuevo.nombre,nuevo.descripcion,nuevo.id_categoria,nuevo.id_talla,nuevo.id_color,nuevo.precio_compra,nuevo.precio_venta,nuevo.existencia,nuevo.estatus]);
        return results;
    } catch (error) {
        return {error: "No se puede agregar el producto"}
    }
}

export const actualizarProducto = async (actualizado:producto) =>{
    try {
        const [results] = await conexion.query("UPDATE productos SET codigo=?,nombre=?,descripcion=?,id_categoria=?,id_talla=?,id_color=?,precio_compra=?,precio_venta=?,existencia=?,estatus=? WHERE id_producto=?",[actualizado.codigo,actualizado.nombre,actualizado.descripcion,actualizado.id_categoria,actualizado.id_talla,actualizado.id_color,actualizado.precio_compra,actualizado.precio_venta,actualizado.existencia,actualizado.estatus,actualizado.id_producto]);
        return results;
    } catch (error) {
        return {error: "No se puede actualizar el producto"}
    }
}

export const borrarProducto = async (id:number) =>{
    try {
        const [results] = await conexion.query("DELETE FROM productos WHERE id_producto=?",id);
        return results;
    } catch (error) {
        return {error: "No se puede borrar el producto"};
    }
}