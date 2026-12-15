import { Component, OnDestroy, computed, effect, inject, signal, untracked } from '@angular/core';
import { LangService } from '../core/lang.service';
import { Action, DemoView, Line, MOOD_DEMO } from '../content/mood-demo';

/** A working miniature of the app's mood flow: pick a mood, see what YOU offers next. */
@Component({
  selector: 'you-mood-demo',
  template: `
    @let c = t();
    <div class="phone" aria-live="polite">
      <div class="screen">
        <svg class="waves" viewBox="0 0 320 660" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 120 C80 80 150 170 320 110 L320 0 L0 0 Z" style="fill: var(--wave-hi)"/>
          <path d="M0 560 C110 500 190 610 320 540 L320 660 L0 660 Z" style="fill: var(--wave-lo)"/>
        </svg>
        <div class="status latin"><span>2:14</span><span class="sig"><i></i><i></i><i></i></span></div>

        @switch (view()) {
          @case ('pick') {
            <div class="pane">
              <p class="scr eyebrow no-rule">{{ c.screen }}</p>
              <h3 class="q">{{ c.heading }}</h3>
              <p class="hint">{{ c.hint }}</p>
              <div class="moods">
                @for (m of c.moods; track $index) {
                  <button type="button" class="mood" (click)="pick($index)">
                    <img [src]="'assets/mood/emo' + ($index + 1) + '.webp'" alt="" width="44" height="44">
                    <span>{{ m }}</span>
                  </button>
                }
              </div>
            </div>
          }
          @case ('logged') {
            @let g = group();
            <div class="pane">
              <button type="button" class="back" (click)="reset()" [attr.aria-label]="c.back">‹</button>
              <div class="logged">
                <img [src]="'assets/mood/emo' + (mood() + 1) + '.webp'" alt="" width="52" height="52">
                <div><small>{{ c.logged }}</small><b>{{ c.moods[mood()] }}</b></div>
              </div>
              <div class="sup" [class.heavy]="heavy()">
                <h3 class="q sm">{{ c.groups[g].title }}</h3>
                <p>{{ c.groups[g].body }}</p>
              </div>
              <div class="acts">
                @for (a of c.groups[g].actions; track a; let first = $first) {
                  <button type="button" class="act" [class.primary]="first" (click)="go(a)">{{ c.actions[a] }}</button>
                }
              </div>
              @if (heavy()) {
                <button type="button" class="help" (click)="toHelp()">{{ c.help }}</button>
              }
            </div>
          }
          @case ('breathe') {
            <div class="pane center">
              <button type="button" class="back" (click)="view.set('logged')" [attr.aria-label]="c.back">‹</button>
              <div class="breath"><span class="ring"></span><span class="core"></span></div>
              <p class="q sm">{{ inhale() ? c.breatheIn : c.breatheOut }}</p>
              <p class="hint">{{ c.breatheNote }}</p>
            </div>
          }
          @case ('journal') {
            <div class="pane">
              <button type="button" class="back" (click)="view.set('logged')" [attr.aria-label]="c.back">‹</button>
              <div class="page">
                <p class="jt">{{ c.journalTitle }} · <img [src]="'assets/mood/emo' + (mood() + 1) + '.webp'" alt="" width="18" height="18"></p>
                <p class="jx">{{ typed() }}<span class="caret"></span></p>
              </div>
              <p class="lock"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>{{ c.journalLock }}</p>
            </div>
          }
          @default {
            <div class="pane chat">
              <div class="chat-h">
                <button type="button" class="back inline" (click)="view.set('logged')" [attr.aria-label]="c.back">‹</button>
                @if (view() === 'dodo') { <img src="assets/dodo_72.webp" alt="" width="30" height="30" class="av"> } @else { <span class="av l"></span> }
                <b>{{ view() === 'dodo' ? c.dodoName : c.listenerName }}</b>
              </div>
              <div class="msgs">
                @for (m of shown(); track $index) {
                  <p class="msg" [class.me]="m.me" [class.dodo]="view() === 'dodo' && !m.me">{{ m.text }}</p>
                }
                @if (typing()) { <p class="msg typing" [class.dodo]="view() === 'dodo'" [attr.aria-label]="c.typing"><i></i><i></i><i></i></p> }
              </div>
              <p class="note">{{ c.exampleNote }}</p>
            </div>
          }
        }
      </div>
    </div>
    <div class="under">
      <p class="small">{{ c.preview }}</p>
      @if (view() !== 'pick') { <button type="button" class="link again" (click)="reset()">{{ c.again }}</button> }
    </div>
  `,
  styles: [`
    :host { display: block; }
    .phone { width: 100%; max-width: 340px; margin-inline: auto; aspect-ratio: 340 / 700; border-radius: 48px; padding: 10px; background: #14191C;
      box-shadow: 0 0 0 1px rgba(255,255,255,.06) inset, 0 50px 80px -40px rgba(20,25,28,.65), 0 30px 40px -30px rgba(109,61,76,.35); }
    .screen { position: relative; height: 100%; border-radius: 39px; overflow: hidden; background: var(--ground); color: var(--ink); }
    .waves { position: absolute; inset: 0; width: 100%; height: 100%; }
    .status { position: relative; display: flex; justify-content: space-between; padding: 14px 26px 0; font-size: .78rem; font-weight: 700; }
    .sig { display: flex; gap: 2px; align-items: flex-end; } .sig i { width: 3px; background: var(--ink); border-radius: 1px; }
    .sig i:nth-child(1) { height: 5px; } .sig i:nth-child(2) { height: 8px; } .sig i:nth-child(3) { height: 11px; }
    .pane { position: absolute; inset: 40px 0 0; padding: 18px 18px 22px; display: flex; flex-direction: column; gap: 10px; animation: in .45s var(--ease); }
    .pane.center { align-items: center; justify-content: center; text-align: center; gap: 14px; }
    @keyframes in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
    .scr { font-size: .66rem; }
    .q { font-family: var(--serif); font-weight: 650; font-size: 1.45rem; line-height: 1.15; letter-spacing: -.025em; }
    .q.sm { font-size: 1.12rem; line-height: 1.25; }
    .hint { font-size: .82rem; color: var(--ink-3); }
    .moods { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-top: auto; }
    .mood { display: grid; justify-items: center; gap: 6px; padding: 12px 4px 10px; border-radius: 18px; border: 1px solid var(--line); background: var(--surface); cursor: pointer;
      font-size: .7rem; line-height: 1.2; color: var(--ink-2); min-height: 98px; transition: transform .2s var(--ease), border-color .2s; }
    .mood img { width: 40px; height: 40px; filter: saturate(.85); transition: transform .25s var(--ease), filter .2s; }
    .mood:hover { border-color: var(--mauve-text); transform: translateY(-2px); }
    .mood:hover img { transform: scale(1.08); filter: none; }
    .back { position: absolute; top: 6px; inset-inline-start: 14px; width: 36px; height: 36px; border-radius: 50%; border: 1px solid var(--line); background: var(--surface); font-size: 1.4rem; line-height: 1; cursor: pointer; display: grid; place-items: center; padding-bottom: 3px; }
    :host-context([dir=rtl]) .back { transform: scaleX(-1); }
    .back.inline { position: static; flex: none; }
    .logged { margin-top: 44px; display: flex; align-items: center; gap: 12px; padding: 14px; border-radius: 20px; background: var(--walnut-soft); }
    .logged small { display: block; font-size: .7rem; color: var(--ink-3); }
    .logged b { font-size: .98rem; }
    .sup { padding: 16px; border-radius: 20px; background: var(--surface); border: 1px solid var(--line); display: grid; gap: 6px; }
    .sup.heavy { border-color: color-mix(in srgb, var(--mauve-text) 40%, transparent); }
    .sup p { font-size: .86rem; color: var(--ink-2); line-height: 1.45; }
    .acts { display: grid; gap: 8px; margin-top: auto; }
    .act { min-height: 46px; border-radius: 999px; border: 1px solid var(--line-2); background: var(--surface); font-weight: 650; font-size: .9rem; cursor: pointer; }
    .act.primary { background: var(--mauve); color: var(--mauve-ink); border-color: transparent; }
    .help { background: none; border: 0; color: var(--mauve-text); font-size: .8rem; font-weight: 650; text-decoration: underline; text-underline-offset: 3px; cursor: pointer; }
    .breath { position: relative; width: 170px; height: 170px; display: grid; place-items: center; }
    .ring { position: absolute; inset: 0; border-radius: 50%; border: 1px solid var(--line-2); }
    .core { width: 60%; height: 60%; border-radius: 50%; background: radial-gradient(circle at 40% 35%, color-mix(in srgb, var(--sage) 70%, white), var(--sage)); animation: breathe 10s ease-in-out infinite; }
    @keyframes breathe { 0% { transform: scale(.62); } 40% { transform: scale(1.62); } 100% { transform: scale(.62); } }
    .page { margin-top: 44px; flex: 1; padding: 18px; border-radius: 20px; background: var(--surface); border: 1px solid var(--line);
      background-image: repeating-linear-gradient(to bottom, transparent 0 27px, var(--line) 27px 28px); background-position: 0 52px; }
    .jt { display: flex; align-items: center; gap: 6px; font-size: .74rem; font-weight: 700; color: var(--walnut-text); margin-bottom: 8px; }
    .jx { font-family: var(--serif); font-size: .95rem; line-height: 28px; }
    .caret { display: inline-block; width: 1.5px; height: 1em; background: var(--walnut); margin-inline-start: 2px; vertical-align: -2px; animation: blink 1s steps(1) infinite; }
    @keyframes blink { 50% { opacity: 0; } }
    .lock { display: flex; align-items: center; justify-content: center; gap: 6px; font-size: .78rem; color: var(--walnut-text); font-weight: 650; }
    .chat { gap: 0; padding: 8px 0 0; }
    .chat-h { display: flex; align-items: center; gap: 10px; padding: 4px 14px 12px; border-bottom: 1px solid var(--line); font-size: .9rem; }
    .av { width: 30px; height: 30px; border-radius: 50%; background: var(--surface); }
    .av.l { background: var(--mauve); box-shadow: inset 0 0 0 7px var(--mauve), inset 0 0 0 30px var(--mauve-soft); }
    .msgs { flex: 1; overflow: hidden; display: flex; flex-direction: column; justify-content: flex-end; gap: 8px; padding: 14px; }
    .msg { max-width: 82%; padding: 9px 13px; border-radius: 18px 18px 18px 6px; background: var(--mauve); color: var(--mauve-ink); font-size: .86rem; line-height: 1.4; animation: in .35s var(--ease); }
    .msg.dodo { background: var(--surface); color: var(--ink); border: 1px solid var(--line); }
    .msg.me { align-self: flex-end; background: var(--walnut-soft); color: var(--ink); border-radius: 18px 18px 6px 18px; }
    .typing { display: flex; gap: 4px; padding: 13px 14px; width: fit-content; }
    .typing i { width: 6px; height: 6px; border-radius: 50%; background: currentColor; opacity: .5; animation: dot 1.2s infinite; }
    .typing i:nth-child(2) { animation-delay: .15s; } .typing i:nth-child(3) { animation-delay: .3s; }
    @keyframes dot { 0%, 60%, 100% { transform: none; opacity: .4; } 30% { transform: translateY(-3px); opacity: .9; } }
    .note { font-size: .7rem; color: var(--ink-3); text-align: center; padding: 8px 14px 18px; }
    .under { display: grid; justify-items: center; gap: 6px; margin-top: 18px; text-align: center; }
    .again { background: none; border: 0; cursor: pointer; font-weight: 650; color: var(--mauve-text); }
    :host-context([dir=rtl]) .q { font-family: var(--urdu); font-size: 1.35rem; line-height: 1.9; }
    :host-context([dir=rtl]) .q.sm { font-size: 1.1rem; }
    :host-context([dir=rtl]) .mood { font-size: .66rem; line-height: 1.8; }
    :host-context([dir=rtl]) .msg, :host-context([dir=rtl]) .sup p, :host-context([dir=rtl]) .jx { line-height: 2; font-family: var(--urdu); }
    :host-context([dir=rtl]) .jx { font-size: .95rem; line-height: 28px; }
    :host-context([dir=rtl]) .msg.me { border-radius: 18px 18px 18px 6px; }
    :host-context([dir=rtl]) .msg:not(.me) { border-radius: 18px 18px 6px 18px; }
    @media (prefers-reduced-motion: reduce) { .core { animation: none; transform: scale(1.1); } .pane, .msg { animation: none; } }
  `],
})
export class MoodDemoComponent implements OnDestroy {
  private lang = inject(LangService);
  t = computed(() => this.lang.pick(MOOD_DEMO));

  view = signal<DemoView>('pick');
  mood = signal(0);
  group = computed(() => (this.mood() <= 3 ? 'lighter' : this.mood() === 4 ? 'between' : 'heavier') as 'lighter' | 'between' | 'heavier');
  heavy = computed(() => this.group() === 'heavier');

  shown = signal<Line[]>([]);
  typing = signal(false);
  typed = signal('');
  inhale = signal(true);
  private timers: ReturnType<typeof setTimeout>[] = [];

  constructor() {
    // Switching language mid-demo starts over, so the copy always matches.
    effect(() => { this.lang.lang(); untracked(() => this.reset()); });
  }

  pick(i: number) { this.clear(); this.mood.set(i); this.view.set('logged'); }

  reset() { this.clear(); this.view.set('pick'); }

  go(a: Action) {
    this.clear();
    this.view.set(a);
    const c = this.t();
    if (a === 'listener') this.play(c.listenerChat);
    if (a === 'dodo') this.play(this.heavy() || this.group() === 'between' ? c.dodoHeavy : c.dodoLight);
    if (a === 'breathe') this.breathe();
    if (a === 'journal') this.type(this.group() === 'lighter' ? c.journalLight : c.journalHeavy);
  }

  toHelp() { document.getElementById('help')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }

  private play(lines: Line[]) {
    this.shown.set([]);
    let at = 350;
    lines.forEach(l => {
      if (!l.me) {
        this.later(at, () => this.typing.set(true));
        at += 1300;
      }
      this.later(at, () => { this.typing.set(false); this.shown.update(s => [...s, l]); });
      at += l.me ? 1500 : 1100;
    });
  }

  private breathe() {
    this.inhale.set(true);
    const cycle = () => {
      this.inhale.set(true);
      this.later(4000, () => this.inhale.set(false));
      this.later(10000, cycle);
    };
    cycle();
  }

  private type(text: string) {
    this.typed.set('');
    const chars = Array.from(text);
    chars.forEach((_, i) => this.later(300 + i * 38, () => this.typed.set(chars.slice(0, i + 1).join(''))));
  }

  private later(ms: number, fn: () => void) { this.timers.push(setTimeout(fn, ms)); }
  private clear() { this.timers.forEach(clearTimeout); this.timers = []; this.typing.set(false); this.shown.set([]); }

  ngOnDestroy() { this.clear(); }
}
