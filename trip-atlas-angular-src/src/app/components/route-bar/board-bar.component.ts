import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-board-bar',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="board-bar">
      <div class="wrap">
        <a class="mark" routerLink="/">Overland Atlas</a>
        @if (showBack) {
          <a class="back" routerLink="/">← Alle routes</a>
        } @else {
          <nav>
            <span style="color:var(--paper-dim)">11 routes · okt · 2 weken</span>
          </nav>
        }
      </div>
    </div>
  `,
})
export class BoardBarComponent {
  @Input() showBack = false;
}
