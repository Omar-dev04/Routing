import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './Components/navbar/navbar';
import { Footer } from './Components/footer/footer';
import { Home } from "./Components/home/home";
import { Bottom } from "./Components/bottom/bottom";
import { About } from "./Components/about/about";
import { Portfolio } from "./Components/portfolio/portfolio";
import { Contact } from "./Components/contact/contact";
import { NotFound } from "./Components/not-found/not-found";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Footer, Home, Bottom, About, Portfolio, Contact, NotFound],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Routing');
}
