// Importamos la interfaz ICategory desde otro archivo
import type { ICategory } from './categoria';

// Exportamos la interfaz Product para que pueda ser usada en otros archivos
export interface Product {
    id: number;
    eliminado: boolean;
    createdAt: string;
    nombre: string;
    precio: number;
    descripcion: string;
    stock: number;
    imagen: string;
    disponible: boolean;
    categorias: ICategory[];
}

// Exportamos la interfaz CartItem para el carrito de compras
export interface CartItem {
    product: Product;
    quantity: number;
}