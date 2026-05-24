# 🍔 Food Store - Aplicación de Carrito de Compras

## 📝 Descripción del Proyecto

Food Store es una aplicación frontend de comercio electrónico desarrollada como parte del primer parcial de Programación III. La aplicación permite a los usuarios explorar un catálogo de productos gastronómicos, buscar y filtrar productos por categoría, y gestionar un carrito de compras con persistencia en localStorage.

### 🎯 Funcionalidades Implementadas

- **✅ Catálogo de productos**: Visualización de todos los productos disponibles con información detallada (nombre, precio, descripción, stock)
- **✅ Búsqueda por nombre**: Filtro en tiempo real para encontrar productos rápidamente
- **✅ Filtrado por categoría**: Selección de productos por tipo (Pizzas, Hamburguesas, Bebidas, Postres, Empanadas, Ensaladas)
- **✅ Carrito de compras**: 
  - Agregar productos desde el catálogo
  - Actualizar cantidades
  - Eliminar productos individualmente
  - Vaciar carrito completo
  - Persistencia de datos con localStorage
- **✅ Cálculo de totales**: Visualización del subtotal y total de la compra
- **✅ Notificaciones visuales**: Sistema de toast notifications para feedback de acciones
- **✅ Diseño responsive**: Adaptable a dispositivos móviles y desktop

### 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura semántica de las páginas
- **CSS3**: Estilos y diseño responsive
- **TypeScript**: Tipado estático y mejores prácticas de programación
- **JavaScript**: Lógica de la aplicación
- **Vite**: Bundler y servidor de desarrollo
- **localStorage**: Persistencia de datos del carrito

## 📋 Requisitos Previos

Antes de ejecutar el proyecto, asegúrate de tener instalado:

- **Node.js** (versión 14 o superior)
- **npm** (Node Package Manager) o **pnpm** (recomendado)

Para verificar las versiones instaladas:

```
node --version
npm --version
```
# Instrucciones para Ejecutar el Proyecto
## 1. Clonar o Descargar el Proyecto
Si tienes el proyecto en un archivo ZIP, descomprímelo en la ubicación deseada.

## 2. Instalar Dependencias
Abre una terminal en la carpeta raíz del proyecto y ejecuta:
### Usando npm
```
npm install
```
### Usando pnpm (recomendado según el repo base)
```
pnpm install
```
## 3. Levantar el Servidor de Desarrollo
###  Usando npm
```
npm run dev
```
### Usando pnpm
```
pnpm dev
```
## 4. Acceder a la Aplicación
Una vez que el servidor esté corriendo, verás un mensaje similar a:

VITE v4.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose

Abre tu navegador y navega a: http://localhost:5173/

- `FoodStore/`
  - `src/`
    - `data/` 
      - `data.ts` # Datos de productos y categorías
    - `pages/`
        - `store/`
          - `cart/`
            - `cart.html` # Página del carrito
            - `cart.ts` # Lógica del carrito
          - `home/`
              - `home.html` # Página del catálogo
              - `home.ts` # Lógica del catálogo
    - `styles/` 
        - `main.css` # Estilos globales
          
    - `types/` 
        - `categoria.ts` # Interfaz de Categoría
        - `product.ts` # Interfaz de Producto
    - `utils/` 
        - `cart.ts` # Lógica del carrito (localStorage)

  - `index.html`  # Página de bienvenida
  - `package.json`  # Dependencias y scripts
  - `vite.config.ts`  # Configuración de Vite
  - `README.md` # Este archivo


## Enlace del video
[Explicacion del codigo](https://youtu.be/uwJWTTVw604)