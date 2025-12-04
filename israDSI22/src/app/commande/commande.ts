import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';
import { CurrencyPipe } from '@angular/common';
import { Cart } from '../cart';

@Component({
  selector: 'app-commande',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatOptionModule,
    CurrencyPipe,
  ],
  templateUrl: './commande.html',
  styleUrl: './commande.scss',
})
export class Commande {
  paymentForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private cart: Cart
  ) {
    this.paymentForm = this.fb.group({
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      adresse: ['', Validators.required],
      ville: ['', Validators.required],
      codePostal: ['', Validators.required],
      numeroCarte: ['', [Validators.required, Validators.pattern(/^\d{16}$/)]],
      dateExpiration: ['', [Validators.required, Validators.pattern(/^(0[1-9]|1[0-2])\/\d{2}$/)]],
      cvv: ['', [Validators.required, Validators.pattern(/^\d{3}$/)]],
    });
  }

  get items() {
    return this.cart.getItems();
  }

  get total() {
    return this.cart.getTotal();
  }

  onSubmit() {
    if (this.paymentForm.valid) {
      console.log('Commande soumise:', this.paymentForm.value);
      // Ici, vous pouvez implémenter la logique de paiement
      alert('Paiement simulé réussi! Merci pour votre commande.');
      this.cart.clearCart();
      this.router.navigate(['/acceuil']);
    } else {
      alert('Veuillez corriger les erreurs dans le formulaire.');
    }
  }

  annuler() {
    this.router.navigate(['/panier']);
  }
}
