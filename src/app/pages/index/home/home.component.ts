import { Component } from "@angular/core";
import { Router } from "@angular/router";

import { NavbarComponent } from "../../../ui/navbar/navbar.component";
import { StaticService } from "../../../services/static.service";

@Component({
    selector: "app-home",
    templateUrl: "./home.component.html",
    styleUrls: ["./home.component.css"],
    imports: [NavbarComponent],
})
export class HomeComponent {
    constructor(
        private router: Router,
        public data: StaticService
    ) { }

    goToShowcase() {
        this.router.navigate(["/showcase"]);
    }
}
