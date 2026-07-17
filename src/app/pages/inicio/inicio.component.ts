import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [CommonModule, FormsModule], // Usamos FormsModule para capturar lo que el usuario escribe en los inputs
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.css'
})
export class InicioComponent {
  // Variables que guardan en tiempo real lo que el usuario digita en la pantalla de Login
  email: string = '';
  clave: string = '';
  
  // Variable bandera para mostrar un mensaje rojo de error en el HTML si las credenciales fallan
  error: boolean = false;

  // Inyectamos el 'Router' de Angular, que es la herramienta que nos permite navegar hacia otras páginas por código
  constructor(private router: Router) {}

  // Función que se ejecuta al presionar el botón "Entrar" en el formulario
  login() {
    // Validamos los datos del usuario ficticio según lo que nos exige la pauta de evaluación
    if (this.email === 'mamamia@gmail.com' && this.clave === '12344321') {
      this.error = false;
      // Si el login es correcto, usamos el Router para redirigir automáticamente a la ruta '/pedido'
      this.router.navigate(['/pedido']);
    } else {
      // Si se equivoca, activamos el error para que el HTML detecte el cambio y muestre la advertencia visual
      this.error = true;
    }
  }
}
