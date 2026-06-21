import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { JourneyComponent } from './journey/journey.component';
import { PartnerComponent } from './partner/partner.component';
import { VolunteerHubComponent } from './volunteer-hub/volunteer-hub.component';
import { PrivacyPolicyComponent } from './privacy-policy/privacy-policy.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'journey', component: JourneyComponent },
  { path: 'partner', component: PartnerComponent },
  { path: 'volunteers', component: VolunteerHubComponent },
  { path: 'privacy', component: PrivacyPolicyComponent },
  { path: '**', redirectTo: '' }
];
