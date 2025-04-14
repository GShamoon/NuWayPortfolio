import { Component, OnInit } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { NgFor, NgIf } from "@angular/common";

import type { Style } from "../../data/type";
import { NavbarComponent } from "../../ui/navbar/navbar.component";
import { StaticService } from "../../services/static.service";

@Component({
    selector: "app-showcase-item",
    imports: [NgIf, NgFor, NavbarComponent],
    templateUrl: "./showcase-item.component.html",
    styleUrl: "./showcase-item.component.css",
})
export class ShowcaseItemComponent implements OnInit {
    style: Style | null = null;

    ngOnInit() {
        const name = this.route.snapshot.paramMap.get("id");
        if (!name) return;

        this.style = this.data.getStyle(name);
    }

    constructor(
        private route: ActivatedRoute,
        public data: StaticService
    ) { }
}

