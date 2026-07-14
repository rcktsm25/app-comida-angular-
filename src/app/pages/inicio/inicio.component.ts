import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.css'
})
export class InicioComponent {
  email: string = '';
  clave: string = '';
  error: boolean = false;

  constructor(private router: Router) {}

  login() {
    // Validamos los datos del usuario ficticio segun la pauta
    if (this.email === 'mamamia@gmail.com' && this.clave === '12344321') {
      this.error = false;
      // Si el login es correcto, lo redirigimos automáticamente a la página de hacer pedidos
      this.router.navigate(['/pedido']);
    } else {
      this.error = true;
    }
  }
}
