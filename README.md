# RocketPizza 🍕

Proyecto de pizzería desarrollado con Angular y Bootstrap, con una identidad visual inspirada en salsa de tomate, queso y hornos artesanales.

## Avance — noviembre de 2026

- Interfaz responsive con navbar animada, botón de queso, ilustración de pizza, login inspirado en un horno y asistente visual de ayuda.
- Carta de diez pizzas, acompañamientos y bebidas, incluyendo Pepsi, Pepsi Zero, 7Up, Bilz, Pap, Kem Piña y Canada Dry Ginger Ale. Precios sugeridos centralizados en CLP.
- Carrito con varias selecciones: agregar, editar, quitar y confirmar. Recibo con productos, cantidades, subtotales, total, identificador, fecha y hora de Santiago.
- Historial borrable, valoraciones personales, sugerencias y footer de RocketDev.
- Reproductor de archivos de audio locales con controles de reproducción y volumen; la playlist de YouTube se abre como enlace externo.

Los pedidos, valoraciones y sugerencias se guardan únicamente en el navegador mediante `localStorage`; no se envían al local. El carrito sin confirmar permanece en memoria. El fondo original conserva su configuración: actualmente su proveedor externo devuelve una imagen de acceso restringido.

## Ejecutar

Usar Node.js 22.23.5 o una versión compatible con Angular 22.3.

```bash
npm ci
npm start
```

Abrir `http://localhost:4200`. Para compilar: `npm run build`. Para ejecutar las pruebas de precios y carrito con Chrome instalado:

```bash
npm test -- --watch=false --browsers=ChromeHeadless --include='src/app/pages/contacto/*-*.spec.ts'
```

## Ubicación del código

- `src/app/pages/contacto/product-prices.ts`: catálogo, precios CLP y formato de recibos.
- `src/app/pages/contacto/order-cart.ts`: selecciones, agrupación de líneas y totales.
- `src/app/pages/contacto/contacto.component.*`: pedidos, edición e historial local.
- `src/app/components/`: navbar, ayuda del chef, música y animaciones accesibles.
- `src/styles.css`: paleta y estilos compartidos; conservar intacto el fondo original.

Verificado: compilación, 11 pruebas de precios/carrito y recorrido del pedido en navegador entre 320 y 1440 px. Quedan advertencias de tamaño del bundle y algunos estilos. Próximas mejoras: simplificar el recorrido de compra, optimizar recursos y conectar la persistencia real si el proyecto evoluciona a producción.
