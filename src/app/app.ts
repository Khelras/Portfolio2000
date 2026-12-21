import { Component, signal } from '@angular/core';
import { LandingPage } from './landing-page/landing-page';

@Component({
    selector: 'app-root',
    standalone: true,
    templateUrl: './app.html',
    styleUrls: ['./app.css'],
    imports: [LandingPage],
})
export class App {
    name = signal('Angelo');
}
