import { Component, OnInit } from '@angular/core';

import { ProjectService } from '@app/shared/services/project.service';

import { AuthService } from '@app/shared//services/auth.service';

import { ToastrService } from 'ngx-toastr';

import { Router, ActivatedRoute } from '@angular/router';
import { DatePipe } from '@angular/common';

@Component({
  templateUrl: './editor.component.html',
  styleUrls: ['./editor.component.css']
})
export class EditorComponent implements OnInit {
  title = 'story-writing';
  dbScenesObject = {};
  project_id;
  constructor(
    private datePipe: DatePipe,
    private projectService: ProjectService, 
    private authService: AuthService, 
    private toastr: ToastrService, 
    private router: Router,
    private Activatedroute:ActivatedRoute) {
    
  }

  ngOnInit() {
    this.Activatedroute.paramMap.subscribe(params => { 
      this.project_id = params.get('project_id'); 
      this.fetchScenes();
    });
  }

  fetchScenes() {
    let projectId = this.project_id ;
    this.projectService.fetchScenes(projectId)
    .subscribe(
      data => {
        console.log(data);
      }
    );
  }

  saveScenes(scenesObject: any) {
    //console.log("saveScenes function in editor comp");
    //console.log(scenesObject);
    const user = this.authService.userValue;
    //console.log(user);
    let projectId = this.project_id ;
    var date = new Date();
    let createdDate = this.datePipe.transform(date,"yyyy-MM-dd");
    //console.log(productId);
    //console.log(createdDate);
    this.projectService.saveScenes(projectId, createdDate, scenesObject)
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
