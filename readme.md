Descripción del Proyecto
Este proyecto es una landing page responsiva para una empresa de viajes y aventuras llamada "Pruebaa ÁVORIS". La página muestra destinos turísticos con filtros interactivos, carrusel hero y cards de productos con desglose de precios.

Decisiones Técnicas
Frameworks y Librerías Utilizadas
Bootstrap 5.3.2
Razón: Proporciona un sistema de grid robusto, componentes preconstruidos y responsividad

Componentes utilizados:

Sistema de grid para layout responsivo

Navbar con toggle para móviles

Carrusel (Carousel) para la sección hero

Accordion para los filtros del sidebar

Tooltips para información adicional

Metodología CSS
SCSS Modular
Estructura organizada en componentes siguiendo el principio de responsabilidad única:

BEM (Block Element Modifier)
Ejemplo: .card__image--special, .filter__item--active

Beneficio: Código mantenible y escalable

Arquitectura del Proyecto
Separación de Responsabilidades
HTML: Estructura semántica

SCSS: Estilos modulares y mantenibles

JavaScript Vanilla: Interactividad específica

Variables SCSS para colores

Sistema de componentes reutilizables

Instalación y Visualización Local
Prerrequisitos
Navegador web moderno

Pasos para Visualizar
Descargar el proyecto

Abrir en navegador
Doble click en index.html

Funcionalidades Implementadas
Navegación Responsiva

Menú colapsable en móviles

Indicador visual de página activa

Carrusel Hero Interactivo

Controles personalizados

Acordeón colapsable

Tooltips informativos

Diseño mobile-first

Cards de Productos

Grid responsivo (3→2→1 columnas)

Badges de categoría

Modal de desglose de precios

Botones de acción

Sistema de apertura/cierre

Cierre al hacer click fuera

Estados de hover 

Breakpoints Responsive
1200px: Ajuste de grid

1024px: 3→2 columnas en cards

768px: Menu móvil, sidebar flotante

480px: Single column, ajustes finos

Consideraciones para la Evaluación
Puntos Fuertes
Código modular y mantenible

Responsive design sólido

Accesibilidad básica implementada

Performance optimizada (CSS minificado)

Consistencia visual en todos los componentes

Dependencias Externas
Bootstrap CSS/JS: CDN (sin descarga local)

Google Fonts: CDN

Sin jQuery: Uso de JavaScript vanilla moderno