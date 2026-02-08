# 🛒 React Shopping Cart

Aplicación moderna de comercio electrónico desarrollada con **React 19** y **Vite**, implementando patrones avanzados de gestión de estado y arquitectura de componentes reutilizables.

## 🎯 Características principales

- **Catálogo de productos** con integración a API externa (FakeStore API)
- **Sistema de filtrado avanzado** por categoría y rango de precio
- **Carrito de compras** con persistencia en localStorage
- **Gestión de estado global** usando Context API y useReducer
- **Interfaz responsive** con animaciones fluidas
- **Custom Hooks** para lógica reutilizable

## 🛠️ Stack tecnológico

- **React 19** - Última versión con mejoras de rendimiento
- **Vite** - Build tool ultrarrápido
- **Context API + useReducer** - Gestión de estado predecible
- **Custom Hooks** - Separación de lógica y presentación
- **CSS Modules** - Estilos modulares y mantenibles

## 🚀 Conceptos React aplicados

Este proyecto pone en práctica conceptos avanzados de React:

- ✅ **useContext** - Compartir estado sin prop drilling
- ✅ **useReducer** - Gestión compleja de estado del carrito
- ✅ **Custom Hooks** - Hooks reutilizables (useCart, useFilters)
- ✅ **Composición de componentes** - Arquitectura modular y escalable
- ✅ **Performance optimization** - Evitar re-renders innecesarios
- ✅ **Separación de responsabilidades** - Lógica aislada de la UI

## 📂 Estructura del proyecto

```
src/
├── components/     # Componentes React
├── context/        # Providers de Context API
├── hooks/          # Custom hooks reutilizables
├── reducers/       # Reducers para gestión de estado
└── assets/         # Recursos estáticos
```

## 💻 Instalación y uso

```bash
# Clonar repositorio
git clone https://github.com/i92jogae/react-shopping-cart.git

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Build para producción
npm run build
```

## 🎨 Funcionalidades del carrito

- Añadir/eliminar productos
- Incrementar cantidad de productos
- Cálculo automático de totales
- Persistencia en localStorage
- Sincronización en tiempo real con el catálogo

## 📱 Demo en vivo

[Ver demo →](https://tu-deploy-url.vercel.app)

## 📝 Aprendizajes

Proyecto desarrollado como parte del aprendizaje continuo en React, enfocado en:
- Patrones de diseño modernos
- Mejores prácticas de React
- Arquitectura escalable de aplicaciones
- Gestión de estado predecible

---

**Desarrollado por Enrique Jordano** | [LinkedIn](https://linkedin.com/in/tu-perfil) | [Portfolio](https://tu-portfolio.com)