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
  project_id: string = "";
  document_id: string = "";
  loadEditor: boolean = false;
  editorContent: string = "";
  moduleInnerLoading: boolean = false;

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
      this.document_id = params.get('document_id'); 
      this.fetchScenes();
    });
  }

  fetchScenes() {
    this.moduleInnerLoading = true;
    const user = this.authService.userValue;
    let businessId = user.id;
    this.projectService.fetchScenes(this.project_id, this.document_id, businessId)
    .subscribe(
      data => {
        console.log(data);
        //console.log(data.scenesList.length);
        if(data.success == true) {
          let count = data.scenesList.length;
          if(count > 0) {
            let dbScenesObject = data.scenesList[count-1];
            let scenesList = JSON.parse(dbScenesObject.scenesList);
            this.dbScenesObject = dbScenesObject;
            //console.log(scenesList);
            this.editorContent = "";
            for (let [key, sceneObject] of Object.entries(scenesList)) {
                //console.log(key);
                //console.log(sceneObject);
                if(sceneObject['htmlcontent']!=undefined) {
                    this.editorContent += sceneObject['htmlcontent'];
                }
                /*for (let [keyInner, sceneInnerObject] of Object.entries(sceneObject)) {
                    console.log(keyInner);
                    console.log(sceneInnerObject);
                }*/
            }
            this.loadEditor = true;
            //console.log(this.editorContent);             
          }
        }
        this.moduleInnerLoading = false;
      }
    );
  }

  saveScenes(scenesObject: any) {
    //console.log("saveScenes function in editor comp");
    //console.log(scenesObject);
    const user = this.authService.userValue;
    //console.log(user);
    let projectId = this.project_id ;
    let documentId = this.document_id ;
    let businessId = user.id ;
    var date = new Date();
    let createdDate = this.datePipe.transform(date,"yyyy-MM-dd");
    //console.log(productId);
    console.log(scenesObject);
    this.moduleInnerLoading = true;
    this.projectService.saveScenes(projectId, documentId, businessId, createdDate, scenesObject)
    .subscribe(
      data => {
        console.log(data);
        if(data.success == true) {
          this.toastr.success(data.message, 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
        }
        this.moduleInnerLoading = false;
      }
    );
  }
  
}
