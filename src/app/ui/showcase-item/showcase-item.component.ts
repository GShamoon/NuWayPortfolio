import { Component, Input } from "@angular/core";

@Component({
    selector: "app-showcase-item",
    imports: [],
    templateUrl: "./showcase-item.component.html",
    styleUrl: "./showcase-item.component.css",
})
export class ShowcaseItemComponent {
    @Input() title = "";
    @Input() img = "";
    @Input() price = 0.0;
    @Input() tag: String | null = "";

    // TODO: Dynamic pictures
    getBg() {
        return `
            background: url('/placeholder.png');
            background-repeat: no-repeat;
            background-attachment: fixed;
            background-position: center;
            background-size: cover;
        `;
    }
}
