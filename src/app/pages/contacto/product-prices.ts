/** Precios unitarios de RocketPizza, en CLP. Los productos no definen tamaños. */
export const PRODUCT_PRICES: Readonly<Record<string, number>> = Object.freeze({
  'Pizza 4 Quesos': 15990,
  'Pizza Hawaiana': 14990,
  'Pizza Margarita': 13490,
  'Pizza Pepperoni': 14990,
  'Pizza Pollo barbecue': 15990,
  'Pizza Vegetariana': 13990,
  'Pizza Napolitana': 13990,
  'Pizza Española': 15990,
  'Pizza Tres Carnes': 16990,
  'Pizza Champiñones': 14990,
  'Chicken Wings': 6990,
  'Palitos de Ajo': 3990,
  'Papas Fritas': 3490,
  'Papas Supremas': 5490,
  'Tenders': 6490,
  'Agua Mineral': 1490,
  'Coca-Cola Normal': 2490,
  'Coca-Cola Zero': 2490,
  'Fanta': 2490,
  'Sprite': 2490,
  'Pepsi': 2490,
  'Pepsi Zero': 2490,
  '7Up': 2490,
  'Bilz': 2490,
  'Pap': 2490,
  'Kem Piña': 2490,
  'Canada Dry Ginger Ale': 2490
});

export const PIZZA_MENU = [
  { nombre: 'Pizza Margarita', categoria: 'Clásica' },
  { nombre: 'Pizza Vegetariana', categoria: 'Clásica' },
  { nombre: 'Pizza Hawaiana', categoria: 'Especial' },
  { nombre: 'Pizza Pepperoni', categoria: 'Especial' },
  { nombre: 'Pizza 4 Quesos', categoria: 'Premium' },
  { nombre: 'Pizza Pollo barbecue', categoria: 'Premium' },
  { nombre: 'Pizza Napolitana', categoria: 'Clásica' },
  { nombre: 'Pizza Española', categoria: 'Especial' },
  { nombre: 'Pizza Tres Carnes', categoria: 'Premium' },
  { nombre: 'Pizza Champiñones', categoria: 'Especial' }
] as const;

export const SIDE_MENU = ['Chicken Wings', 'Palitos de Ajo', 'Papas Fritas', 'Papas Supremas', 'Tenders'] as const;
export const DRINK_MENU = ['Agua Mineral', 'Coca-Cola Normal', 'Coca-Cola Zero', 'Fanta', 'Sprite', 'Pepsi', 'Pepsi Zero', '7Up', 'Bilz', 'Pap', 'Kem Piña', 'Canada Dry Ginger Ale'] as const;

export interface ReceiptLine {
  producto: string;
  cantidad: number;
  precioUnitario: number;
  subtotal: number;
}
export interface OrderReceipt {
  id: string;
  fecha: string;
  lineas: ReceiptLine[];
  total: number;
}
const currency = new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 });
const timestamp = new Intl.DateTimeFormat('es-CL', {
  dateStyle: 'medium', timeStyle: 'short', timeZone: 'America/Santiago', hourCycle: 'h23'
});
export const formatCLP = (value: number): string => currency.format(value);
export const formatOrderDate = (value: string): string => timestamp.format(new Date(value));

/** La cantidad pertenece a la pizza. Cada extra seleccionado corresponde a una unidad. */
export function receiptLines(producto: string, cantidad: number, acompanamiento: string, bebida: string): ReceiptLine[] {
  return [[producto, Number(cantidad)], [acompanamiento, 1], [bebida, 1]]
    .filter(([name, count]) => typeof name === 'string' && PRODUCT_PRICES[name] !== undefined && Number.isFinite(count) && Number(count) > 0)
    .map(([name, count]) => {
      const precioUnitario = PRODUCT_PRICES[String(name)];
      return { producto: String(name), cantidad: Number(count), precioUnitario, subtotal: Math.round(precioUnitario * Number(count)) };
    });
}
export const receiptTotal = (lineas: ReceiptLine[]): number => lineas.reduce((total, linea) => total + linea.subtotal, 0);

/** Guardamos precios y fecha al confirmar: los recibos no cambian al actualizar la carta. */
export function createReceipt(producto: string, cantidad: number, acompanamiento: string, bebida: string): OrderReceipt {
  const lineas = receiptLines(producto, cantidad, acompanamiento, bebida);
  return { id: crypto.randomUUID(), fecha: new Date().toISOString(), lineas, total: receiptTotal(lineas) };
}
