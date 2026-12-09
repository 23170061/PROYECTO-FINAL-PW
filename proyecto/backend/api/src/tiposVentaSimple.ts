export interface ventaSimple{
    id_ventasimple: number,
    id_producto: number,
    cantidad: number,
    total: number,
    id_cliente: number
}
export type VentaSimpleNueva = Omit<ventaSimple,'id_ventasimple'>