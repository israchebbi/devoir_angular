import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatTabsModule } from '@angular/material/tabs';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';
import { Cart, Product } from '../cart';

@Component({
  selector: 'app-produits',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    MatTooltipModule,
    MatTabsModule,
    MatGridListModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatOptionModule,
  ],
  templateUrl: './produits.html',
  styleUrls: ['./produits.scss'],
})
export class Produits {
  produits: Product[] = [
    { id: 1, nom: 'Smartphone Samsung Galaxy S23', prix: 899.99, image: 'https://static1.anpoimages.com/wordpress/wp-content/uploads/2023/01/samsung-galaxy-s23-preview-bader-2.jpg' },
    { id: 2, nom: 'Ordinateur Portable Dell XPS 13', prix: 1299.99, image: 'https://tse1.mm.bing.net/th/id/OIP.2_Quq4t7fs6CxbQYkIStGwHaEf?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3' },
    { id: 3, nom: 'Casque Audio Sony WH-1000XM5', prix: 349.99, image: 'https://via.placeholder.com/150?text=Sony+Headphones' },
    { id: 4, nom: 'Tablette Apple iPad Pro', prix: 799.99, image: 'https://th.bing.com/th/id/R.91d4f259341a353891f2b8b15ed13ebc?rik=NQuTXfq%2bXUQSRg&pid=ImgRaw&r=0' },
    { id: 5, nom: 'Montre Connectée Apple Watch', prix: 399.99, image: 'https://via.placeholder.com/150?text=Apple+Watch' },
    { id: 6, nom: 'Clavier Mécanique Logitech', prix: 129.99, image: 'https://via.placeholder.com/150?text=Logitech+Keyboard' },
    { id: 7, nom: 'iPhone 15 Pro', prix: 1199.99, image: 'https://via.placeholder.com/150?text=iPhone+15+Pro' },
    { id: 8, nom: 'MacBook Air M2', prix: 1099.99, image: 'https://via.placeholder.com/150?text=MacBook+Air+M2' },
    { id: 9, nom: 'T-shirt Nike Sportswear', prix: 29.99, image: 'https://via.placeholder.com/150?text=Nike+T-Shirt' },
    { id: 10, nom: 'Adidas Originals T-shirt', prix: 24.99, image: 'https://via.placeholder.com/150?text=Adidas+T-Shirt' },
    { id: 11, nom: 'Levi\'s 501 Jeans', prix: 89.99, image: 'https://via.placeholder.com/150?text=Levis+Jeans' },
    { id: 12, nom: 'Wrangler Classic Jeans', prix: 69.99, image: 'https://via.placeholder.com/150?text=Wrangler+Jeans' },
    { id: 13, nom: 'Machine à Café Nespresso', prix: 199.99, image: 'https://via.placeholder.com/150?text=Nespresso' },
    { id: 14, nom: 'Aspirateur Dyson V11', prix: 599.99, image: 'https://tse2.mm.bing.net/th/id/OIP.jEsA_81Zdb-L6WpP4RHf6AHaLH?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3' },
    { id: 15, nom: 'KitchenAid Stand Mixer', prix: 399.99, image: 'https://via.placeholder.com/150?text=KitchenAid' },
    { id: 16, nom: 'Chaise de Bureau IKEA', prix: 149.99, image: 'https://via.placeholder.com/150?text=IKEA+Chair' },
    { id: 17, nom: 'Vélo de Route Trek', prix: 1299.99, image: 'https://via.placeholder.com/150?text=Trek+Bike' },
    { id: 18, nom: 'Vélo Tout Terrain Specialized', prix: 899.99, image: 'https://via.placeholder.com/150?text=Specialized+Bike' },
    { id: 19, nom: 'ASUS ROG Gaming Laptop', prix: 1499.99, image: 'https://via.placeholder.com/150?text=ASUS+ROG' },
    { id: 20, nom: 'Bose QuietComfort Earbuds', prix: 279.99, image: 'https://via.placeholder.com/150?text=Bose+Earbuds' },
    { id: 21, nom: 'Logitech MX Master Mouse', prix: 99.99, image: 'https://via.placeholder.com/150?text=Logitech+Mouse' },
    { id: 22, nom: 'ASUS ROG 27" Monitor', prix: 499.99, image: 'https://via.placeholder.com/150?text=ASUS+Monitor' },
    { id: 23, nom: 'Razer DeathAdder Mouse', prix: 79.99, image: 'https://via.placeholder.com/150?text=Razer+Mouse' },
    { id: 24, nom: 'Nike Air Max Shoes', prix: 129.99, image: 'https://via.placeholder.com/150?text=Nike+Air+Max' },
    { id: 25, nom: 'Adidas Ultraboost Shoes', prix: 179.99, image: 'https://via.placeholder.com/150?text=Adidas+Ultraboost' },
  ];

  constructor(private router: Router, private cart: Cart) {}

  voirProduitDetail(produit: Product) {
    this.router.navigate(['/produit-detail', produit.id]);
  }

  ajouterAuPanier(produit: Product) {
    this.cart.addToCart(produit);
  }
}
