import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TRIP_ROUTES } from '../../data/routes.data';
import { BoardBarComponent } from '../../components/route-bar/board-bar.component';

@Component({
  selector: 'app-index-page',
  standalone: true,
  imports: [RouterLink, BoardBarComponent],
  template: `
    <app-board-bar></app-board-bar>

    <header class="hero">
      <div class="wrap">
        <div class="eyebrow">Vertrek uit Nederland · Geen vluchten · Geen lange overtochten</div>
        <h1>Twee weken <em>over land</em> in oktober.</h1>
        <p class="lede">
          Routes voor een groep vrienden, allemaal bereikbaar per trein of auto vanuit
          Nederland, zonder vliegtuig of lange boottocht. Kies hieronder een route voor het
          volledige programma, weerinformatie en foto’s.
        </p>
        <div class="constraints">
          <span class="pill">Niet vliegen</span>
          <span class="pill">Geen lange boottochten</span>
          <span class="pill">~2 weken</span>
          <span class="pill">Vertrek in oktober</span>
          <span class="pill">Groep vrienden</span>
        </div>
      </div>
    </header>

    <section class="board">
      <div class="wrap">
        <div class="board-head">
          <span>No.</span>
          <span>Route</span>
          <span>Via</span>
          <span>Okt. temp.</span>
          <span></span>
        </div>

        @for (route of routes; track route.slug) {
          <a class="route-row" [routerLink]="['/', route.slug]">
            <span class="no">{{ route.no }}</span>
            <span class="name">{{ route.name }}<span class="sub">{{ route.sub }}</span></span>
            <span class="code">{{ route.code }}</span>
            <span class="temp">{{ route.temp }}</span>
            <span class="status">bekijk</span>
          </a>
        }
      </div>
    </section>

    <div class="index-foot">
      <div class="wrap">
        Bij alle routes is waar mogelijk uitgegaan van treinreizen vanuit Nederland; voor de
        Balkantrajecten staat aangegeven wanneer een auto nodig is. Langere trajecten
        (Scandinavië, Transsylvanië) zijn verdeeld over twee reisdagen — plan een overnachting
        in plaats van alles achter elkaar af te leggen. De weercijfers zijn gebruikelijke
        waarden voor oktober, geen voorspellingen.
      </div>
    </div>
  `,
})
export class IndexPageComponent {
  routes = TRIP_ROUTES;
}
