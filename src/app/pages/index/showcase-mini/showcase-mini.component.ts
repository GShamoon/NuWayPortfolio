import { Component } from "@angular/core";
import { NgFor } from "@angular/common";
import { RouterLink } from "@angular/router";

import { ShowcaseItemComponent } from "../../../ui/showcase-item/showcase-item.component";
import { StaticService } from "../../../services/static.service";

@Component({
    selector: "app-showcase-mini",
    imports: [NgFor, RouterLink, ShowcaseItemComponent],
    templateUrl: "./showcase-mini.component.html",
    styleUrl: "./showcase-mini.component.css",
})
export class ShowcaseComponent {
    constructor(public data: StaticService) { }
}
