import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators,} from '@angular/forms';


@Component({
  selector: 'app-reactive-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './reactive-form.html',
  styleUrl: './reactive-form.css',
})
export class ReactiveForm {
  
  private fb = inject(FormBuilder);

  //utilizando o FormGroup e FormControl
  // profileForm = new FormGroup({
  //   name: new FormControl(''),
  //   cpf: new FormControl(''),
  //   address: new FormGroup(
  //     {
  //       street: new FormControl(''),
  //       city: new FormControl(''),
  //       state: new FormControl(''),
  //       zip: new FormControl(''),
  //     }
  //   )
  // });


  //utilzando moderno FormBuilder

  profileForm = this.fb.group({
    name: ['',Validators.required],
    cpf: ['',Validators.required],
    address: this.fb.group({
      street: ['',Validators.required],
      city: ['',Validators.required],
      state: ['',Validators.required],
      zip: ['',Validators.required],
    }),

    nicknames: this.fb.array([[this.fb.control('')]])
    
  });
nicknames: any;
apelido: any;

  get apelidos () {
    return this.profileForm.get('nicknames') as FormArray
  }

  adicionarApelido() {
    this.apelidos.push(this.fb.control(''));
  }

  preencherFomulario() {
    this.profileForm.patchValue({
      name: 'Francisco',
      cpf: '0987654',
      address: {
        street: 'R Corema',
        city: 'Teresina',
        state: 'PI',
        zip: '562389745'
      }
    })    
  }

  submitForm() {
    console.warn(this.profileForm.value)
  }

    
}
