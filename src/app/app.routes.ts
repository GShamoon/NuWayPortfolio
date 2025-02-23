import { Routes } from "@angular/router";

import { HomeComponent } from "./pages/home/home.component";
import { AboutComponent } from "./pages/about/about.component";
import { ShowcaseComponent } from "../../public/pages/showcase/showcase.component";
import { ContactComponent } from "../../public/pages/contact/contact.component";

const title = " | Nuway Hair Windsor";

export const routes: Routes = [
    {
        path: "",
        component: HomeComponent,
        title: "Home",
    },

    {
        path: "about",
        component: AboutComponent,
        title: "About",
    },

    {
        path: "showcase",
        component: ShowcaseComponent,
        title: "Showcase",
    },

    {
        path: "contact",
        component: ContactComponent,
        title: "Contact",
    },
].map(n => {
    n.title += title;
    return n;
});
