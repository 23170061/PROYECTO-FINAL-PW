export interface talla{
    id_talla: number,
    nombre: string,
    estatus: number,

}
export type TallaNueva = Omit<talla,'id_talla'>