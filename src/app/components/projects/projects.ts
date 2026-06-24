import { Component } from '@angular/core';
import { ProjectService } from '../../services/projectservice';

@Component({
  selector: 'app-projects',
  imports: [],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  projectslist:any=[];
  constructor(private proyectoservice:ProjectService)
{
  this.proyectoservice.obtenerproyectos().subscribe({
       next: (v) => {
        this.projectslist=v;
        console.log(v)
       } ,
    error: (e) => console.error(e),
    complete: () => console.info('complete')
  })
}


}
