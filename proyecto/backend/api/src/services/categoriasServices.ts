import mysql from 'mysql2/promise';
import type { categorias, CategoriaNueva } from '../tiposCategorias.js';

const conexion = mysql.createPool({
    host: 'localhost',
    database: 'tiendaropa',
    user: 'root',
    password: '',
    port: 3306
});

export const obtieneCategorias = async () =>{
    try {
        const [results] = await conexion.query("SELECT * from categorias");
        return results;
    } catch (error) {
        return {error: "No se pueden obtener las categorias"};
    }
}
export const encuentraCategoria = async (id:number) =>{
    try {
        const [results] = await conexion.query('SELECT * FROM categorias WHERE id_categoria = ? LIMIT 1',id);
        return results;
    } catch (error) {
        return {error: "No se puede obtener esa categoria"}
    }
}
export const agregarCategoria = async (nuevo: CategoriaNueva) =>{
    try {
        const [results] = await conexion.query("INSERT INTO categorias(nombre,descripcion,estatus) values(?,?,?)",[nuevo.nombre,nuevo.descripcion,nuevo.estatus]);
        return results;
    } catch (error) {
        return {error: "No se puede agregar la categoria"}
    }
}

export const actualizarCategoria = async (actualizado:categorias) =>{
    try {
        const [results] = await conexion.query("UPDATE categorias SET nombre=?,descripcion=?,estatus=? WHERE id_categoria=?",[actualizado.nombre,actualizado.descripcion,actualizado.estatus,actualizado.id_categoria]); 
        return results;
    } catch (error) {
        return {error: "No se puede actualizar la categoria"}
    }
}

export const borrarCategoria = async (id:number) =>{
    try {
        const [results] = await conexion.query("DELETE FROM categorias WHERE id_categoria=?",id);
        return results;
    } catch (error) {
        return {error: "No se puede borrar la categoria"};
    }
}