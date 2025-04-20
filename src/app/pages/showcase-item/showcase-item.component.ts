import { Component, OnInit } from "@angular/core";
import { ActivatedRoute, RouterLink } from "@angular/router";
import { NgFor, NgIf } from "@angular/common";

import type { Style } from "../../data/type";
import { NavbarComponent } from "../../ui/navbar/navbar.component";
import { StaticService } from "../../services/static.service";
import { NotFoundComponent } from "../not-found/not-found.component";

@Component({
    selector: "app-showcase-item",
    imports: [NgIf, NgFor, NavbarComponent, NotFoundComponent, RouterLink],
    templateUrl: "./showcase-item.component.html",
    styleUrl: "./showcase-item.component.css",
})
export class ShowcaseItemComponent implements OnInit {
    style: Style | null = null;
    loaded = false;

    ngOnInit() {
        const name = this.route.snapshot.paramMap.get("id");

        if (!name) {
            this.loaded = true;
            return;
        }

        this.data.getData().subscribe((data) => {
            this.style = data.styles.find(s => s.title == name) || null;
            this.loaded = true;
        });
    }

    constructor(
        private route: ActivatedRoute,
        public data: StaticService
    ) { }


    getBg() {
        if (!this.style) return "";

        return `
            background: url('/assets/${this.style.img}');
            background-repeat: no-repeat;
            background-attachment: fixed;
            background-position: center;
            background-size: cover;
        `;
    }

    getImg(img: string) {
        if (!this.style) return "";

        return `
            background: url('/assets/${img}');
            background-repeat: no-repeat;
            background-attachment: fixed;
            background-position: center;
            background-size: cover;
        `;
    }
}

