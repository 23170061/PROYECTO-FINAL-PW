export interface categorias{
    id_categoria: number,
    nombre: string,
    descripcion: string,
    estatus: number
}
export type CategoriaNueva = Omit<categorias,'id_categoria'>