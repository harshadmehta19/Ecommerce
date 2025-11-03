import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Home } from './home/home';
import { About } from './about/about';
import { Product } from './product/product';
import { Products } from './products/products';
import { Contact } from './contact/contact';
import { Login } from './login/login';
import { Register } from './register/register';
import { Dashboard } from './dashboard/dashboard';
import { Notfound } from './notfound/notfound';
import { Cart } from './cart/cart';



@NgModule({
  declarations: [
    Home,
    About,
    Product,
    Products,
    Contact,
    Login,
    Register,
    Dashboard,
    Notfound,
    Cart
  ],
  imports: [
    CommonModule
  ]
})
export class PagesModule { }
