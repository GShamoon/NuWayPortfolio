import { Injectable } from '@angular/core';
import data from "../data/main"

@Injectable({
    providedIn: 'root'
})
export class StaticService {
    readonly data = data;

    // Getters
    getStyles() { return data.styles }

    constructor() { }
}
