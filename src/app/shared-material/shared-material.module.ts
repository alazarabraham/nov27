import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

// List of ALL Material modules you use in your app
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card'; 
import { LayoutModule } from '@angular/cdk/layout';

// NEWLY ADDED MODULES for Responsive Layout:
import { MatSidenavModule } from '@angular/material/sidenav'; // Required for <mat-sidenav-container>
import { MatListModule } from '@angular/material/list';       // Required for <mat-nav-list> links
import { MatIconModule } from '@angular/material/icon';       // Required for the 'menu' icon

const materialModules = [
  MatToolbarModule,
  MatButtonModule,
  MatCardModule,
  LayoutModule,
  // Add the new modules here:
  MatSidenavModule,
  MatListModule,
  MatIconModule,
];

@NgModule({
  imports: [
    CommonModule,
    ...materialModules
  ],
  exports: [
    ...materialModules
  ]
})
export class SharedMaterialModule { }