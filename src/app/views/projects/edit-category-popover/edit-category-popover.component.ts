import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-edit-category-popover',
  // templateUrl: './edit-category-popover.component.html',
  styleUrls: ['./edit-category-popover.component.scss'],
  template: `
    <button [satPopoverAnchor]="p" (click)="p.toggle()">More Info</button>

    <sat-popover #p horizontalAlign="after" verticalAlign="above">
      <div class="info-wrapper">
        Username: {{ user.username }} <br>
        Posts: {{ user.posts }}
      </div>
    </sat-popover>
  `
})
export class EditCategoryPopoverComponent implements OnInit {
  
  user = { username: 'pickles', posts: 14 };

  constructor() { }

  ngOnInit(): void {
  }

}
