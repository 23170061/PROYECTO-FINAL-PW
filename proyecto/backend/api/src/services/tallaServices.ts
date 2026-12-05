import mysql from 'mysql2/promise';
import type { talla, TallaNueva } from '../tiposTalla.js';

const conexion = mysql.createPool({
    host: 'localhost',
    database: 'tiendaropa',
    user: 'root',
    password: '',
    port: 3306
});

export const obtieneTalla = async () =>{
    try {
        const [results] = await conexion.query("SELECT * from tallas");
        return results;
    } catch (error) {
        return {error: "No se pueden obtener las tallas"};
    }
}
export const encuentraTalla = async (id:number) =>{
    try {
        const [results] = await conexion.query('SELECT * FROM tallas WHERE id_talla = ? LIMIT 1',id);
        return results;
    } catch (error) {
        return {error: "No se puede obtener esa talla"}
    }
}
export const agregarTalla = async (nuevo: TallaNueva) =>{
    try {
        const [results] = await conexion.query("INSERT INTO tallas(nombre,estatus) values(?,?)",[nuevo.nombre,nuevo.estatus]);
        return results;
    } catch (error) {
        return {error: "No se puede agregar la talla"}
    }
}

export const actualizarTalla = async (actualizado:talla) =>{
    try {
        const [results] = await conexion.query("UPDATE tallas SET nombre=?,estatus=? WHERE id_talla=?",[actualizado.nombre,actualizado.estatus,actualizado.id_talla]); 
        return results;
    } catch (error) {
        return {error: "No se puede actualizar la talla"}
    }
}

export const borrarTalla = async (id:number) =>{
    try {
        const [results] = await conexion.query("DELETE FROM tallas WHERE id_talla=?",id);
        return results;
    } catch (error) {
        return {error: "No se puede borrar la talla"};
    }
}