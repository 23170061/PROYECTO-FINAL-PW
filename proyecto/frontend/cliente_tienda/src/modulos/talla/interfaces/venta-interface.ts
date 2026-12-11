export interface ventaSimple {
    id_ventasimple: number,
    id_producto: number,
    cantidad: number,
    total: number,
    id_cliente: number,
    nombre?: string
}
export type ventaSimpleNueva = Omit<ventaSimple, 'id_ventasimple' | 'nombre'>