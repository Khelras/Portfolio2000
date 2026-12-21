import { Component, input } from '@angular/core';

@Component({
    selector: 'app-landing-page',
    imports: [],
    templateUrl: './landing-page.html',
    styleUrl: './landing-page.css',
})
export class LandingPage {
    name = input('n/a');
}
