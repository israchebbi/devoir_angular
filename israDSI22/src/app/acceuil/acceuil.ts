import { Component } from '@angular/core';
import { Router ,RouterLink} from '@angular/router';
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
  selector: 'app-acceuil',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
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
  templateUrl: './acceuil.html',
  styleUrls: ['./acceuil.scss'],
})
export class Acceuil {
  produitsVedettes = [
    { id: 1, nom: 'Smartphone Samsung Galaxy S23', prix: 899.99, image: 'https://static1.anpoimages.com/wordpress/wp-content/uploads/2023/01/samsung-galaxy-s23-preview-bader-2.jpg' },
    { id: 2, nom: 'Ordinateur Portable Dell XPS 13', prix: 1299.99, image: 'https://tse1.mm.bing.net/th/id/OIP.2_Quq4t7fs6CxbQYkIStGwHaEf?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3' },
    { id: 3, nom: 'Casque Audio Sony WH-1000XM5', prix: 349.99, image: 'https://th.bing.com/th/id/OIP.HFF0fkuYju_zC2Uh7BoqZQHaHa?w=199&h=199&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1' },
    { id: 4, nom: 'Tablette Apple iPad Pro', prix: 799.99, image: 'https://th.bing.com/th/id/R.91d4f259341a353891f2b8b15ed13ebc?rik=NQuTXfq%2bXUQSRg&pid=ImgRaw&r=0' },
    { id: 17, nom: 'Vélo de Route Trek', prix: 1299.99, image: 'https://tse2.mm.bing.net/th/id/OIP.5xh4LPeuFWDL4GSc9Q0dsQHaEd?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3' },
    { id: 14, nom: 'Aspirateur Dyson V11', prix: 599.99, image: 'https://tse2.mm.bing.net/th/id/OIP.jEsA_81Zdb-L6WpP4RHf6AHaLH?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3' },
    { id: 9, nom: 'T-shirt Nike Sportswear', prix: 29.99, image: 'https://tse2.mm.bing.net/th/id/OIP.wF6sMCP0Sp5Uv4LImKFacAHaJQ?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3' },
    { id: 13, nom: 'Machine à Café Nespresso', prix: 199.99, image: 'https://tse3.mm.bing.net/th/id/OIP.gjFQY4B12j-aJ3Viz_qu5AHaFx?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3' },
  ];

  searchQuery = '';
  selectedCategory = '';
  categories = [
    { value: 'electronics', viewValue: 'Électronique' },
    { value: 'clothing', viewValue: 'Vêtements' },
    { value: 'books', viewValue: 'Livres' },
  ];

  constructor(private router: Router, private cart: Cart) {}

  deconnexion() {
    this.router.navigate(['/connexion']);
  }

  voirProduits() {
    this.router.navigate(['/produits']);
  }

  voirPanier() {
    this.router.navigate(['/panier']);
  }

  voirProduitDetail(produit: any) {
    this.router.navigate(['/produit-detail', produit.id]);
  }

  ajouterAuPanier(produit: any) {
    // Logique pour ajouter au panier
    console.log('Produit ajouté au panier:', produit);
    // Ici, vous pouvez implémenter la logique pour ajouter au panier (service, localStorage, etc.)
    this.cart.addToCart(produit);
  }

  onSearch() {
    // Logique pour rechercher des produits
    console.log('Recherche:', this.searchQuery, 'Catégorie:', this.selectedCategory);
    // Ici, vous pouvez implémenter la logique de recherche
  }
}
