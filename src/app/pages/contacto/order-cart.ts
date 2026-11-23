import { DRINK_MENU, OrderReceipt, PIZZA_MENU, ReceiptLine, SIDE_MENU, receiptLines, receiptTotal } from './product-prices';

export interface OrderSelection {
  producto: string;
  cantidad: number;
  acompanamiento: string;
  bebida: string;
}
export interface CartItem extends OrderSelection {
  id: string;
  lineas: ReceiptLine[];
  total: number;
}
export function validSelection(selection: OrderSelection): boolean {
  return PIZZA_MENU.some(pizza => pizza.nombre === selection.producto)
    && Number.isFinite(selection.cantidad) && selection.cantidad >= 1
    && (!selection.acompanamiento || SIDE_MENU.some(side => side === selection.acompanamiento))
    && (!selection.bebida || DRINK_MENU.some(drink => drink === selection.bebida));
}
// Al editar se conserva el ID: reemplazamos la selección sin duplicarla en el carrito.
export function createCartItem(selection: OrderSelection, id: string = crypto.randomUUID()): CartItem {
  if (!validSelection(selection)) throw new Error('Selección de pedido inválida');
  const lineas = receiptLines(selection.producto, selection.cantidad, selection.acompanamiento, selection.bebida);
  return { ...selection, id, lineas, total: receiptTotal(lineas) };
}
// Agrupa productos con el mismo precio copiando sus líneas, sin mutar las selecciones.
export function cartLines(items: readonly CartItem[]): ReceiptLine[] {
  const grouped = new Map<string, ReceiptLine>();
  for (const item of items) {
    for (const line of item.lineas) {
      // Conserva los importes de cada selección, incluso si la carta cambia después.
      const key = `${line.producto}:${line.precioUnitario}`;
      const previous = grouped.get(key);
      if (previous) { previous.cantidad += line.cantidad; previous.subtotal += line.subtotal; }
      else grouped.set(key, { ...line });
    }
  }
  return [...grouped.values()];
}
export function createCartReceipt(items: readonly CartItem[]): OrderReceipt {
  if (!items.length) throw new Error('El pedido está vacío');
  const lineas = cartLines(items);
  return { id: crypto.randomUUID(), fecha: new Date().toISOString(), lineas, total: receiptTotal(lineas) };
}
