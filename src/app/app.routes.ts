import { Routes } from '@angular/router';
import { InicioComponent } from './pages/inicio/inicio.component';
import { ContactoComponent } from './pages/contacto/contacto.component';
import { AboutComponent } from './pages/about/about.component';

export const routes: Routes = [
  { path: 'inicio', component: InicioComponent },
  { path: 'pedido', component: ContactoComponent },
  { path: 'about', component: AboutComponent },
  // Si alguien entra a la página principal sin ruta, lo mandamos al inicio
  { path: '', redirectTo: 'inicio', pathMatch: 'full' }
];
