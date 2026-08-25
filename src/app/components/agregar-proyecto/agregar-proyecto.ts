import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ProjectService } from '../../services/projectservice';

@Component({
  selector: 'app-agregar-proyecto',
  imports: [ReactiveFormsModule],
  templateUrl: './agregar-proyecto.html',
  styleUrl: './agregar-proyecto.css',
})
export class AgregarProyecto {
  private formBuilder = inject(FormBuilder);
  private proyectoService = inject(ProjectService);
  private router = inject(Router);

  enviado = false;
  exito = false;

  proyectoForm = this.formBuilder.group({
    nombre: ['', [Validators.required, Validators.minLength(3)]],
    tecnologias: ['', [Validators.required, Validators.minLength(3)]],
    url: ['', [Validators.required, Validators.pattern('https?://.+')]],
  });

  guardarProyecto() {
    this.enviado = true;

    if (this.proyectoForm.invalid) {
      return;
    }

    this.proyectoService.agregarProyecto(this.proyectoForm.value).subscribe({
      next: () => {
        this.exito = true;
        this.proyectoForm.reset();
        this.enviado = false;

        setTimeout(() => {
          this.router.navigate(['/projects']);
        }, 1200);
      },
      error: (e) => {
        console.error('Error al guardar el proyecto:', e);
      }
    });
  }
}