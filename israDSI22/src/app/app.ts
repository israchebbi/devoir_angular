import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    CommonModule,
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    FormsModule
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App {
  protected readonly title = signal('israDSI22');

  searchQuery: string = '';
  selectedCategory: string = '';

  categories = [
    { value: 'electroniques', viewValue: 'Électroniques' },
    { value: 'vetements', viewValue: 'Vêtements' },
    { value: 'maison', viewValue: 'Maison & Jardin' },
    { value: 'sports', viewValue: 'Sports & Loisirs' },
  ];

  onSearch() {
    console.log('Recherche:', this.searchQuery, 'Catégorie:', this.selectedCategory);
    // Implémenter la logique de recherche ici
  }
}
