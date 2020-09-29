import { Component, OnInit } from '@angular/core';

import { ProjectService } from '@app/shared/services/project.service';

import { AuthService } from '@app/shared//services/auth.service';

import { ToastrService } from 'ngx-toastr';

@Component({
  templateUrl: './editor.component.html',
  styleUrls: ['./editor.component.css']
})
export class EditorComponent implements OnInit {
  title = 'story-writing';
  dbScenesObject = {};
  constructor(private projectService: ProjectService, private authService: AuthService, private toastr: ToastrService) {
    
  }

  ngOnInit() {
    this.fetchScenes();
  }

  fetchScenes() {
    let productId = "gk" ;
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
    let productId = "gk" ;
    let createdDate = "29-09-2020";
    this.projectService.saveScenes(productId, createdDate, scenesObject)
    .subscribe(
      data => {
        console.log(data);
        if(data.success == true) {
          this.toastr.success(data.message, 'Success!', { timeOut: 5000, closeButton: true, progressBar: true });
      }
      }
    );
  }
  
}
