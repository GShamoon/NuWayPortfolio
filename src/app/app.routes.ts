import { Routes } from "@angular/router";

import { IndexComponent } from "./pages/index/index.component";
import { ShowcaseComponent } from "./pages/showcase/showcase.component";
import { ShowcaseItemComponent } from "./pages/showcase-item/showcase-item.component";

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
    }
].map((n) => {
    n.title += title;
    return n;
});
