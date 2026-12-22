import { Component, signal } from '@angular/core';
import { NavBar } from './nav-bar/nav-bar';
import { LandingPage } from './landing-page/landing-page';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [NavBar,LandingPage],
    templateUrl: './app.html',
    styleUrls: ['./app.css'],
})
export class App {
    name = signal('Angelo');
}
