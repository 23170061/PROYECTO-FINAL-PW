export interface Color{
    id_color: number,
    nombre: string,
    estatus: number
}
export type ColorAgregar = Omit<Color,'id'>