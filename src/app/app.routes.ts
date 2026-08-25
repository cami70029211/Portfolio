import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { About } from './components/about/about';
import { Projects } from './components/projects/projects';
import { Contacts } from './components/contacts/contacts';
import { AgregarProyecto } from './components/agregar-proyecto/agregar-proyecto';

export const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'about', component: About },
  { path: 'projects', component: Projects },
  { path: 'contact', component: Contacts },
  { path: 'agregar-proyecto', component: AgregarProyecto },
  { path: '**', redirectTo: 'home' }
];