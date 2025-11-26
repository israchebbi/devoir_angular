import { Routes,RouterModule } from '@angular/router';
import { Component, NgModule } from '@angular/core';
import { Connexion } from './connexion/connexion';
import { Inscription } from './inscription/inscription';
import { Acceuil } from './acceuil/acceuil';
import path from 'path';


export const routes: Routes = [
    {path:'connexion' , component:Connexion},
    {path : 'inscription' ,component: Inscription},
    {path : 'acceuil' , component:Acceuil},
    {path : '' , redirectTo:'/connexion',pathMatch:'full'}
];
@NgModule({
    imports :[RouterModule.forRoot(routes)],
    exports:[RouterModule]
})
export class approutingModule{}