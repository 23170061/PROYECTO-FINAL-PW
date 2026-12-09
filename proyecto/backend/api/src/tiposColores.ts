export interface colores{
    id_color: number,
    nombre: string,
    estatus: number,
}
export type coloresNuevo = Omit<colores,'id_color'>