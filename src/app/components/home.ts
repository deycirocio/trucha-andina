import { Component, computed, signal } from '@angular/core';
import { CONTACT } from './contact';
import { RevealDirective } from './reveal';

type Categoria = 'todos' | 'chorizo' | 'medallon';

interface Producto {
  id: Categoria;
  nombre: string;
  img: string;
  w: number;
  h: number;
  pos: string;
  alt: string;
  texto: string;
  presentaciones: { peso: string; precio: string }[];
}

@Component({
  selector: 'app-home',
  imports: [RevealDirective],
  template: `
    <!-- HERO -->
    <section id="inicio" class="bg-crema p-3 md:p-4">
      <div class="rounded-card mx-auto grid max-w-7xl overflow-hidden md:grid-cols-2">
        <div
          class="bg-frambuesa relative flex flex-col justify-between p-8 text-white md:min-h-[640px] md:p-12"
        >
          <div
            class="flex items-center justify-between text-xs font-bold tracking-widest uppercase"
          >
            <span>◆ Alimentos artesanales de trucha</span>
            <span class="hidden sm:inline">N°01 — 2026</span>
          </div>

          <div class="animate-rise py-12">
            <h1 class="text-5xl leading-[1.05] !text-white md:text-7xl">
              Nuevas formas de disfrutar la
              <span class="font-display font-normal">trucha.</span>
            </h1>
            <!-- TODO: revisar texto con Trucha Andina (basado en la ficha y el catálogo) -->
            <p class="mt-6 max-w-md text-lg">
              Chorizo y medallones artesanales hechos con trucha de Nariño. Sin conservantes,
              empacados al vacío y listos en minutos.
            </p>
            <div class="mt-8 flex flex-wrap gap-3">
              <a
                [href]="c.whatsappUrl"
                target="_blank"
                rel="noopener"
                class="btn text-ink hover:bg-sol bg-white"
                >◆ Pedir por WhatsApp</a
              >
              <a
                href="#productos"
                class="btn hover:text-frambuesa border border-white text-white hover:bg-white"
                >◆ Ver productos</a
              >
            </div>
          </div>

          <ul
            class="grid grid-cols-3 gap-4 border-t border-white/30 pt-6 text-xs font-semibold md:text-sm"
          >
            <li><span class="font-display text-lg">01</span> 100% natural</li>
            <li><span class="font-display text-lg">02</span> Hecho a mano</li>
            <li><span class="font-display text-lg">03</span> Origen Nariño</li>
          </ul>
        </div>

        <div class="relative min-h-[420px] bg-stone-100 md:min-h-0">
          <img
            src="images/hero-medallones-chorizo.webp"
            alt="Medallones de trucha apilados sobre una tabla de madera y chorizos dorándose en una sartén"
            width="1000"
            height="1328"
            fetchpriority="high"
            class="absolute inset-0 h-full w-full object-cover"
          />
          <!-- Sello giratorio -->
          <div
            class="bg-ink absolute top-1/3 left-0 hidden h-28 w-28 -translate-x-1/2 items-center justify-center rounded-full text-white md:flex"
            aria-hidden="true"
          >
            <svg viewBox="0 0 100 100" class="absolute inset-0 animate-[spin_24s_linear_infinite]">
              <defs><path id="c" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" /></defs>
              <text
                font-size="8"
                letter-spacing="1.2"
                fill="currentColor"
                class="font-sans font-bold uppercase"
              >
                <textPath href="#c">Sabor con identidad · Pasto Nariño ·</textPath>
              </text>
            </svg>
            <span class="text-sol">◆</span>
          </div>
          <ul
            class="absolute right-4 bottom-4 left-4 grid grid-cols-3 gap-2 md:right-6 md:bottom-6 md:left-auto md:w-[26rem]"
          >
            @for (m of mini; track m.src) {
              <li class="shadow-soft bg-white p-1.5">
                <img
                  [src]="m.src"
                  [alt]="m.alt"
                  width="300"
                  height="300"
                  loading="lazy"
                  class="aspect-square w-full object-cover"
                />
                <p class="mt-1 text-[10px] font-bold tracking-wider uppercase">{{ m.label }}</p>
              </li>
            }
          </ul>
        </div>
      </div>

      <!-- Marquee -->
      <div class="mx-auto mt-4 max-w-7xl overflow-hidden" aria-hidden="true">
        <div
          class="marquee font-display text-ink flex w-max gap-10 py-3 text-3xl whitespace-nowrap"
        >
          @for (r of [1, 2]; track r) {
            @for (w of lema; track w) {
              <span>{{ w }}</span><span class="text-sol">◆</span>
            }
          }
        </div>
      </div>
    </section>

    <!-- PRODUCTOS -->
    <section id="productos" class="mx-auto max-w-6xl px-5 py-20">
      <div appReveal class="text-center">
        <h2 class="text-3xl md:text-4xl">Descubre el <span class="acento">sabor</span></h2>
        <p class="mx-auto mt-4 max-w-xl">
          Dos productos artesanales a base de trucha, precocidos y listos para la plancha, la sartén
          o la freidora de aire.
        </p>
        <div
          class="border-frambuesa mt-8 inline-flex rounded-full border p-1"
          role="group"
          aria-label="Filtrar productos"
        >
          @for (f of filtros; track f.id) {
            <button
              type="button"
              class="rounded-full px-5 py-1.5 text-sm font-bold transition"
              [class]="
                filtro() === f.id ? 'bg-frambuesa text-white' : 'text-frambuesa hover:bg-crema'
              "
              [attr.aria-pressed]="filtro() === f.id"
              (click)="filtro.set(f.id)"
            >
              {{ f.label }}
            </button>
          }
        </div>
      </div>

      <ul class="mt-12 grid gap-8 md:grid-cols-2">
        @for (p of visibles(); track p.id) {
          <li appReveal class="rounded-card bg-crema shadow-soft overflow-hidden">
            <img
              [src]="p.img"
              [alt]="p.alt"
              [attr.width]="p.w"
              [attr.height]="p.h"
              loading="lazy"
              class="aspect-[4/3] w-full object-cover"
              [style.object-position]="p.pos"
            />
            <div class="p-6">
              <h3 class="text-2xl">{{ p.nombre }}</h3>
              <p class="mt-2 text-sm">{{ p.texto }}</p>
              <ul class="mt-4 flex flex-wrap gap-3">
                @for (pr of p.presentaciones; track pr.peso) {
                  <li class="rounded-full bg-white px-4 py-2 text-sm font-semibold">
                    {{ pr.peso }} · <span class="text-frambuesa">{{ pr.precio }}</span>
                  </li>
                }
              </ul>
              <!-- TODO: confirmar precios vigentes (tomados del catálogo; la ficha menciona 360/480 g) -->
              <a [href]="c.whatsappUrl" target="_blank" rel="noopener" class="btn btn-primario mt-5"
                >Pedir</a
              >
            </div>
          </li>
        }
      </ul>
    </section>

    <!-- NOSOTROS -->
    <section id="nosotros" class="bg-rio text-white">
      <div class="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 md:grid-cols-2">
        <div appReveal>
          <h2 class="text-3xl !text-white md:text-4xl">
            Sabor con <span class="font-display font-normal">identidad</span>
          </h2>
          <!-- TODO: revisar; texto adaptado del catálogo "Sobre nosotros" -->
          <p class="mt-5 text-lg">
            En Trucha Andina transformamos la riqueza de nuestra región en bienestar, nutrición y
            oportunidades reales: damos valor agregado a la trucha y visibilizamos el trabajo de las
            familias productoras locales de Nariño.
          </p>
        </div>
        <ul appReveal class="grid grid-cols-2 gap-4">
          @for (a of atributos; track a.t) {
            <li class="rounded-card text-ink bg-white p-5">
              <p class="text-frambuesa font-bold">{{ a.t }}</p>
              <p class="mt-1 text-sm">{{ a.d }}</p>
            </li>
          }
        </ul>
      </div>
    </section>

    <!-- PREPARACIÓN -->
    <section id="preparacion" class="mx-auto max-w-6xl px-5 py-20">
      <h2 appReveal class="text-center text-3xl md:text-4xl">
        Listo en <span class="acento">minutos</span>
      </h2>
      <ol class="mt-12 grid gap-8 md:grid-cols-3">
        @for (s of pasos; track s.t; let i = $index) {
          <li appReveal class="text-center">
            <span
              class="bg-sol text-ink mx-auto flex h-14 w-14 items-center justify-center rounded-full text-2xl font-bold"
              >{{ i + 1 }}</span
            >
            <h3 class="mt-4 text-lg">{{ s.t }}</h3>
            <p class="mt-1 text-sm">{{ s.d }}</p>
          </li>
        }
      </ol>
    </section>

    <!-- GALERÍA -->
    <section id="galeria" class="bg-crema">
      <div class="mx-auto max-w-6xl px-5 py-20">
        <h2 appReveal class="text-center text-3xl md:text-4xl">
          Nuestra <span class="acento">galería</span>
        </h2>
        <ul class="mt-12 columns-2 gap-4 md:columns-3">
          @for (g of galeria; track g.src) {
            <li appReveal class="mb-4 break-inside-avoid">
              <img
                [src]="g.src"
                [alt]="g.alt"
                [attr.width]="g.w"
                [attr.height]="g.h"
                loading="lazy"
                class="rounded-card w-full object-cover"
              />
            </li>
          }
        </ul>
        <!-- TODO: testimonios de clientes (aún no existen en el material; no se inventan) -->
      </div>
    </section>

    <!-- CONTACTO -->
    <section id="contacto" class="bg-frambuesa text-white">
      <div class="mx-auto max-w-3xl px-5 py-20 text-center">
        <h2 class="text-3xl !text-white md:text-4xl">
          Atrévete a probar una nueva forma de disfrutar la trucha
        </h2>
        <p class="mt-4">Escríbenos y haz tu pedido. Estamos en {{ c.ciudad }}.</p>
        <div class="mt-8 flex flex-wrap justify-center gap-3">
          <a [href]="c.whatsappUrl" target="_blank" rel="noopener" class="btn btn-secundario"
            >WhatsApp {{ c.whatsappLabel }}</a
          >
          <a
            [href]="c.instagramUrl"
            target="_blank"
            rel="noopener"
            class="btn hover:text-frambuesa border border-white text-white hover:bg-white"
            >Instagram &#64;{{ c.instagram }}</a
          >
        </div>
      </div>
    </section>
  `,
})
export class HomeComponent {
  protected readonly c = CONTACT;
  protected readonly filtro = signal<Categoria>('todos');
  protected readonly filtros: { id: Categoria; label: string }[] = [
    { id: 'todos', label: 'Todos' },
    { id: 'chorizo', label: 'Chorizo' },
    { id: 'medallon', label: 'Medallón' },
  ];

  // Presentaciones y precios del Catálogo Trucha Andina (pág. 3-4)
  private readonly productos: Producto[] = [
    {
      id: 'chorizo',
      nombre: 'Chorizo artesanal de trucha',
      img: 'images/chorizo-tabla-madera.webp',
      w: 572,
      h: 1024,
      pos: 'center 40%',
      alt: 'Dos chorizos de trucha dorados sobre una tabla de madera',
      texto:
        'Elaborado con trucha y especias seleccionadas, sin conservantes. Producto precocido: listo para dorar en minutos.',
      presentaciones: [
        { peso: '330 g', precio: '$25.500' },
        { peso: '440 g', precio: '$34.000' },
      ],
    },
    {
      id: 'medallon',
      nombre: 'Medallón andino de trucha',
      img: 'images/hero-medallones-chorizo.webp',
      w: 1000,
      h: 1328,
      pos: 'left 75%',
      alt: 'Pila de medallones de trucha separados con papel sobre una tabla de madera',
      texto:
        'Trucha, avena, aceite de oliva y condimentos. Proteína de alto valor biológico, listo para cocinar directo a la plancha.',
      presentaciones: [
        { peso: '330 g', precio: '$25.500' },
        { peso: '440 g', precio: '$34.000' },
      ],
    },
  ];
  protected readonly visibles = computed(() =>
    this.filtro() === 'todos'
      ? this.productos
      : this.productos.filter((p) => p.id === this.filtro()),
  );

  protected readonly lema = [
    'Trucha de Nariño',
    'Sin conservantes',
    'Hecho a mano',
    'Empacado al vacío',
    'Listo en minutos',
  ];
  protected readonly mini = [
    { src: 'images/chorizo-tabla-madera.webp', alt: 'Chorizo de trucha dorado', label: 'Chorizo' },
    { src: 'images/chorizo-plancha-sarten.webp', alt: 'Chorizos en sartén', label: 'En sartén' },
    {
      src: 'images/chorizo-arepas-limon.webp',
      alt: 'Chorizos con arepas y limón',
      label: 'Con arepas',
    },
  ];
  protected readonly atributos = [
    { t: '100% natural', d: 'Sin conservantes ni aditivos artificiales.' },
    { t: 'Origen Nariño', d: 'Materia prima de productores locales.' },
    { t: 'Artesanal', d: 'Preparado a mano y empacado al vacío.' },
    { t: 'Práctico', d: 'Precocido, se conserva congelado.' },
  ];
  protected readonly pasos = [
    { t: 'Descongela', d: 'Saca el producto del congelador y déjalo listo para cocinar.' },
    { t: 'Dora', d: 'Plancha, sartén o freidora de aire.' },
    { t: 'Comparte', d: 'Acompáñalo con arepas, limón y tu receta favorita.' },
  ];
  // TODO: confirmar tiempos y temperatura de preparación con Trucha Andina

  protected readonly galeria = [
    {
      src: 'images/chorizo-arepas-limon.webp',
      w: 1000,
      h: 964,
      alt: 'Chorizos de trucha con arepas y limón sobre un plato oscuro',
    },
    {
      src: 'images/chorizo-crudo-plato.webp',
      w: 1000,
      h: 1329,
      alt: 'Chorizos de trucha crudos sobre un plato azul',
    },
    {
      src: 'images/chorizo-tabla-madera.webp',
      w: 572,
      h: 1024,
      alt: 'Chorizos de trucha dorados sobre tabla rústica',
    },
    {
      src: 'images/chorizo-plancha-sarten.webp',
      w: 1000,
      h: 1329,
      alt: 'Chorizos de trucha en sartén',
    },
    {
      src: 'images/hero-medallones-chorizo.webp',
      w: 1000,
      h: 1328,
      alt: 'Medallones y chorizos de trucha',
    },
  ];
}
