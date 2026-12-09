export interface Categorias {
    id_categoria: number,
    nombre: string,
    descripcion: string,
    estatus: number
}
export type CategoriasAgregar = Omit<Categorias,'id'>