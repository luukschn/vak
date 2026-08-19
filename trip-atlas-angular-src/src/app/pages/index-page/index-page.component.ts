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
        <div class="eyebrow">Departing the Netherlands · No flights · No long crossings</div>
        <h1>Two weeks, <em>overland</em>, in October.</h1>
        <p class="lede">
          Seven routes for a group of friends, all reachable by train or car from the
          Netherlands, none of them requiring a plane or a long boat crossing. Pick a board
          below to see the full itinerary, weather notes, and photos.
        </p>
        <div class="constraints">
          <span class="pill">No flying</span>
          <span class="pill">No long boat crossings</span>
          <span class="pill">~2 weeks</span>
          <span class="pill">October departure</span>
          <span class="pill">Group of friends</span>
        </div>
      </div>
    </header>

    <section class="board">
      <div class="wrap">
        <div class="board-head">
          <span>No.</span>
          <span>Route</span>
          <span>Via</span>
          <span>Oct. temps</span>
          <span></span>
        </div>

        @for (route of routes; track route.slug) {
          <a class="route-row" [routerLink]="['/', route.slug]">
            <span class="no">{{ route.no }}</span>
            <span class="name">{{ route.name }}<span class="sub">{{ route.sub }}</span></span>
            <span class="code">{{ route.code }}</span>
            <span class="temp">{{ route.temp }}</span>
            <span class="status">view</span>
          </a>
        }
      </div>
    </section>

    <div class="index-foot">
      <div class="wrap">
        All routes assume train travel from the Netherlands where possible, with car travel
        noted for the Balkan legs. Longer legs (Scandinavia, Transylvania) are shown split
        across two travel days — build in an overnight stop rather than pushing straight
        through. Weather figures are typical October ranges, not forecasts.
      </div>
    </div>
  `,
})
export class IndexPageComponent {
  routes = TRIP_ROUTES;
}
