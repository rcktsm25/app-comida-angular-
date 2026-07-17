import { Routes } from '@angular/router';
import { InicioComponent } from './pages/inicio/inicio.component';
import { ContactoComponent } from './pages/contacto/contacto.component';
import { AboutComponent } from './pages/about/about.component';

// Este archivo es el "mapa" de nuestra aplicación. 
// Define qué componente (página) debe mostrarse dependiendo de la URL a la que entremos.
export const routes: Routes = [
  // Si en el navegador escriben /inicio, carga el Login (InicioComponent)
  { path: 'inicio', component: InicioComponent },
  
  // Si escriben /pedido, carga el formulario de pedidos (ContactoComponent)
  { path: 'pedido', component: ContactoComponent },
  
  // Si escriben /about, carga la página sobre nosotros (AboutComponent)
  { path: 'about', component: AboutComponent },
  
  // Regla de seguridad y comodidad: Si alguien entra a la página raíz (sin ruta, ej: localhost:4200/)
  // lo redirigimos automáticamente a la ruta 'inicio' para que vea el Login.
  { path: '', redirectTo: 'inicio', pathMatch: 'full' }
];
