import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { email } from '@angular/forms/signals';

@Component({
  selector: 'app-registro',
  imports: [ReactiveFormsModule],
  templateUrl: './registro.html',
  styleUrl: './registro.css',
})
export class Registro {
private formBuilder = inject(FormBuilder);

registerForm= this.formBuilder.group({

  nombre:['', [Validators.required]],
  apellido:['', [Validators.required]],
  email:['', [Validators.required, Validators.email]],
  contraseña:['', [Validators.required,Validators.min(6)]],
  contraseña2:['', [Validators.required,Validators.min(6)]]
})

registrarUsuario()
{
  if (this.registerForm.valid)
  {
    alert("Formulario VALIDO")
      console.log(this.registerForm.value);
  }
  else {
    alert("Formulario NO VALIDO")
  }
}

}
