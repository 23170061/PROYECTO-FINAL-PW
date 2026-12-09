export interface cliente{
    id_cliente: number,
    nombre: string,
    telefono: string,
    correo: string,
    direccion: string,
    estatus: number
}
export type ClienteNuevo = Omit<cliente,'id_cliente'>