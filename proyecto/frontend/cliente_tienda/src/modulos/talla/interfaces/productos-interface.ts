export interface Productos {
    id_producto: number,
    nombre: string,
    descripcion: string,
    existencia: number,
    estatus: number,
}
export type ProductosAgregar = Omit<Productos,'id'>