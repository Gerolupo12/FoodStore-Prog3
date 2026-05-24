import { PRODUCTS, getCategories } from '../../../data/data';
import { CartManager } from '../../../utils/cart';
import type { Product } from '../../../types/product';
import type { ICategory } from '../../../types/categoria';

// Clase que maneja toda la lógica del catálogo
class CatalogManager {
    private products: Product[];      
    private categories: ICategory[];  
    private currentCategory: string = 'Todas';  
    private searchTerm: string = '';   
    
    // Mapa de emojis por categoría
    private categoryEmojis: { [key: string]: string } = {
        'Pizzas': '🍕',
        'Hamburguesas': '🍔',
        'Bebidas': '🥤',
        'Postres': '🍰',
        'Empanadas': '🥟',
        'Ensaladas': '🥗',
        'default': '🍽️'
    };
    
    // Constructor: se ejecuta automáticamente al crear una instancia
    constructor() {
        // Filtramos solo productos activos (no eliminados, disponibles y con stock)
        this.products = PRODUCTS.filter(p => !p.eliminado && p.disponible && p.stock > 0);
        this.categories = getCategories();  // Obtenemos categorías activas
        this.init();  // Inicializamos la página
    }
    
    // Método de inicialización
    private init(): void {
        this.renderCategories();     
        this.renderProducts();        
        this.setupEventListeners();  
        this.updateCartCount();       
        
        // Escuchamos cambios en el carrito para actualizar el contador
        window.addEventListener('cartUpdated', () => this.updateCartCount());
    }
    
    // Configura los event listeners (escuchadores de eventos)
    private setupEventListeners(): void {
        const searchInput = document.getElementById('searchInput') as HTMLInputElement;
        // Evento 'input' se dispara cada vez que el usuario escribe
        searchInput.addEventListener('input', (e) => {
            this.searchTerm = (e.target as HTMLInputElement).value.toLowerCase();
            this.renderProducts();  // Re-renderiza productos con el filtro
        });
    }
    
    // Dibuja los botones de categorías
    private renderCategories(): void {
        const container = document.getElementById('categoriesList');
        if (!container) return;  // Si no encuentra el contenedor, sale
        
        // Creamos array con "Todas" + nombres de categorías
        const categoriesList = ['Todas', ...this.categories.map(c => c.nombre)];
        
        // Generamos HTML para cada categoría
        container.innerHTML = categoriesList.map(cat => {
            return `
                <button class="category-btn ${this.currentCategory === cat ? 'active' : ''}" 
                        data-category="${cat}">
                     ${cat}
                </button>
            `;
        }).join('');  // join('') convierte el array en un solo string
        
        // Agregamos event listeners a cada botón
        document.querySelectorAll('.category-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const category = (e.target as HTMLButtonElement).dataset.category;
                if (category) {
                    this.currentCategory = category;  // Actualizamos categoría actual
                    this.renderCategories();          // Re-renderiza categorías
                    this.renderProducts();            // Re-renderiza productos
                }
            });
        });
    }
    
    // Obtiene el emoji correspondiente a una categoría
    private getCategoryEmoji(categoryName: string): string {
        return this.categoryEmojis[categoryName] || this.categoryEmojis['default'];
    }
    
    // Obtiene el emoji para un producto
    private getProductEmoji(product: Product): string {
        const categoria = product.categorias[0]?.nombre || '';
        return this.getCategoryEmoji(categoria);
    }
    
    // Filtra productos según categoría y búsqueda
    private filterProducts(): Product[] {
        let filtered = [...this.products];  // Copia del array original
        
        // Filtro por categoría
        if (this.currentCategory !== 'Todas') {
            filtered = filtered.filter(product => 
                product.categorias.some(cat => cat.nombre === this.currentCategory)
            );
        }
        
        // Filtro por búsqueda
        if (this.searchTerm) {
            filtered = filtered.filter(product => 
                product.nombre.toLowerCase().includes(this.searchTerm)
            );
        }
        
        return filtered;
    }
    
    // Dibuja los productos en el grid
    private renderProducts(): void {
        const container = document.getElementById('productsContainer');
        const noResults = document.getElementById('noResults');
        
        if (!container) return;
        
        const filteredProducts = this.filterProducts();
        
        // Si no hay productos, mostramos mensaje
        if (filteredProducts.length === 0) {
            container.style.display = 'none';
            if (noResults) noResults.style.display = 'block';
            return;
        }
        
        // Mostramos productos
        container.style.display = 'grid';
        if (noResults) noResults.style.display = 'none';
        
        // Generamos HTML para cada producto
        container.innerHTML = filteredProducts.map(product => {
            const emoji = this.getProductEmoji(product);
            const stockStatus = product.stock > 0 ? `Stock: ${product.stock}` : '❌ Sin stock';
            const disponibilidad = product.disponible && product.stock > 0;
            
            return `
                <div class="product-card">
                    <div class="product-emoji">
                        ${emoji}
                    </div>
                    <div class="product-info">
                        <h3>${product.nombre}</h3>
                        <p class="product-description">${product.descripcion}</p>
                        <div class="product-category">
                            ${product.categorias.map(cat => 
                                `<span class="category-tag">${cat.nombre}</span>`
                            ).join('')}
                        </div>
                        <div class="product-footer">
                            <span class="product-price"> $${product.precio.toFixed(2)}</span>
                            <span class="product-stock">${stockStatus}</span>
                            ${disponibilidad ? 
                                `<button class="add-to-cart-btn" data-id="${product.id}">
                                    Agregar al Carrito
                                </button>` :
                                `<button class="add-to-cart-btn disabled" disabled>
                                    ❌ No disponible
                                </button>`
                            }
                        </div>
                    </div>
                </div>
            `;
        }).join('');
        
        // Agregamos eventos a los botones "Agregar al carrito"
        document.querySelectorAll('.add-to-cart-btn:not(.disabled)').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const productId = parseInt((e.target as HTMLButtonElement).dataset.id!);
                this.addToCart(productId);
            });
        });
    }
    
    // Agrega un producto al carrito
    private addToCart(productId: number): void {
        const product = this.products.find(p => p.id === productId);
        if (product && product.stock > 0) {
            CartManager.addProduct(product, 1);
            this.showToast(`✅ ${product.nombre} agregado al carrito!`);
            this.updateCartCount();
        }
    }
    
    // Actualiza el contador del carrito en el header
    private updateCartCount(): void {
        const count = CartManager.getItemCount();
        const cartCountElement = document.getElementById('cartCount');
        if (cartCountElement) {
            cartCountElement.textContent = count.toString();
        }
    }
    
    // Muestra una notificación temporal
    private showToast(message: string): void {
        const toast = document.getElementById('toast');
        const toastMessage = document.getElementById('toastMessage');
        
        if (toast && toastMessage) {
            toastMessage.textContent = message;
            toast.style.display = 'block';
            
            // Desaparece después de 3 segundos
            setTimeout(() => {
                toast.style.display = 'none';
            }, 3000);
        }
    }
}

// Creamos una instancia de la clase (esto inicia la aplicación)
new CatalogManager();