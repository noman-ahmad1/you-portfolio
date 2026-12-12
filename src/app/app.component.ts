import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './shared/header.component';
import { FooterComponent } from './shared/footer.component';
import { CrisisComponent } from './shared/crisis.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, FooterComponent, CrisisComponent],
  template: `
    <you-header />
    <main id="main" tabindex="-1"><router-outlet /></main>
    <you-crisis />
    <you-footer />
  `,
  styles: [`main { display: block; outline: none; }`],
})
export class AppComponent {}
