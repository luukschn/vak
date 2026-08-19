import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface VoteOption {
  value: number;
  label: string;
}

const OPTIONS: VoteOption[] = [
  { value: 1, label: 'Dit wil ik niet' },
  { value: 2, label: 'Dit klinkt goed - laten we het verder uitzoeken' },
];

const NAME_KEY = 'overland-atlas-voter-name';

@Component({
  selector: 'app-vote-widget',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="section-head">
      <span class="idx">Stem</span>
      <span class="rule"></span>
      <h2>Wat vind je van deze route?</h2>
    </div>
    <div class="vote-widget">
      <div class="vote-name-row">
        @if (editingName) {
          <input
            class="vote-name-input"
            [(ngModel)]="nameDraft"
            (keyup.enter)="saveName()"
            placeholder="Jouw naam"
            maxlength="40"
            autofocus
          />
          <button class="vote-name-save" (click)="saveName()" [disabled]="!nameDraft.trim()">Opslaan</button>
        } @else {
          <span class="vote-name-label">Stemmen als <b>{{ voterName }}</b></span>
          <button class="vote-name-change" (click)="startEditName()">niet jij? wijzig</button>
        }
      </div>

      @for (opt of options; track opt.value) {
        <button
          class="vote-row"
          [class.selected]="myChoice === opt.value"
          [disabled]="submitting || !voterName"
          (click)="vote(opt.value)"
        >
          @if (counts) {
            <span class="vote-fill" [style.width.%]="pct(opt.value)"></span>
          }
          <span class="vote-label">{{ opt.label }}</span>
          @if (counts) {
            <span class="vote-count">{{ countFor(opt.value) }}</span>
          }
        </button>
      }
      @if (!voterName) {
        <div class="vote-hint">Vul je naam in om te stemmen.</div>
      }
      @if (error) {
        <div class="vote-error">Stemmen lukte niet - probeer het straks nog eens.</div>
      }
    </div>
  `,
  styles: [`
    .vote-widget{
      display:flex;
      flex-direction:column;
      gap:8px;
      margin:0 0 60px;
    }
    .vote-name-row{
      display:flex;
      align-items:center;
      gap:10px;
      margin-bottom:6px;
      font-family:var(--mono);
      font-size:.8rem;
      color:var(--muted);
    }
    .vote-name-label b{ color:var(--paper-dim); font-weight:600; }
    .vote-name-change, .vote-name-save{
      background:transparent;
      border:none;
      color:var(--brass-dim);
      font-family:var(--mono);
      font-size:.8rem;
      cursor:pointer;
      padding:0;
    }
    .vote-name-change:hover, .vote-name-save:hover:not(:disabled){ color:var(--brass); }
    .vote-name-save:disabled{ opacity:.5; cursor:default; }
    .vote-name-input{
      background:var(--ink-2);
      border:1px solid var(--line);
      border-radius:3px;
      color:var(--paper);
      font:inherit;
      font-size:.85rem;
      padding:6px 10px;
      min-width:180px;
    }
    .vote-name-input:focus{ outline:none; border-color:var(--brass-dim); }
    .vote-row{
      position:relative;
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:14px;
      width:100%;
      text-align:left;
      background:var(--ink-2);
      border:1px solid var(--line);
      border-radius:4px;
      color:var(--paper-dim);
      font:inherit;
      font-size:.95rem;
      padding:14px 16px;
      cursor:pointer;
      overflow:hidden;
      transition:border-color .15s ease;
    }
    .vote-row:hover:not(:disabled){ border-color:var(--brass-dim); }
    .vote-row.selected{ border-color:var(--brass); color:var(--paper); }
    .vote-row:disabled{ cursor:default; }
    .vote-row:disabled:not(.selected){ opacity:.6; }
    .vote-fill{
      position:absolute;
      inset:0;
      background:var(--brass);
      opacity:.14;
      width:0;
      transition:width .35s ease;
    }
    .vote-label{ position:relative; z-index:1; }
    .vote-count{
      position:relative;
      z-index:1;
      font-family:var(--mono);
      font-size:.8rem;
      color:var(--muted);
      min-width:1.5em;
      text-align:right;
    }
    .vote-hint, .vote-error{
      font-family:var(--mono);
      font-size:.8rem;
      margin-top:4px;
    }
    .vote-hint{ color:var(--muted); }
    .vote-error{ color:var(--rust); }
  `],
})
export class VoteWidgetComponent implements OnChanges {
  @Input({ required: true }) slug!: string;

  options = OPTIONS;
  counts: Record<number, number> | null = null;
  myChoice: number | null = null;
  submitting = false;
  error = false;

  voterName = '';
  editingName = false;
  nameDraft = '';

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['slug']) {
      this.counts = null;
      this.myChoice = null;
      this.error = false;
      this.voterName = (localStorage.getItem(NAME_KEY) ?? '').trim();
      this.editingName = !this.voterName;
      this.nameDraft = this.voterName;
      this.load();
    }
  }

  startEditName(): void {
    this.nameDraft = this.voterName;
    this.editingName = true;
  }

  saveName(): void {
    const name = this.nameDraft.trim();
    if (!name) return;
    this.voterName = name;
    this.editingName = false;
    localStorage.setItem(NAME_KEY, name);
    this.load();
  }

  private async load(): Promise<void> {
    try {
      const params = new URLSearchParams({ slug: this.slug });
      if (this.voterName) params.set('voterId', this.voterName);
      const res = await fetch(`/api/vote.php?${params.toString()}`);
      if (!res.ok) throw new Error('bad response');
      const data = await res.json();
      this.counts = data.counts;
      this.myChoice = data.mine ?? null;
    } catch {
      this.error = true;
    }
  }

  async vote(choice: number): Promise<void> {
    if (this.submitting || !this.voterName) return;
    this.submitting = true;
    this.error = false;
    const previous = this.myChoice;
    this.myChoice = choice;
    try {
      const res = await fetch('/api/vote.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug: this.slug, voterId: this.voterName, choice }),
      });
      if (!res.ok) throw new Error('bad response');
      const data = await res.json();
      this.counts = data.counts;
    } catch {
      this.myChoice = previous;
      this.error = true;
    } finally {
      this.submitting = false;
    }
  }

  private total(): number {
    if (!this.counts) return 0;
    return Object.values(this.counts).reduce((a, b) => a + b, 0);
  }

  pct(value: number): number {
    const total = this.total();
    if (!total) return 0;
    return (this.countFor(value) / total) * 100;
  }

  countFor(value: number): number {
    return this.counts?.[value] ?? 0;
  }
}
