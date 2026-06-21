import { Component } from '@angular/core';

@Component({
  selector: 'app-faq',
  imports: [],
  templateUrl: './faq.component.html',
  styleUrl: './faq.component.scss'
})
export class FaqComponent {
  faqs = [
    {
      question: 'Is the app really free?',
      answer: 'Yes, the core features of our app—including daily mood tracking, private journaling, and our peer-to-peer volunteer community—are completely free. We deeply believe that fundamental mental health support should be accessible to everyone. While we may introduce optional, premium tools in the future to help sustain the platform, your primary support network will always remain free.'
    },
    {
      question: 'Who are the volunteer listeners?',
      answer: 'Our volunteer listeners are compassionate individuals dedicated to providing a supportive ear. Many are psychology students gaining valuable experience, while others are trained volunteers passionate about mental well-being.'
    },
    {
      question: 'Is my journal completely private?',
      answer: 'Absolutely. Your journal entries are completely private. We use industry-standard encryption to ensure that only you have access to your personal thoughts and reflections.'
    },
    {
      question: 'How do I get access to the Closed Beta?',
      answer: 'You can get access to our Closed Beta by joining the waitlist on our homepage. We are rolling out access in batches to ensure a smooth and supportive experience for all early users.'
    }
  ];
}
