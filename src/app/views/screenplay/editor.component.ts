import { Component, OnInit } from '@angular/core';

import { ProjectService } from '@app/shared/services/project.service';

@Component({
  templateUrl: './editor.component.html',
  styleUrls: ['./editor.component.css']
})
export class EditorComponent implements OnInit {
  title = 'story-writing';
  dbScenesObject = {};
  constructor(private projectService: ProjectService) {
    
  }

  ngOnInit() {
    
  }

  saveScenes(scenesObject: any) {
    console.log("saveScenes function in editor comp");
    console.log(scenesObject);
    let productId = "5f70c1a22712e3252e8190be" ;
    let createdBy = "5f65f1dbd07bec2f09f10ac3";
    let createdDate = "2020-09-27T22:45:22.571Z";
    this.projectService.saveScenes(productId, createdBy, createdDate, scenesObject)
    .subscribe(
      data => {
        console.log(data);
      }
    );
  }
  
}
