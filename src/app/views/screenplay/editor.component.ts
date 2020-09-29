import { Component, OnInit } from '@angular/core';

import { ProjectService } from '@app/shared/services/project.service';

import { AuthService } from '@app/shared//services/auth.service';

@Component({
  templateUrl: './editor.component.html',
  styleUrls: ['./editor.component.css']
})
export class EditorComponent implements OnInit {
  title = 'story-writing';
  dbScenesObject = {};
  constructor(private projectService: ProjectService, private authService: AuthService) {
    
  }

  ngOnInit() {
    this.fetchScenes();
  }

  fetchScenes() {
    let productId = "5f70c1a22712e3252e8190be" ;
    this.projectService.fetchScenes(productId)
    .subscribe(
      data => {
        console.log(data);
      }
    );
  }

  saveScenes(scenesObject: any) {
    console.log("saveScenes function in editor comp");
    console.log(scenesObject);
    const user = this.authService.userValue;
    console.log(user);
    let productId = "5f70c1a22712e3252e8190be" ;
    let createdDate = "2020-09-27T22:45:22.571Z";
    this.projectService.saveScenes(productId, createdDate, scenesObject)
    .subscribe(
      data => {
        console.log(data);
      }
    );
  }
  
}
