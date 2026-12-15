import { Component, input, signal } from '@angular/core';
import { EMAIL, mailto } from '../core/links';

export interface FormField {
  name: string;
  label: string;
  type: 'text' | 'email' | 'number' | 'select' | 'textarea';
  options?: string[];
  required?: boolean;
  wide?: boolean;
  placeholder?: string;
}

export interface FormCopy {
  subject: string;
  submit: string;
  note: string;
  sent: string;
  fields: FormField[];
}

/** No server, no tracking: the form writes an email in the visitor's own mail app. */
@Component({
  selector: 'you-contact-form',
  template: `
    @let c = copy();
    <form class="cf" (submit)="send($event, c)" novalidate>
      <div class="grid">
        @for (f of c.fields; track f.name) {
          <div class="field" [class.wide]="f.wide || f.type === 'textarea'">
            <label [for]="id + f.name">{{ f.label }}@if (f.required) { <span aria-hidden="true"> *</span> }</label>
            @switch (f.type) {
              @case ('select') {
                <select [id]="id + f.name" [name]="f.name" [required]="!!f.required">
                  @for (o of f.options; track o) { <option [value]="o">{{ o }}</option> }
                </select>
              }
              @case ('textarea') { <textarea [id]="id + f.name" [name]="f.name" [placeholder]="f.placeholder ?? ''" [required]="!!f.required"></textarea> }
              @default { <input [id]="id + f.name" [name]="f.name" [type]="f.type" [placeholder]="f.placeholder ?? ''" [required]="!!f.required" [attr.dir]="f.type === 'email' ? 'ltr' : null"> }
            }
          </div>
        }
      </div>
      <div class="end">
        <button class="btn" type="submit">{{ c.submit }} <span>→</span></button>
        <p class="small">{{ sent() ? c.sent : c.note }} <a class="link latin" [href]="'mailto:' + to()">{{ to() }}</a></p>
      </div>
      @if (missing()) { <p class="err" role="alert">{{ missing() }}</p> }
    </form>
  `,
  styles: [`
    .cf { display: grid; gap: 22px; }
    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    .wide { grid-column: 1 / -1; }
    .end { display: flex; align-items: center; gap: 22px; flex-wrap: wrap; }
    .end .small { max-width: 30em; }
    .err { color: var(--danger); font-size: .9rem; }
    @media (max-width: 640px) { .grid { grid-template-columns: 1fr; } }
  `],
})
export class ContactFormComponent {
  copy = input.required<FormCopy>();
  to = input<string>(EMAIL);
  id = 'cf' + Math.random().toString(36).slice(2, 7) + '-';
  sent = signal(false);
  missing = signal('');

  send(e: Event, c: FormCopy) {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const data = new FormData(form);
    const empty = c.fields.find(f => f.required && !String(data.get(f.name) ?? '').trim());
    if (empty) {
      this.missing.set(`${empty.label} *`);
      (form.elements.namedItem(empty.name) as HTMLElement | null)?.focus();
      return;
    }
    this.missing.set('');
    const body = c.fields.map(f => `${f.label}: ${String(data.get(f.name) ?? '').trim()}`).join('\n\n');
    window.location.href = mailto(c.subject, body, this.to());
    this.sent.set(true);
  }
}
