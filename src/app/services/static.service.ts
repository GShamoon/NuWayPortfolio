import { Injectable } from "@angular/core";
import data from "../data/main";

@Injectable({
    providedIn: "root",
})
export class StaticService {
    readonly data = data;

    // Getters
    getEmail() { return data.info.email; }
    getInfo() { return data.info; }
    getStylesMini() { return data.styles.filter(f => f.featured); }
    getPosts() { return data.posts; }

    constructor() { }
}
