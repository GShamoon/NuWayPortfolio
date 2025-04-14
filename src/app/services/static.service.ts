import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";

import type { Data } from "../data/type";
import fallback from "../data/main";

@Injectable({
    providedIn: "root",
})
export class StaticService {
    private data: Data = fallback;

    constructor(private http: HttpClient) {
        this.http.get<Data>("assets/data.json").subscribe((d) => {
            this.data = d;
        });
    }

    // Getters
    getEmail() { return this.data.info.email; }
    getInfo() { return this.data.info; }
    getStylesMini() { return this.data.styles.filter(f => f.featured); }
    getStyles() { return this.data.styles; }

    getStyle(title: string) {
        const s = this.data.styles.filter(t => t.title == title);
        return s.length > 0 ? s[0] : null;
    }

    getPosts() { return this.data.posts; }
}
