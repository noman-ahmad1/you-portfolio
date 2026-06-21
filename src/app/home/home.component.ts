import { Component } from '@angular/core';
import { HeroComponent } from '../hero/hero.component';
import { FeaturesComponent } from '../features/features.component';
import { VolunteerComponent } from '../volunteer/volunteer.component';
import { HowItWorksComponent } from '../how-it-works/how-it-works.component';
import { FaqComponent } from '../faq/faq.component';

@Component({
  selector: 'app-home',
  imports: [HeroComponent, HowItWorksComponent, FeaturesComponent, VolunteerComponent, FaqComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

}
