import { cartLines, createCartItem, createCartReceipt, validSelection } from './order-cart';
import { DRINK_MENU, PIZZA_MENU, PRODUCT_PRICES, SIDE_MENU } from './product-prices';

describe('Carrito de varias selecciones', () => {
  const first = { producto: 'Pizza Pepperoni', cantidad: 2, acompanamiento: 'Palitos de Ajo', bebida: 'Pepsi' };
  const second = { producto: 'Pizza Napolitana', cantidad: 1, acompanamiento: '', bebida: 'Bilz' };
  it('suma todas las pizzas y un extra por selección', () => {
    const receipt = createCartReceipt([createCartItem(first), createCartItem(second)]);
    expect(receipt.total).toBe(52940);
    expect(receipt.lineas.length).toBe(5);
    expect(receipt.lineas.find(line => line.producto === 'Palitos de Ajo')?.cantidad).toBe(1);
  });
  it('agrupa el mismo producto sin perder cantidades ni modificar selecciones', () => {
    const a = createCartItem(first), b = createCartItem(first);
    const lines = cartLines([a, b]);
    expect(lines.find(line => line.producto === 'Pizza Pepperoni')?.cantidad).toBe(4);
    expect(lines.find(line => line.producto === 'Pepsi')?.subtotal).toBe(4980);
    expect(a.lineas[0].cantidad).toBe(2);
  });
  it('permite reemplazar una selección manteniendo su identidad', () => {
    const original = createCartItem(first);
    const edited = createCartItem({ producto: 'Pizza Tres Carnes', cantidad: 1, acompanamiento: 'Tenders', bebida: 'Pepsi Zero' }, original.id);
    expect(edited.id).toBe(original.id);
    expect(createCartReceipt([edited, createCartItem(second)]).total).toBe(42450);
    expect(original.producto).toBe('Pizza Pepperoni');
  });
  it('no crea pedidos vacíos ni selecciones con productos desconocidos', () => {
    expect(() => createCartReceipt([])).toThrow();
    expect(validSelection({ ...first, cantidad: 0 })).toBeFalse();
    expect(validSelection({ ...first, cantidad: NaN })).toBeFalse();
    expect(() => createCartItem({ ...first, bebida: 'Bebida inexistente' })).toThrow();
  });
  it('el recibo mantiene una copia independiente de los importes', () => {
    const item = createCartItem(first);
    const receipt = createCartReceipt([item]);
    item.lineas[0].subtotal = 1;
    expect(receipt.total).toBe(36460);
    expect(receipt.lineas[0].subtotal).toBe(29980);
  });
  it('todas las pizzas y extras de la carta tienen un precio válido', () => {
    for (const name of [...PIZZA_MENU.map(pizza => pizza.nombre), ...SIDE_MENU, ...DRINK_MENU]) {
      expect(Number.isInteger(PRODUCT_PRICES[name]) && PRODUCT_PRICES[name] > 0).toBeTrue();
    }
  });
});
