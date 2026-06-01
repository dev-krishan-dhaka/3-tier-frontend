import { Routes } from '@angular/router';
import { ProductListComponent } from './components/product-list.component';
import { ProductFormComponent } from './components/product-form.component';

export const routes: Routes = [
	{ path: '', pathMatch: 'full', redirectTo: 'products' },
	{ path: 'products', component: ProductListComponent },
	{ path: 'products/new', component: ProductFormComponent },
	{ path: 'products/edit/:id', component: ProductFormComponent },
	{ path: '**', redirectTo: 'products' }
];
