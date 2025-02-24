import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

import { ShowcaseItemComponent } from '../../ui/showcase-item/showcase-item.component';
import { StaticService } from '../../services/static.service';

@Component({
    selector: 'app-showcase',
    imports: [
        NgFor,
        ShowcaseItemComponent
    ],

    templateUrl: './showcase.component.html',
    styleUrl: './showcase.component.css'
})
export class ShowcaseComponent {
    constructor(
        public data: StaticService
    ) { }
}
