import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LangService } from '../../core/lang.service';
import { pageContent } from '../../core/page';
import { RevealDirective } from '../../core/reveal.directive';
import { HOME } from '../../content/home';
import { JaliComponent } from '../../shared/jali.component';
import { PlayButtonComponent } from '../../shared/play-button.component';
import { MoodDemoComponent } from '../../shared/mood-demo.component';
import { FeatureExplorerComponent } from '../../shared/feature-explorer.component';

@Component({
  selector: 'you-home',
  imports: [RouterLink, RevealDirective, JaliComponent, PlayButtonComponent, MoodDemoComponent, FeatureExplorerComponent],
  templateUrl: './home.page.html',
  styleUrl: './home.page.css',
})
export class HomePage {
  lang = inject(LangService);
  t = pageContent(HOME, '/');
  base = (p: string) => p.split('#')[0];
  frag = (p: string) => p.split('#')[1];
}
