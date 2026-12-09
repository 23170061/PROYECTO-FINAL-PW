import mysql from 'mysql2/promise';
import type { colores, coloresNuevo } from '../tiposColores.js';

const conexion = mysql.createPool({
    host: 'localhost',
    database: 'tiendaropa',
    user: 'root',
    password: '',
    port: 3306
});

export const obtieneColores = async () =>{
    try {
        const [results] = await conexion.query("SELECT * from colores");
        return results;
    } catch (error) {
        return {error: "No se puede obtener los colores"};
    }
}
export const encuentraColor = async (id:number) =>{
    try {
        const [results] = await conexion.query('SELECT * FROM colores WHERE id_color = ? LIMIT 1',id);
        return results;
    } catch (error) {
        return {error: "No se puede obtener ese color"}
    }
}
export const agregarColor = async (nuevo: coloresNuevo) =>{
    try {
        const [results] = await conexion.query("INSERT INTO colores(nombre,estatus) values(?,?)",[nuevo.nombre,nuevo.estatus]);
        return results;
    } catch (error) {
        return {error: "No se puede agregar el color"}
    }
}

export const actualizarColor = async (actualizado:colores) =>{
    try {
        const [results] = await conexion.query("UPDATE colores SET nombre=?,estatus=? WHERE id_color=?",[actualizado.nombre,actualizado.estatus,actualizado.id_color]); 
        return results;
    } catch (error) {
        return {error: "No se puede actualizar el color"}
    }
}

export const borrarColor = async (id:number) =>{
    try {
        const [results] = await conexion.query("DELETE FROM colores WHERE id_color=?",id);
        return results;
    } catch (error) {
        return {error: "No se puede borrar el color"};
    }
}