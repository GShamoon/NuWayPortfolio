import { Routes } from "@angular/router";

import { IndexComponent } from "./pages/index/index.component";
import { ShowcaseComponent } from "./pages/showcase/showcase.component";
import { ShowcaseItemComponent } from "./pages/showcase-item/showcase-item.component";
import { NotFoundComponent } from "./pages/not-found/not-found.component";

const title = " | Nuway Hair Windsor";

export const routes: Routes = [
    {
        path: "",
        component: IndexComponent,
        title: "Home",
    },

    {
        path: "showcase",
        component: ShowcaseComponent,
        title: "Showcase",
    },

    {
        path: "showcase/:id",
        component: ShowcaseItemComponent,
        title: "Showcase Item",
    },

    {
        path: "**",
        component: NotFoundComponent,
        title: "Unknown"
    }
].map((n) => {
    n.title += title;
    return n;
});
