export interface Talla{
    id_talla: number,
    nombre: string,
    estatus: number
}
export type TallaAgregar = Omit<Talla,'id'>