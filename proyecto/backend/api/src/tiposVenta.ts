export interface Venta{
    id_venta: number,
    folio: string,
    id_usuario: number,
    id_cliente: number,
    fecha: string,
    subtotal: number,
    descuento: number,
    total: number,
    metodo_pago: string,
    estatus: string
}