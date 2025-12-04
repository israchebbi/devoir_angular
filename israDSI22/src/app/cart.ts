import { Injectable } from '@angular/core';

export interface Product {
  id: number;
  nom: string;
  prix: number;
  image: string;
}

@Injectable({
  providedIn: 'root',
})
export class Cart {
  private items: { product: Product; quantity: number }[] = [];

  addToCart(product: Product) {
    const existingItem = this.items.find(item => item.product.id === product.id);
    if (existingItem) {
      existingItem.quantity++;
    } else {
      this.items.push({ product, quantity: 1 });
    }
  }

  getItems() {
    return this.items;
  }

  removeItem(productId: number) {
    this.items = this.items.filter(item => item.product.id !== productId);
  }

  clearCart() {
    this.items = [];
  }

  getTotal() {
    return this.items.reduce((total, item) => total + (item.product.prix * item.quantity), 0);
  }
}
