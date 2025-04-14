import { Component } from "@angular/core";
import { FormControl, ReactiveFormsModule } from "@angular/forms";
import { RouterLink } from "@angular/router";
import { NgFor, NgIf } from "@angular/common";

import type { Style } from "../../data/type";
import { NavbarComponent } from "../../ui/navbar/navbar.component";
import { ShowcaseItemComponent } from "../../ui/showcase-item/showcase-item.component";
import { StaticService } from "../../services/static.service";

import Fuse from "fuse.js";

@Component({
    selector: "app-showcase",
    imports: [NgFor, NgIf, RouterLink, ReactiveFormsModule, NavbarComponent, ShowcaseItemComponent],
    templateUrl: "./showcase.component.html",
    styleUrl: "./showcase.component.css",
})
export class ShowcaseComponent {
    searchInterval: ReturnType<typeof setTimeout> | null = null;
    results: Style[] = [];
    filtered: Style[] = [];
    adapter: Fuse<Style> | null = null;
    loading = true;

    query = new FormControl("");

    constructor(public data: StaticService) {
        this.results = this.data.getStyles();
        this.adapter = new Fuse(this.results, {
            keys: ["title", "tag", "price"]
        });

        this.filter();
    }

    filter() {
        this.loading = false;

        if (!this.adapter) return;
        if (!this.query.value) {
            this.filtered = this.results.slice();
            return;
        }

        this.filtered = this.adapter.search(this.query.value).map(i => i.item);
    }

    search() {
        this.loading = true;
        if (this.searchInterval) clearTimeout(this.searchInterval);

        this.searchInterval = setTimeout(() => {
            this.filtered = [];
            this.filter();
        }, 200);
    }
}
