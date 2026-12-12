import { Directive, ElementRef, OnDestroy, OnInit, inject } from '@angular/core';

/** Adds `.in` once the element scrolls into view. Pair with the `.rv` class. */
@Directive({ selector: '[rv]', host: { class: 'rv' } })
export class RevealDirective implements OnInit, OnDestroy {
  private el = inject(ElementRef<HTMLElement>);
  private io?: IntersectionObserver;

  ngOnInit() {
    const node = this.el.nativeElement as HTMLElement;
    if (typeof IntersectionObserver === 'undefined') { node.classList.add('in'); return; }
    this.io = new IntersectionObserver(entries => {
      for (const e of entries) {
        if (e.isIntersecting) { node.classList.add('in'); this.io?.disconnect(); }
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    this.io.observe(node);
  }

  ngOnDestroy() { this.io?.disconnect(); }
}
