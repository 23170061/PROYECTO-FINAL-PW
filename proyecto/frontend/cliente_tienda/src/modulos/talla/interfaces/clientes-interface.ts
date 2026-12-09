export interface Clientes {
    id_cliente: number,
    nombre: string,
    telefono: string,
    correo: string,
    direccion: string,
    estatus: number,
}
export type ClientesAgregar = Omit<Clientes, 'id_cliente'>