import { Component, signal } from '@angular/core';
import { CONTACT } from './contact';

@Component({
  selector: 'app-navbar',
  template: `
    <header class="sticky top-0 z-40 bg-white/90 backdrop-blur">
      <nav
        class="mx-auto flex max-w-6xl items-center justify-between px-5 py-3"
        aria-label="Principal"
      >
        <a href="#inicio" aria-label="Trucha Andina, inicio">
          <img
            src="images/logo-color.svg"
            alt="Trucha Andina — Sabor con identidad"
            width="770"
            height="530"
            class="h-14 w-auto"
          />
        </a>

        <ul
          class="bg-crema hidden items-center gap-6 rounded-full px-8 py-3 text-xs font-bold tracking-wider uppercase md:flex"
        >
          @for (l of links; track l.href) {
            <li>
              <a [href]="l.href" class="hover:text-frambuesa">{{ l.label }}</a>
            </li>
          }
        </ul>
        <a
          [href]="whatsapp"
          target="_blank"
          rel="noopener"
          class="btn bg-ink hover:bg-frambuesa hidden text-white md:inline-flex"
          >Pedir por WhatsApp</a
        >

        <button
          type="button"
          class="rounded p-2 md:hidden"
          [attr.aria-expanded]="open()"
          aria-controls="menu-movil"
          aria-label="Abrir menú"
          (click)="open.set(!open())"
        >
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            aria-hidden="true"
          >
            @if (open()) {
              <path d="M6 6l12 12M18 6L6 18" />
            } @else {
              <path d="M4 7h16M4 12h16M4 17h16" />
            }
          </svg>
        </button>
      </nav>

      @if (open()) {
        <ul
          id="menu-movil"
          class="border-frambuesa/15 space-y-1 border-t bg-white px-5 py-4 md:hidden"
        >
          @for (l of links; track l.href) {
            <li>
              <a [href]="l.href" (click)="open.set(false)" class="block py-2 font-semibold">{{
                l.label
              }}</a>
            </li>
          }
          <li>
            <a [href]="whatsapp" target="_blank" rel="noopener" class="btn btn-primario mt-2 w-full"
              >Pedir por WhatsApp</a
            >
          </li>
        </ul>
      }
    </header>
  `,
})
export class NavbarComponent {
  protected readonly open = signal(false);
  protected readonly whatsapp = CONTACT.whatsappUrl;
  protected readonly links = [
    { href: '#productos', label: 'Productos' },
    { href: '#nosotros', label: 'Nosotros' },
    { href: '#preparacion', label: 'Preparación' },
    { href: '#galeria', label: 'Galería' },
    { href: '#contacto', label: 'Contacto' },
  ];
}
