import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { CurrencyPipe } from '@angular/common';
import { Cart, Product } from '../cart';

@Component({
  selector: 'app-produit-detail',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
   
  ],
  templateUrl: './produit-detail.html',
  styleUrl: './produit-detail.scss',
})
export class ProduitDetail implements OnInit {
  product: Product | undefined;
  quantity: number = 1;

  // Shared products list (should be moved to a service later)
  private products: Product[] = [
    { id: 1, nom: 'Smartphone Samsung Galaxy S23', prix: 899.99, image: 'https://static1.anpoimages.com/wordpress/wp-content/uploads/2023/01/samsung-galaxy-s23-preview-bader-2.jpg' },
    { id: 2, nom: 'Ordinateur Portable Dell XPS 13', prix: 1299.99, image: 'https://tse1.mm.bing.net/th/id/OIP.2_Quq4t7fs6CxbQYkIStGwHaEf?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3' },
    { id: 3, nom: 'Casque Audio Sony WH-1000XM5', prix: 349.99, image: 'https://th.bing.com/th/id/OIP.HFF0fkuYju_zC2Uh7BoqZQHaHa?w=199&h=199&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1' },
    { id: 4, nom: 'Tablette Apple iPad Pro', prix: 799.99, image: 'https://th.bing.com/th/id/R.91d4f259341a353891f2b8b15ed13ebc?rik=NQuTXfq%2bXUQSRg&pid=ImgRaw&r=0' },
    { id: 5, nom: 'Montre Connectée Apple Watch', prix: 399.99, image: 'https://via.placeholder.com/300?text=Apple+Watch' },
    { id: 6, nom: 'Clavier Mécanique Logitech', prix: 129.99, image: 'https://via.placeholder.com/300?text=Logitech+Keyboard' },
    { id: 7, nom: 'iPhone 15 Pro', prix: 1199.99, image: 'https://via.placeholder.com/300?text=iPhone+15+Pro' },
    { id: 8, nom: 'MacBook Air M2', prix: 1099.99, image: 'https://via.placeholder.com/300?text=MacBook+Air+M2' },
    { id: 9, nom: 'T-shirt Nike Sportswear', prix: 29.99, image: 'https://tse2.mm.bing.net/th/id/OIP.wF6sMCP0Sp5Uv4LImKFacAHaJQ?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3' },
    { id: 10, nom: 'Adidas Originals T-shirt', prix: 24.99, image: 'https://via.placeholder.com/300?text=Adidas+T-Shirt' },
    { id: 11, nom: 'Levi\'s 501 Jeans', prix: 89.99, image: 'https://via.placeholder.com/300?text=Levis+Jeans' },
    { id: 12, nom: 'Wrangler Classic Jeans', prix: 69.99, image: 'https://via.placeholder.com/300?text=Wrangler+Jeans' },
    { id: 13, nom: 'Machine à Café Nespresso', prix: 199.99, image: 'https://tse3.mm.bing.net/th/id/OIP.gjFQY4B12j-aJ3Viz_qu5AHaFx?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3' },
    { id: 14, nom: 'Aspirateur Dyson V11', prix: 599.99, image: 'https://tse2.mm.bing.net/th/id/OIP.jEsA_81Zdb-L6WpP4RHf6AHaLH?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3' },
    { id: 15, nom: 'KitchenAid Stand Mixer', prix: 399.99, image: 'https://via.placeholder.com/300?text=KitchenAid' },
    { id: 16, nom: 'Chaise de Bureau IKEA', prix: 149.99, image: 'https://via.placeholder.com/300?text=IKEA+Chair' },
    { id: 17, nom: 'Vélo de Route Trek', prix: 1299.99, image: 'https://tse2.mm.bing.net/th/id/OIP.5xh4LPeuFWDL4GSc9Q0dsQHaEd?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3' },
    { id: 18, nom: 'Vélo Tout Terrain Specialized', prix: 899.99, image: 'https://via.placeholder.com/300?text=Specialized+Bike' },
    { id: 19, nom: 'ASUS ROG Gaming Laptop', prix: 1499.99, image: 'https://via.placeholder.com/300?text=ASUS+ROG' },
    { id: 20, nom: 'Bose QuietComfort Earbuds', prix: 279.99, image: 'https://via.placeholder.com/300?text=Bose+Earbuds' },
    { id: 21, nom: 'Logitech MX Master Mouse', prix: 99.99, image: 'https://via.placeholder.com/300?text=Logitech+Mouse' },
    { id: 22, nom: 'ASUS ROG 27" Monitor', prix: 499.99, image: 'https://via.placeholder.com/300?text=ASUS+Monitor' },
    { id: 23, nom: 'Razer DeathAdder Mouse', prix: 79.99, image: 'https://via.placeholder.com/300?text=Razer+Mouse' },
    { id: 24, nom: 'Nike Air Max Shoes', prix: 129.99, image: 'https://via.placeholder.com/300?text=Nike+Air+Max' },
    { id: 25, nom: 'Adidas Ultraboost Shoes', prix: 179.99, image: 'https://via.placeholder.com/300?text=Adidas+Ultraboost' },
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private cart: Cart,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.product = this.products.find(p => p.id === id);
  }

  ajouterAuPanier() {
    if (this.product) {
      for (let i = 0; i < this.quantity; i++) {
        this.cart.addToCart(this.product);
      }
      this.snackBar.open(`${this.product.nom} ajouté(s) au panier!`, 'Fermer', {
        duration: 3000,
      });
    }
  }

  goBack() {
    this.router.navigate(['/produits']);
  }

  increaseQuantity() {
    this.quantity++;
  }

  decreaseQuantity() {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }
}
