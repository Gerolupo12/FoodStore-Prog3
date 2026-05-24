import { CartManager } from '../../../utils/cart';
import type { CartItem } from '../../../types/product';

class CartPage {
    private cart: CartItem[];  // Almacena los items del carrito
    
    // Mapa de emojis (mismo que en home.ts)
    private categoryEmojis: { [key: string]: string } = {
        'Pizzas': '🍕',
        'Hamburguesas': '🍔',
        'Bebidas': '🥤',
        'Postres': '🍰',
        'Empanadas': '🥟',
        'Ensaladas': '🥗',
        'default': '🍽️'
    };
    
    constructor() {
        this.cart = CartManager.getCart();  // Cargamos el carrito
        this.init();  // Inicializamos
    }
    
    private init(): void {
        this.renderCart();  // Dibujamos el carrito
        this.setupEventListeners();  // Configuramos eventos
        
        // Escuchamos cambios en el carrito
        window.addEventListener('cartUpdated', () => {
            this.cart = CartManager.getCart();
            this.renderCart();  // Re-renderizamos cuando hay cambios
        });
    }
    
    private setupEventListeners(): void {
        const clearCartBtn = document.getElementById('clearCartBtn');
        if (clearCartBtn) {
            clearCartBtn.addEventListener('click', () => this.clearCart());
        }
    }
    
    private getCategoryEmoji(categoryName: string): string {
        return this.categoryEmojis[categoryName] || this.categoryEmojis['default'];
    }
    
    private getProductEmoji(product: any): string {
        const categoria = product.categorias[0]?.nombre || '';
        return this.getCategoryEmoji(categoria);
    }
    
    private renderCart(): void {
        const cartContent = document.getElementById('cartContent');
        const emptyCart = document.getElementById('emptyCart');
        const cartSummary = document.getElementById('cartSummary');
        
        if (!cartContent) return;
        
        // Si el carrito está vacío, mostramos mensaje
        if (this.cart.length === 0) {
            cartContent.style.display = 'none';
            if (emptyCart) emptyCart.style.display = 'block';
            if (cartSummary) cartSummary.style.display = 'none';
            return;
        }
        
        // Mostramos el contenido
        cartContent.style.display = 'block';
        if (emptyCart) emptyCart.style.display = 'none';
        if (cartSummary) cartSummary.style.display = 'block';
        
        // Generamos la tabla del carrito
        cartContent.innerHTML = `
            <div class="cart-header">
                <div>Producto</div>
                <div>Precio</div>
                <div>Cantidad</div>
                <div>Subtotal</div>
                <div>Acciones</div>
            </div>
            ${this.cart.map(item => this.renderCartItem(item)).join('')}
        `;
        
        // Calculamos y mostramos el total
        const total = CartManager.getTotal();
        const subtotalElement = document.getElementById('subtotal');
        const totalElement = document.getElementById('total');
        
        if (subtotalElement) subtotalElement.textContent = `$${total.toFixed(2)}`;
        if (totalElement) totalElement.textContent = `$${total.toFixed(2)}`;
        
        // Agregamos eventos a los botones de cada item
        this.cart.forEach(item => {
            const decreaseBtn = document.getElementById(`decrease-${item.product.id}`);
            const increaseBtn = document.getElementById(`increase-${item.product.id}`);
            const quantityInput = document.getElementById(`quantity-${item.product.id}`) as HTMLInputElement;
            const removeBtn = document.getElementById(`remove-${item.product.id}`);
            
            if (decreaseBtn) {
                decreaseBtn.addEventListener('click', () => 
                    this.updateQuantity(item.product.id, item.quantity - 1));
            }
            
            if (increaseBtn) {
                increaseBtn.addEventListener('click', () => 
                    this.updateQuantity(item.product.id, item.quantity + 1));
            }
            
            if (quantityInput) {
                quantityInput.addEventListener('change', (e) => {
                    const newQuantity = parseInt((e.target as HTMLInputElement).value);
                    if (!isNaN(newQuantity) && newQuantity > 0) {
                        this.updateQuantity(item.product.id, newQuantity);
                    }
                });
            }
            
            if (removeBtn) {
                removeBtn.addEventListener('click', () => 
                    this.removeItem(item.product.id));
            }
        });
    }
    
    // Renderiza un item individual del carrito
    private renderCartItem(item: CartItem): string {
        const subtotal = item.product.precio * item.quantity;
        const emoji = this.getProductEmoji(item.product);
        
        return `
            <div class="cart-item" data-id="${item.product.id}">
                <div class="cart-item-info">
                    <div class="cart-item-name">
                        <span style="font-size: 2rem;">${emoji}</span>
                        <div>
                            <strong>${item.product.nombre}</strong>
                            <small>${item.product.descripcion.substring(0, 50)}...</small>
                        </div>
                    </div>
                </div>
                <div class="cart-item-price">$${item.product.precio.toFixed(2)}</div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn" id="decrease-${item.product.id}">➖</button>
                    <input type="number" id="quantity-${item.product.id}" value="${item.quantity}" min="1">
                    <button class="quantity-btn" id="increase-${item.product.id}">➕</button>
                </div>
                <div class="cart-item-subtotal">$${subtotal.toFixed(2)}</div>
                <div class="cart-item-remove">
                    <button class="remove-btn" id="remove-${item.product.id}">🗑️</button>
                </div>
            </div>
        `;
    }
    
    // Actualiza la cantidad de un producto
    private updateQuantity(productId: number, newQuantity: number): void {
        if (newQuantity <= 0) {
            this.removeItem(productId);
        } else {
            CartManager.updateQuantity(productId, newQuantity);
            this.showToast(`✅ Cantidad actualizada`);
        }
    }
    
    // Elimina un producto del carrito
    private removeItem(productId: number): void {
        const product = this.cart.find(item => item.product.id === productId);
        if (product) {
            CartManager.removeProduct(productId);
            this.showToast(`🗑️ ${product.product.nombre} eliminado del carrito`);
        }
    }
    
    // Vacía todo el carrito
    private clearCart(): void {
        if (confirm('¿Estás seguro de que deseas vaciar el carrito?')) {
            CartManager.clearCart();
            this.showToast('🗑️ Carrito vaciado correctamente');
        }
    }
    
    // Muestra notificación
    private showToast(message: string): void {
        const toast = document.getElementById('toast');
        const toastMessage = document.getElementById('toastMessage');
        
        if (toast && toastMessage) {
            toastMessage.textContent = message;
            toast.style.display = 'block';
            
            setTimeout(() => {
                toast.style.display = 'none';
            }, 3000);
        }
    }
}

// Iniciamos la página del carrito
new CartPage();