import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [CommonModule, FormsModule], // Importamos FormsModule para poder usar ngModel en los formularios HTML
  templateUrl: './contacto.component.html',
  styleUrl: './contacto.component.css'
})
export class ContactoComponent implements OnInit {
  // Variables que almacenarán temporalmente los datos que el usuario escribe en el formulario
  nombre: string = '';
  email: string = '';
  producto: string = '';
  cantidad: number = 1;
  bebida: string = '';
  acompanamiento: string = '';

  // Arreglo (lista) donde guardaremos todos los pedidos que se vayan registrando
  pedidos: any[] = [];

  // ngOnInit es una función especial de Angular que se ejecuta automáticamente apenas carga esta página
  ngOnInit() {
    // Intentamos recuperar los pedidos que hayamos guardado previamente en la memoria del navegador (localStorage)
    const datosGuardados = localStorage.getItem('pedidos_comida');
    if (datosGuardados) {
      // Si existen datos guardados, los convertimos de texto plano a un arreglo real y los asignamos a nuestra lista
      this.pedidos = JSON.parse(datosGuardados);
    }
  }

  // Función que se ejecuta cuando el usuario presiona el botón "Realiza tu Pedido" (evento ngSubmit)
  enviar(form: NgForm) {
    // Primero verificamos que el formulario sea válido (que no falten datos obligatorios según las reglas de HTML)
    if (form.valid) {
      // Creamos un objeto 'nuevoPedido' reuniendo toda la información actual de las variables
      const nuevoPedido = {
        nombre: this.nombre,
        email: this.email,
        producto: this.producto,
        cantidad: this.cantidad,
        bebida: this.bebida,
        acompanamiento: this.acompanamiento
      };
      
      // Agregamos este nuevo pedido a nuestra lista visual de pedidos
      this.pedidos.push(nuevoPedido);
      
      // Guardamos la lista actualizada en el localStorage para que los pedidos no se borren si recargamos la página
      localStorage.setItem('pedidos_comida', JSON.stringify(this.pedidos));

      // Finalmente, limpiamos el formulario para que quede en blanco para el próximo cliente
      form.resetForm();
      
      // Restauramos manualmente los valores por defecto de cantidad y los menús desplegables
      this.cantidad = 1; 
      this.bebida = '';
      this.acompanamiento = '';
    }
  }
}