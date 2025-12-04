import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CurrencyPipe } from '@angular/common';
import { Cart, Product } from '../cart';

@Component({
  selector: 'app-panier',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    CurrencyPipe,
  ],
  templateUrl: './panier.html',
  styleUrl: './panier.scss',
})
export class Panier {
  constructor(private cart: Cart, private router: Router) {}

  get items() {
    return this.cart.getItems();
  }

  get total() {
    return this.cart.getTotal();
  }

  removeItem(productId: number) {
    this.cart.removeItem(productId);
  }

  clearCart() {
    this.cart.clearCart();
  }

  passerCommande() {
    this.router.navigate(['/commande']);
  }
}
