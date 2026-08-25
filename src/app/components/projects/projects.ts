import { Component, OnInit, signal } from '@angular/core';
import { ProjectService } from '../../services/projectservice';

@Component({
  selector: 'app-projects',
  imports: [],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects implements OnInit {

  projectslist = signal<any[]>([]);
  cargando = signal(true);

  constructor(private proyectoservice: ProjectService) {}

  ngOnInit(): void {
    this.proyectoservice.obtenerproyectos().subscribe({
      next: (v) => {
        console.log('Proyectos recibidos:', v);
        this.projectslist.set(v);
        this.cargando.set(false);
      },
      error: (e) => {
        console.error('Error al obtener proyectos:', e);
        this.cargando.set(false);
      }
    });
  }
}
