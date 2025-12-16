import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { MaterialesComponent } from './materiales/materiales.component';
import { ProyectosComponent } from './proyectos/proyectos.component';
import { SistematizacionComponent } from './sistematizacion/sistematizacion.component';

export const routes: Routes = [
    { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'materiales', component: MaterialesComponent },
  { path: 'proyectos', component: ProyectosComponent },
  { path: 'sistematizacion', component: SistematizacionComponent },
  { path: '**', redirectTo: 'home' }
];
