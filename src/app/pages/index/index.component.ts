import { Component } from "@angular/core";
import { HomeComponent } from "./home/home.component";
import { PostsComponent } from "./posts/posts.component";
import { ShowcaseComponent } from "./showcase-mini/showcase-mini.component";
import { ContactComponent } from "./contact/contact.component";

@Component({
    selector: "app-index",
    imports: [
        HomeComponent,
        PostsComponent,
        ShowcaseComponent,
        ContactComponent,
    ],
    templateUrl: "./index.component.html",
    styleUrl: "./index.component.css",
})
export class IndexComponent { }
