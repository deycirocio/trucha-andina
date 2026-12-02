import { Component } from '@angular/core';
import { FooterComponent } from './components/footer';
import { HomeComponent } from './components/home';
import { NavbarComponent } from './components/navbar';

@Component({
  selector: 'app-root',
  imports: [NavbarComponent, HomeComponent, FooterComponent],
  template: `
    <a
      href="#contenido"
      class="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-2"
      >Saltar al contenido</a
    >
    <app-navbar />
    <main id="contenido"><app-home /></main>
    <app-footer />
  `,
})
export class App {}
