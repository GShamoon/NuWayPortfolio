import { NgIf } from "@angular/common";
import { Component, Input } from "@angular/core";

@Component({
    selector: "app-showcase-item",
    imports: [NgIf],
    templateUrl: "./showcase-item.component.html",
    styleUrl: "./showcase-item.component.css",
})
export class ShowcaseItemComponent {
    @Input() title = "";
    @Input() img = "";
    @Input() price: Number | null = 0.0;
    @Input() tag: String | null = "";

    getBg() {
        return `
            background: url('/assets/${this.img}');
            background-repeat: no-repeat;
            background-attachment: fixed;
            background-position: center;
            background-size: cover;
        `;
    }
}
