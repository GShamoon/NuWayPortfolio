import { NgFor } from "@angular/common";
import { Component, Input } from "@angular/core";

@Component({
    selector: "app-post-item",
    imports: [NgFor],
    templateUrl: "./post-item.component.html",
    styleUrl: "./post-item.component.css",
})
export class PostItemComponent {
    @Input() description = "";
    @Input() tags: String[] = [];
    @Input() image = "";
    @Input() link = "";

    getBg() {
        return `
            background: url('/assets/${this.image}');
            background-repeat: no-repeat;
            background-attachment: fixed;
            background-position: center;
            background-size: cover;
        `;
    }
}
