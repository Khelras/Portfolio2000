import { Component, signal } from '@angular/core';

@Component({
    selector: 'app-root',
    // template: `<p>Hello World!</p>`,
    standalone: true,
    templateUrl: './app.html',
    styleUrls: ['./app.css'],
    // styles: [''],
})
export class App {
    name = signal('Angelo');
}
