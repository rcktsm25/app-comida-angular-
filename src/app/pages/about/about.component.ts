import { PresentationMotionDirective } from '../../components/presentation-motion.directive';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

// @Component: Decorador que indica que esto es un componente visual de Angular.
@Component({
  selector: 'app-about', // selector: Etiqueta HTML personalizada para invocar este componente si se quisiera incrustar.
  standalone: true, // standalone: Indica que es un componente moderno y no depende de un archivo de módulo (NgModule).
  imports: [RouterLink, PresentationMotionDirective], // imports: Importamos RouterLink para que los botones <a> de esta página puedan navegar.
  templateUrl: './about.component.html', // templateUrl: Ruta del archivo HTML estructural de este componente.
  styleUrl: './about.component.css' // styleUrl: Ruta del archivo CSS (probablemente vacío porque usas puro Bootstrap aquí).
})
// export class: Exporta la clase 'AboutComponent' para que Angular pueda construir la pantalla.
// Esta clase está vacía porque esta página es puramente informativa (texto) y no procesa lógica ni cálculos.
export class AboutComponent {

}
