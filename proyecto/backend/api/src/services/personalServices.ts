import mysql from 'mysql2/promise';
import type { Personal, PersonalNuevo } from '../tiposPersonal.js';

const conexion = mysql.createPool({
    host: 'localhost',
    database: 'tiendaropa',
    user: 'root',
    password: '',
    port: 3306
});

export const obtienePersonal = async () =>{
    try {
        const [results] = await conexion.query("SELECT * from personal");
        return results;
    } catch (error) {
        return {error: "No se puede obtener el personal"};
    }
}
export const encuentraPersonal = async (id:number) =>{
    try {
        const [results] = await conexion.query('SELECT * FROM personal WHERE id = ? LIMIT 1',id);
        return results;
    } catch (error) {
        return {error: "No se puede obtener ese personal"}
    }
}
export const agregarPersonal = async (nuevo: PersonalNuevo) =>{
    try {
        const [results] = await conexion.query("INSERT INTO personal(nombre,direccion,telefono,estatus) values(?,?,?,?)",[nuevo.nombre,nuevo.direccion,nuevo.telefono,nuevo.estatus]);
        return results;
    } catch (error) {
        return {error: "No se puede agregar al personal"}
    }
}

export const actualizarPersonal = async (actualizado:Personal) =>{
    try {
        const [results] = await conexion.query("UPDATE personal SET nombre=?,direccion=?,telefono=?,estatus=? WHERE id=?",[actualizado.nombre,actualizado.direccion,actualizado.telefono,actualizado.estatus,actualizado.id]); 
        return results;
    } catch (error) {
        return {error: "No se puede actualizar el personal"}
    }
}

export const borrarPersonal = async (id:number) =>{
    try {
        const [results] = await conexion.query("DELETE FROM personal WHERE id=?",id);
        return results;
    } catch (error) {
        return {error: "No se puede borrar al personal"};
    }
}