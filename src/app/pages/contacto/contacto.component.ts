import { PRODUCT_PRICES, PIZZA_MENU, SIDE_MENU, DRINK_MENU, formatCLP, formatOrderDate, receiptLines, receiptTotal } from './product-prices';
import { CartItem, OrderSelection, cartLines, createCartItem, createCartReceipt, validSelection } from './order-cart';
import { PresentationMotionDirective } from '../../components/presentation-motion.directive';
import { Component, OnInit, ElementRef, ViewChild, Injector, inject, afterNextRender } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { OrderMusicComponent } from '../../components/order-music/order-music.component';

@Component({
  selector: 'app-contacto', standalone: true,
  imports: [CommonModule, FormsModule, OrderMusicComponent, PresentationMotionDirective],
  templateUrl: './contacto.component.html', styleUrl: './contacto.component.css'
})
export class ContactoComponent implements OnInit {
  private readonly injector = inject(Injector);
  @ViewChild('historialEstado') private historialEstado?: ElementRef<HTMLElement>;
  @ViewChild('menuTitle') private menuTitle?: ElementRef<HTMLElement>;
  @ViewChild('cartTitle') private cartTitle?: ElementRef<HTMLElement>;
  @ViewChild('editorTitle') private editorTitle?: ElementRef<HTMLElement>;
  readonly precios = PRODUCT_PRICES;
  readonly pizzas = PIZZA_MENU;
  readonly acompanamientos = ['', ...SIDE_MENU];
  readonly bebidas = ['', ...DRINK_MENU];
  readonly categorias = ['Todas', 'Clásica', 'Especial', 'Premium'];
  readonly estrellas = [1, 2, 3, 4, 5];
  readonly clp = formatCLP;
  readonly fechaPedido = formatOrderDate;
  readonly recomendaciones = [
    { nombre: 'Pizza Margarita', motivo: 'Para empezar por una clásica.' },
    { nombre: 'Pizza Champiñones', motivo: 'Una alternativa para variar tu elección.' },
    { nombre: 'Pizza Tres Carnes', motivo: 'Si buscas una opción de la carta premium.' }
  ];
  nombre = '';
  email = '';
  producto = '';
  cantidad = 1;
  bebida = '';
  acompanamiento = '';
  categoria = 'Todas';
  carrito: CartItem[] = [];
  editandoId: string | null = null;
  pedidos: any[] = [];
  confirmarBorrado = false;
  mensajeHistorial = '';
  mensajeCarrito = '';
  valoraciones: Record<string, number> = {};
  mensajeValoracion = '';
  sugerencia = '';
  temaSugerencia = 'Carta';
  mensajeSugerencia = '';
  sugerencias: { id: string; tema: string; texto: string; fecha: string }[] = [];

  get pizzasVisibles() { return this.pizzas.filter(pizza => this.categoria === 'Todas' || pizza.categoria === this.categoria); }
  get borrador(): OrderSelection { return { producto: this.producto, cantidad: Number(this.cantidad), acompanamiento: this.acompanamiento, bebida: this.bebida }; }
  get borradorValido() { return validSelection(this.borrador); }
  get totalBorrador() { return receiptTotal(receiptLines(this.producto, Number(this.cantidad), this.acompanamiento, this.bebida)); }
  get lineasActuales() { return cartLines(this.carrito); }
  get totalActual() { return receiptTotal(this.lineasActuales); }
  get cantidadPizzas() { return this.carrito.reduce((sum, item) => sum + item.cantidad, 0); }

  // Persistencia local: conserva pedidos antiguos y no publica valoraciones ni sugerencias.
  ngOnInit(): void {
    try { const saved = JSON.parse(localStorage.getItem('pedidos_comida') || '[]'); if (Array.isArray(saved)) this.pedidos = saved; }
    catch { this.mensajeHistorial = 'No se pudo leer el historial guardado.'; }
    try {
      const ratings = JSON.parse(localStorage.getItem('rocketpizza_valoraciones') || '{}');
      if (ratings && typeof ratings === 'object') for (const pizza of this.pizzas) {
        const value = ratings[pizza.nombre];
        if (Number.isInteger(value) && value >= 1 && value <= 5) this.valoraciones[pizza.nombre] = value;
      }
      const ideas = JSON.parse(localStorage.getItem('rocketpizza_sugerencias') || '[]');
      if (Array.isArray(ideas)) this.sugerencias = ideas.filter(idea => idea && typeof idea.texto === 'string' && typeof idea.tema === 'string');
    } catch { /* Los comentarios corruptos no impiden preparar un pedido. */ }
  }

  private enfocar(element?: ElementRef<HTMLElement>): void {
    afterNextRender(() => {
      element?.nativeElement.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      element?.nativeElement.focus({ preventScroll: true });
    }, { injector: this.injector });
  }
  verMenu(): void { this.categoria = 'Todas'; this.enfocar(this.menuTitle); }
  seleccionarPizza(nombre: string): void { this.producto = nombre; this.mensajeCarrito = ''; this.enfocar(this.editorTitle); }
  ajustarCantidad(delta: number): void {
    const actual = Number(this.cantidad);
    this.cantidad = Math.max(1, (Number.isFinite(actual) ? actual : 0) + delta);
  }
  private limpiarBorrador(): void {
    this.producto = ''; this.cantidad = 1; this.acompanamiento = ''; this.bebida = ''; this.editandoId = null;
  }
  agregarAlPedido(): void {
    if (!this.borradorValido) return;
    const item = createCartItem(this.borrador, this.editandoId ?? undefined);
    const editing = this.editandoId !== null;
    this.carrito = editing ? this.carrito.map(current => current.id === this.editandoId ? item : current) : [...this.carrito, item];
    this.mensajeCarrito = editing ? 'Cambios guardados en tu pedido.' : `${this.producto} agregada al pedido.`;
    this.limpiarBorrador();
    this.enfocar(this.cartTitle);
  }
  // Editamos un borrador independiente; cancelar deja intacto el producto del carrito.
  editarProducto(item: CartItem): void {
    this.editandoId = item.id;
    this.producto = item.producto; this.cantidad = item.cantidad; this.acompanamiento = item.acompanamiento; this.bebida = item.bebida;
    this.mensajeCarrito = 'Editando una selección. Guarda los cambios o cancela para conservarla.';
    this.enfocar(this.editorTitle);
  }
  cancelarEdicion(): void { this.limpiarBorrador(); this.mensajeCarrito = 'Selección descartada. El carrito conserva sus productos.'; }
  quitarProducto(id: string): void {
    this.carrito = this.carrito.filter(item => item.id !== id);
    if (this.editandoId === id) this.limpiarBorrador();
    this.mensajeCarrito = 'Producto quitado del pedido.';
  }
  enviar(form: NgForm): void {
    // Una selección pendiente debe agregarse o descartarse antes de confirmar el conjunto.
    if (!form.valid || !this.carrito.length || this.producto) return;
    const nuevoPedido = { nombre: this.nombre, email: this.email, items: this.carrito.map(item => ({ ...item, lineas: item.lineas.map(line => ({ ...line })) })), recibo: createCartReceipt(this.carrito) };
    // Guardar primero evita perder el carrito si el navegador rechaza la escritura.
    try { localStorage.setItem('pedidos_comida', JSON.stringify([...this.pedidos, nuevoPedido])); }
    catch { this.mensajeCarrito = 'No se pudo guardar el pedido. Tus productos siguen en el carrito.'; return; }
    this.pedidos = [...this.pedidos, nuevoPedido];
    this.carrito = []; this.limpiarBorrador(); form.resetForm();
    this.mensajeHistorial = ''; this.mensajeCarrito = 'Pedido registrado. Ya puedes revisar tu recibo al final de la página.';
  }
  borrarHistorial(): void {
    try { localStorage.removeItem('pedidos_comida'); this.pedidos = []; this.confirmarBorrado = false; this.mensajeHistorial = 'Historial borrado. Tu pedido en preparación se conserva.'; }
    catch { this.mensajeHistorial = 'No se pudo borrar el historial. Inténtalo de nuevo.'; }
    afterNextRender(() => this.historialEstado?.nativeElement.focus(), { injector: this.injector });
  }
  valorarPizza(nombre: string, valor: number): void {
    if (!this.pizzas.some(pizza => pizza.nombre === nombre) || !Number.isInteger(valor) || valor < 1 || valor > 5) return;
    const updated = { ...this.valoraciones, [nombre]: valor };
    try { localStorage.setItem('rocketpizza_valoraciones', JSON.stringify(updated)); this.valoraciones = updated; this.mensajeValoracion = `Tu valoración de ${nombre}: ${valor} de 5. Guardada en este navegador.`; }
    catch { this.mensajeValoracion = 'No se pudo guardar la valoración.'; }
  }
  guardarSugerencia(form: NgForm): void {
    if (!form.valid || this.sugerencia.trim().length < 10) return;
    const idea = { id: crypto.randomUUID(), tema: this.temaSugerencia, texto: this.sugerencia.trim(), fecha: new Date().toISOString() };
    try { localStorage.setItem('rocketpizza_sugerencias', JSON.stringify([...this.sugerencias, idea])); this.sugerencias = [...this.sugerencias, idea]; form.resetForm({ tema: 'Carta', sugerencia: '' }); this.temaSugerencia = 'Carta'; this.sugerencia = ''; this.mensajeSugerencia = 'Idea guardada en este navegador. No se ha enviado al local.'; }
    catch { this.mensajeSugerencia = 'No se pudo guardar tu idea. El texto se conserva para volver a intentarlo.'; }
  }
}
