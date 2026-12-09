import mysql from 'mysql2/promise';

const conexion = mysql.createPool({
    host: 'localhost',
    database: 'tiendaropa',
    user: 'root',
    password: '',
    port: 3306,
    decimalNumbers: true
});

export const obtieneVenta = async () =>{
    try {
        const [results] = await conexion.query("SELECT * from ventas");
        return results;
    } catch (error) {
        return {error: "No se pueden obtener las ventas"};
    }
}
export const encuentraVenta = async (id:number) =>{
    try {
        const [results] = await conexion.query('SELECT * FROM ventas WHERE id_venta = ? LIMIT 1',id);
        return results;
    } catch (error) {
        return {error: "No se puede obtener esa venta"}
    }
}
export const guardarVenta = async () => {
    try {
        // PASO 1: sumar lo que hay en el carrito
        const [suma]: any = await conexion.query(
            "SELECT SUM(total) AS total, MAX(id_cliente) AS id_cliente FROM ventaSimple"
        );
        const total = suma[0].total;
        const id_cliente = suma[0].id_cliente;

        if (total === null) {
            return {error: "El carrito está vacío"};
        }

        const [ultimaVenta]: any = await conexion.query("SELECT MAX(id_venta) AS ultimo FROM ventas");
        const siguiente = ultimaVenta[0].ultimo + 1;
        const folio = 'V-' + String(siguiente).padStart(6, '0');

        const [resultado] = await conexion.query("INSERT INTO ventas (folio, id_usuario, id_cliente, subtotal, total) VALUES (?, ?, ?, ?, ?)",[folio, 1, id_cliente, total, total]);

        await conexion.query("DELETE FROM ventaSimple");

        return resultado;
    } catch (error) {
        console.log(error);
        return {error: "No se pudo guardar la venta"};
    }
}