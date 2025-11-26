import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatTabsModule } from '@angular/material/tabs';
import { MatGridListModule } from '@angular/material/grid-list';

@Component({
  selector: 'app-acceuil',
  standalone: true,
  imports: [
    CommonModule,
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    MatTooltipModule,
    MatTabsModule,
    MatGridListModule,
  ],
  templateUrl: './acceuil.html',
  styleUrls: ['./acceuil.scss'],
})
export class Acceuil {
    tiles = [
    { text: 'One', cols: 3, rows: 1},
    { text: 'Two', cols: 1, rows: 2 },
    { text: 'Three', cols: 1, rows: 1 },
    { text: 'Four', cols: 2, rows: 1 },
  ];
    tabs = ['Tab 1', 'Tab 2', 'Tab 3'];
    constructor(private router: Router) {}

  deconnexion() {
    this.router.navigate(['/connexion']);
  }
    onButtonClick(buttonName: string) {
    console.log(`Bouton ${buttonName} cliqué`);
  }
}
