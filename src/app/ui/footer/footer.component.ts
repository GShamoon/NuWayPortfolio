import { Component } from "@angular/core";
import { StaticService } from "../../services/static.service";

@Component({
    selector: "app-footer",
    imports: [],
    templateUrl: "./footer.component.html",
    styleUrl: "./footer.component.css",
})
export class FooterComponent {
    date = new Date().getFullYear();

    constructor(public data: StaticService) { }
}
