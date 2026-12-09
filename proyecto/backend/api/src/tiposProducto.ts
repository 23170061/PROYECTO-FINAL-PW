export interface producto{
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
    fecha_registro?: string
}
export type ProductosNuevo = Omit<producto,'id_producto' | 'fecha_registro'>