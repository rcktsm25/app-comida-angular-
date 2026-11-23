import { createReceipt, formatCLP, formatOrderDate, PRODUCT_PRICES, receiptLines, receiptTotal } from './product-prices';

describe('Precios y recibos de RocketPizza', () => {
  it('multiplica solo las pizzas y suma una unidad de cada extra', () => {
    const lines = receiptLines('Pizza Pepperoni', 2, 'Palitos de Ajo', 'Coca-Cola Zero');
    expect(lines.map(line => line.cantidad)).toEqual([2, 1, 1]);
    expect(lines.map(line => line.subtotal)).toEqual([29980, 3990, 2490]);
    expect(receiptTotal(lines)).toBe(36460);
  });
  it('no cobra extras vacíos', () => {
    expect(receiptTotal(receiptLines('Pizza Margarita', 2, '', ''))).toBe(26980);
    expect(receiptTotal(receiptLines('', 1, '', ''))).toBe(0);
  });
  it('evita importes inválidos en la vista previa de una cantidad incompleta', () => {
    expect(receiptLines('Pizza Margarita', NaN, '', '')).toEqual([]);
    expect(receiptLines('Pizza Margarita', -1, '', '')).toEqual([]);
    expect(receiptLines('Producto desconocido', 1, '', '')).toEqual([]);
  });
  it('conserva fecha, identidad e importes al confirmar', () => {
    const receipt = createReceipt('Pizza Margarita', 2, '', 'Agua Mineral');
    expect(receipt.total).toBe(28470);
    expect(receipt.lineas[0].precioUnitario).toBe(PRODUCT_PRICES['Pizza Margarita']);
    expect(Number.isNaN(Date.parse(receipt.fecha))).toBeFalse();
    expect(receipt.id).toMatch(/^[\da-f-]{36}$/);
    expect(createReceipt('Pizza Margarita', 2, '', '').id).not.toBe(receipt.id);
    // Cambiar la selección no muta el recibo confirmado.
    receiptLines('Pizza 4 Quesos', 10, 'Tenders', 'Sprite');
    expect(receipt.total).toBe(28470);
  });
  it('usa CLP y la zona horaria de Santiago', () => {
    expect(formatCLP(14990)).toBe('$14.990');
    expect(formatOrderDate('2026-11-23T03:30:00.000Z')).toContain('00:30');
  });
});
