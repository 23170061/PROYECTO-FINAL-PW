import mysql from 'mysql2/promise';
import type { cliente, ClienteNuevo } from '../tiposCliente.js';

const conexion = mysql.createPool({
    host: 'localhost',
    database: 'tiendaropa',
    user: 'root',
    password: '',
    port: 3306
});

export const obtieneClientes = async () =>{
    try {
        const [results] = await conexion.query("SELECT * from clientes");
        return results;
    } catch (error) {
        return {error: "No se pueden obtener los clientes"};
    }
}
export const encuentraCliente = async (id:number) =>{
    try {
        const [results] = await conexion.query('SELECT * FROM clientes WHERE id_cliente = ? LIMIT 1',id);
        return results;
    } catch (error) {
        return {error: "No se puede obtener ese cliente"}
    }
}
export const agregarCliente = async (nuevo: ClienteNuevo) =>{
    try {
        const [results] = await conexion.query("INSERT INTO clientes(nombre,telefono,correo,direccion,estatus) values(?,?,?,?,?)",[nuevo.nombre,nuevo.telefono,nuevo.correo,nuevo.direccion,nuevo.estatus]);
        return results;
    } catch (error) {
        return {error: "No se puede agregar el cliente"}
    }
}

export const actualizarCliente = async (actualizado:cliente) =>{
    try {
        const [results] = await conexion.query("UPDATE clientes SET nombre=?,telefono=?,correo=?,direccion=?,estatus=? WHERE id_cliente=?",[actualizado.nombre,actualizado.telefono,actualizado.correo,actualizado.direccion,actualizado.estatus,actualizado.id_cliente]); 
        return results;
    } catch (error) {
        return {error: "No se puede actualizar el cliente"}
    }
}

export const borrarCliente = async (id:number) =>{
    try {
        const [results] = await conexion.query("DELETE FROM clientes WHERE id_cliente=?",id);
        return results;
    } catch (error) {
        return {error: "No se puede borrar el cliente"};
    }
}