import { Routes } from '@angular/router';
import { Home } from './Components/home/home';
import { About } from './Components/about/about';
import { Portfolio } from './Components/portfolio/portfolio';
import { Contact } from './Components/contact/contact';
import { NotFound } from './Components/not-found/not-found';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    title: 'Home Page',
  },
  {
    path: 'about',
    component: About,
    title: 'About Page',
  },
  {
    path: 'portfolio',
    component: Portfolio,
    title: 'Portfolio'
  },
  {
    path: 'contact',
    component: Contact,
    title: 'Contact Us'
  },
  {
    path: '**',
    component:NotFound,
    title: 'Not Found'
  }
];
