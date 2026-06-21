import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  imports: [],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss'
})
export class HeroComponent {
  showBetaMessage: boolean = false;

  onGooglePlayClick() {
    this.showBetaMessage = true;
    setTimeout(() => {
      this.showBetaMessage = false;
    }, 4000);
  }

  scrollToFeatures() {
    document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
  }
}
