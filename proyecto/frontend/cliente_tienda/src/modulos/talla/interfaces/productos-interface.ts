export interface Productos {
    id_producto: number,
    codigo: string,
    nombre: string,
    descripcion: string,
    id_categoria: number,
    id_talla: number,
    id_color: number,
    precio_compra: number,
    precio_venta: number,
    existencia: number,
    estatus: number,
}
export type ProductosAgregar = Omit<Productos,'id'>