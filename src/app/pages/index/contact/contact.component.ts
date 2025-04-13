import { Component } from "@angular/core";
import { NgFor } from "@angular/common";
import { FormControl, FormGroup, ReactiveFormsModule } from "@angular/forms";

import { StaticService } from "../../../services/static.service";

@Component({
    selector: "app-contact",
    imports: [NgFor, ReactiveFormsModule],
    templateUrl: "./contact.component.html",
    styleUrl: "./contact.component.css",
})
export class ContactComponent {
    message = new FormGroup({
        name: new FormControl(""),
        email: new FormControl(""),
        message: new FormControl(""),
    });

    constructor(public data: StaticService) { }

    send() {
        if (
            !this.message.value.name ||
            !this.message.value.email ||
            !this.message.value.message
        ) {
            return;
        }


        // TODO: Test
        window.location.href =
            `mailto:${this.data.getEmail()}?subject=Contact Form Submission&body=Name: ` +
            encodeURIComponent(this.message.value.name) +
            "%0D%0AEmail: " +
            encodeURIComponent(this.message.value.email) +
            "%0D%0AMessage: " +
            encodeURIComponent(this.message.value.message);
    }
}
