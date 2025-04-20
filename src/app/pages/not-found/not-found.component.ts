import { Component, Input } from '@angular/core';
import { NavbarComponent } from '../../ui/navbar/navbar.component';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-not-found',
    imports: [NavbarComponent, RouterLink],
    templateUrl: './not-found.component.html',
    styleUrl: './not-found.component.css'
})
export class NotFoundComponent {
    @Input() message = "Page not found!";
    @Input() href = "/";
}
