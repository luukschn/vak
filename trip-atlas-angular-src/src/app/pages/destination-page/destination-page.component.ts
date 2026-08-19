import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink, Router } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { TripRoute, getRouteBySlug, getAdjacentSlugs } from '../../data/routes.data';
import { BoardBarComponent } from '../../components/route-bar/board-bar.component';
import { VoteWidgetComponent } from '../../components/vote-widget/vote-widget.component';

@Component({
  selector: 'app-destination-page',
  standalone: true,
  imports: [RouterLink, BoardBarComponent, VoteWidgetComponent],
  template: `
    @if (route) {
      <app-board-bar [showBack]="true"></app-board-bar>

      <section class="dest-hero">
        <img class="hero-img" [src]="route.heroImage" [alt]="route.heroAlt" />
        <div class="hero-overlay">
          <div class="wrap hero-text">
            <div class="eyebrow">Route {{ route.no }} · {{ route.code }}</div>
            <h1>{{ route.name }}</h1>
            <p class="tag">{{ route.tag }}</p>
          </div>
        </div>
      </section>

      <div class="wrap">
        <div class="routeline-wrap">
          <div class="routeline">
            @for (stop of route.stops; track stop.name + stop.days) {
              <div class="seg">
                <div class="dot"></div>
                <div class="stop-label"><b>{{ stop.name }}</b>{{ stop.days }}</div>
              </div>
            }
          </div>
        </div>

        <div class="weatherstrip">
          @for (w of route.weather; track w.label) {
            <div class="wcol">
              <div class="label">{{ w.label }}</div>
              <div class="val">{{ w.val }}</div>
              <div class="note">{{ w.note }}</div>
            </div>
          }
        </div>

        <div class="section-head">
          <span class="idx">Programma</span>
          <span class="rule"></span>
          <h2>Dag voor dag</h2>
        </div>

        @for (day of route.days; track day.num) {
          <div class="day">
            <div class="daymark"><span class="num">{{ day.num }}</span></div>
            <div>
              <h3>{{ day.title }}</h3>
              <p>{{ day.text }}</p>
            </div>
          </div>
        }

        <div class="section-head">
          <span class="idx">Galerij</span>
          <span class="rule"></span>
          <h2>Onderweg</h2>
        </div>
        <div class="gallery">
          @for (g of route.gallery; track g.img) {
            <figure>
              <img [src]="g.img" [alt]="g.alt" />
              <figcaption>{{ g.caption }}</figcaption>
            </figure>
          }
        </div>

        <div class="notebox">
          <b>Ideaal voor</b>
          {{ route.goodFor }}
        </div>

        <app-vote-widget [slug]="route.slug"></app-vote-widget>

        <div class="pagefoot">
          @if (prev) {
            <a [routerLink]="['/', prev.slug]">← {{ prev.name }}</a>
          } @else {
            <span></span>
          }
          @if (next) {
            <a [routerLink]="['/', next.slug]">Volgende: {{ next.name }} →</a>
          } @else {
            <a class="to-index" routerLink="/">Terug naar alle routes →</a>
          }
        </div>
      </div>
    }
  `,
})
export class DestinationPageComponent implements OnInit {
  route?: TripRoute;
  prev?: TripRoute;
  next?: TripRoute;

  constructor(
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private titleService: Title
  ) {}

  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe((params) => {
      const slug = params.get('slug') ?? '';
      const found = getRouteBySlug(slug);
      if (!found) {
        this.router.navigate(['/']);
        return;
      }
      this.route = found;
      this.titleService.setTitle(`${found.name} — Overland Atlas`);
      const adj = getAdjacentSlugs(slug);
      this.prev = adj.prev;
      this.next = adj.next;
    });
  }
}
