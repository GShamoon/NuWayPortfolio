import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

import { PostItemComponent } from '../../../ui/post-item/post-item.component';
import { StaticService } from '../../../services/static.service';

@Component({
    selector: 'app-posts',
    imports: [NgFor, PostItemComponent],
    templateUrl: './posts.component.html',
    styleUrl: './posts.component.css'
})
export class PostsComponent {
    constructor(public data: StaticService) { }
}
