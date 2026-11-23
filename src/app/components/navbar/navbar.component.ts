import { PresentationMotionDirective } from '../presentation-motion.directive';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, PresentationMotionDirective], // RouterLink permite que los botones del menú naveguen sin recargar toda la página (SPA)
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
  // Variable booleana que controla si el menú lateral en celulares está abierto (true) o cerrado (false)
  isMenuOpen = false;

  // Función que se ejecuta al presionar el botón de la pizza en la esquina superior del celular
  toggleMenu() {
    // Si estaba falso lo vuelve verdadero, y si estaba verdadero lo vuelve falso (interruptor abre/cierra)
    this.isMenuOpen = !this.isMenuOpen;
  }
}
