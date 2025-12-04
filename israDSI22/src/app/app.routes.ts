import { Routes, RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';

export const routes: Routes = [
  {
    path: 'connexion',
    loadComponent: () => import('./connexion/connexion').then(m => m.Connexion)
  },
  {
    path: 'inscription',
    loadComponent: () => import('./inscription/inscription').then(m => m.Inscription)
  },
  {
    path: 'acceuil',
    loadComponent: () => import('./acceuil/acceuil').then(m => m.Acceuil)
  },
  {
    path: 'produits',
    loadComponent: () => import('./produits/produits').then(m => m.Produits)
  },
  {
    path: 'produit-detail/:id',
    loadComponent: () => import('./produit-detail/produit-detail').then(m => m.ProduitDetail)
  },
  {
    path: 'panier',
    loadComponent: () => import('./panier/panier').then(m => m.Panier)
  },
  {
    path: 'commande',
    loadComponent: () => import('./commande/commande').then(m => m.Commande)
  },
  {
    path: '',
    redirectTo: '/connexion',
    pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
