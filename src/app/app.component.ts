import { ChefHelpComponent } from './components/chef-help/chef-help.component';
import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';

// @Component: Es un "decorador" que le dice a Angular que esta clase es un Componente (una parte visual e interactiva de la página).
@Component({
  selector: 'app-root', // selector: Nombre de la etiqueta HTML personalizada (<app-root>) que carga toda la aplicación en index.html.
  standalone: true, // standalone: true: Indica que este componente es moderno e independiente (no necesita un app.module.ts antiguo).
  imports: [RouterOutlet, RouterLink, NavbarComponent, ChefHelpComponent], // imports: Arreglo de herramientas que usamos aquí (RouterOutlet para navegar y NavbarComponent para el menú).
  templateUrl: './app.component.html', // templateUrl: Ruta del archivo HTML que define la estructura visual de este componente.
  styleUrl: './app.component.css' // styleUrl: Ruta del archivo CSS que define la estética de este componente.
})
// export class: 'export' hace que esta clase sea pública para que Angular la arranque. 'AppComponent' es la clase principal base.
export class AppComponent {
  // Variable string que contiene el título interno del proyecto por defecto
  title = 'app-comida-angular';
  readonly currentYear = new Date().getFullYear();
}
