import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
@Component({
  selector: 'app-connexion',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule ,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,],
  templateUrl: './connexion.html',
  styleUrls: ['./connexion.scss'],
})
export class Connexion {
  connexionForm: FormGroup;

  constructor(
    private fb : FormBuilder,
    private router : Router
  ){
    this.connexionForm=this.fb.group({
      email:['',[Validators.required, Validators.email]],
      pwd:  ['', [Validators.required, Validators.minLength(6)]]
    });
  }
  onSubmit(){
    if (this.connexionForm.valid){
      console.log('form de la connexion:' , this.connexionForm.value);
      this.router.navigate(['/acceuil']);
    }
  }
  goToInscription(){
    this.router.navigate(['/inscription']);
  }
}
