import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';


import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';
import { Product } from './pages/product/product';
import { Products } from './pages/products/products';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { Dashboard } from './pages/dashboard/dashboard';
import { Cart } from './pages/cart/cart';
import { Notfound } from './pages/notfound/notfound';
import { dashboardGuard } from './dashboard-guard';  

const routes: Routes = [
  {path:'',component: Home},
  {path:'home', component: Home},
  {path:'about', component: About},
  {path:'contact', component: Contact},
  {path:'product/:id', component: Product},
  {path:'products', component: Products},
  {path:'cart', component: Cart},
  {path:'login', component: Login},
  {path:'register', component: Register},
  {path:'dashboard', component: Dashboard, canActivate: [dashboardGuard] },
  {path:'**', component: Notfound}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
