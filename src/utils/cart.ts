// Importamos los tipos necesarios
import type { CartItem, Product } from '../types/product';

// Clave que usaremos en localStorage para guardar el carrito
const CART_KEY = 'food_store_cart';

// Clase con métodos estáticos (no necesitan instanciarse)
export class CartManager {
    
    // Obtener el carrito actual desde localStorage
    static getCart(): CartItem[] {
        const cartJson = localStorage.getItem(CART_KEY);
        // Si existe, lo parseamos de JSON a objeto, si no, array vacío
        return cartJson ? JSON.parse(cartJson) : [];
    }
    
    // Guardar el carrito en localStorage
    static saveCart(cart: CartItem[]): void {
        localStorage.setItem(CART_KEY, JSON.stringify(cart));
        // Disparamos un evento personalizado para notificar cambios
        window.dispatchEvent(new CustomEvent('cartUpdated', { detail: { cart } }));
    }
    
    // Agregar un producto al carrito
    static addProduct(product: Product, quantity: number = 1): CartItem[] {
        // Obtenemos el carrito actual
        const cart = this.getCart();
        // Buscamos si el producto ya existe en el carrito
        const existingItem = cart.find(item => item.product.id === product.id);
        
        // Si ya existe, aumentamos la cantidad
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            // Si no existe, lo agregamos como nuevo item
            cart.push({ product, quantity });
        }
        
        // Guardamos el carrito actualizado
        this.saveCart(cart);
        return cart;
    }
    
    // Eliminar un producto del carrito
    static removeProduct(productId: number): CartItem[] {
        const cart = this.getCart();
        // Filtramos: mantenemos todos los productos cuyo id sea diferente al que queremos eliminar
        const filteredCart = cart.filter(item => item.product.id !== productId);
        this.saveCart(filteredCart);
        return filteredCart;
    }
    
    // Actualizar la cantidad de un producto
    static updateQuantity(productId: number, quantity: number): CartItem[] {
        // Si la cantidad es 0 o negativa, eliminamos el producto
        if (quantity <= 0) {
            return this.removeProduct(productId);
        }
        
        const cart = this.getCart();
        const item = cart.find(item => item.product.id === productId);
        
        if (item) {
            item.quantity = quantity; // Actualizamos la cantidad
            this.saveCart(cart);
        }
        
        return cart;
    }
    
    // Vaciar completamente el carrito
    static clearCart(): void {
        localStorage.removeItem(CART_KEY); // Eliminamos la clave de localStorage
        // Notificamos que el carrito está vacío
        window.dispatchEvent(new CustomEvent('cartUpdated', { detail: { cart: [] } }));
    }
    
    // Calcular el total de la compra
    static getTotal(): number {
        const cart = this.getCart();
        // reduce() suma todos los subtotales (precio * cantidad)
        return cart.reduce((total, item) => total + (item.product.precio * item.quantity), 0);
    }
    
    // Contar la cantidad total de items (sumando cantidades)
    static getItemCount(): number {
        const cart = this.getCart();
        // reduce() suma todas las cantidades
        return cart.reduce((count, item) => count + item.quantity, 0);
    }
}