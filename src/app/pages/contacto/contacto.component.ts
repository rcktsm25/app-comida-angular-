import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contacto.component.html',
  styleUrl: './contacto.component.css'
})
export class ContactoComponent implements OnInit {
  nombre: string = '';
  email: string = '';
  producto: string = '';
  cantidad: number = 1;
  
  // Nuevas variables para bebida y sides
  bebida: string = '';
  acompanamiento: string = '';

  pedidos: any[] = [];

  ngOnInit() {
    const datosGuardados = localStorage.getItem('pedidos_comida');
    if (datosGuardados) {
      this.pedidos = JSON.parse(datosGuardados);
    }
  }

  enviar(form: NgForm) {
    if (form.valid) {
      const nuevoPedido = {
        nombre: this.nombre,
        email: this.email,
        producto: this.producto,
        cantidad: this.cantidad,
        bebida: this.bebida,
        acompanamiento: this.acompanamiento
      };
      
      this.pedidos.push(nuevoPedido);
      localStorage.setItem('pedidos_comida', JSON.stringify(this.pedidos));

      form.resetForm();
      this.cantidad = 1; 
      this.bebida = '';
      this.acompanamiento = '';
    }
  }
}