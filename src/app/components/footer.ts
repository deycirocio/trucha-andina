import { Component } from '@angular/core';
import { CONTACT } from './contact';

@Component({
  selector: 'app-footer',
  template: `
    <footer class="bg-frambuesa text-white">
      <img
        src="images/patron.svg"
        alt=""
        aria-hidden="true"
        width="1036"
        height="265"
        loading="lazy"
        class="h-6 w-full object-cover"
      />
      <div
        class="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 md:flex-row md:items-center md:justify-between"
      >
        <img
          src="images/logo-negativo-frambuesa.svg"
          alt="Trucha Andina — Sabor con identidad"
          width="850"
          height="530"
          loading="lazy"
          class="h-28 w-auto self-start"
        />
        <nav aria-label="Pie de página">
          <ul class="flex flex-wrap gap-x-8 gap-y-2 text-sm font-semibold">
            <li><a href="#productos" class="underline-offset-4 hover:underline">Productos</a></li>
            <li><a href="#nosotros" class="underline-offset-4 hover:underline">Nosotros</a></li>
            <li><a href="#galeria" class="underline-offset-4 hover:underline">Galería</a></li>
            <li>
              <a
                [href]="c.instagramUrl"
                target="_blank"
                rel="noopener"
                class="underline-offset-4 hover:underline"
                >Instagram</a
              >
            </li>
            <li>
              <a
                [href]="c.whatsappUrl"
                target="_blank"
                rel="noopener"
                class="underline-offset-4 hover:underline"
                >WhatsApp</a
              >
            </li>
          </ul>
          <p class="mt-4 text-sm">{{ c.ciudad }} · {{ c.whatsappLabel }}</p>
        </nav>
      </div>
      <p class="border-t border-white/25 py-4 text-center text-xs">
        © 2026 Trucha Andina. Todos los derechos reservados.
      </p>
    </footer>
  `,
})
export class FooterComponent {
  protected readonly c = CONTACT;
}
