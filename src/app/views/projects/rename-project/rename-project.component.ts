import { Placeholder } from '@angular/compiler/src/i18n/i18n_ast';
import { Component, Input, OnInit } from '@angular/core';
import { ProjectService } from '@app/shared/services/project.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
@Component({
  selector: 'app-rename-project',
  templateUrl: './rename-project.component.html',
  styleUrls: ['./rename-project.component.scss']
})
export class RenameProjectComponent implements OnInit {
  placeHolder:any;
  constructor(
    private modelService : NgbActiveModal,
    private projectService : ProjectService
  ) { }
  @Input() projectId : any;
  @Input() userId : any;
  @Input() projectName:any;

  @Input() documentId:any;
  @Input() renameType:any;
  ngOnInit(): void {
    console.log("Priiting name",this.projectName);
    console.log("Priiting id",this.projectId);
    console.log("Priiting userId",this.userId);
    console.log("Priiting documentId",this.documentId);
    console.log("Printing type of rename",this.renameType)
    if(this.renameType == 'project'){
      this.placeHolder = 'Edit Project Name'
    }else if(this.renameType == 'document'){
      this.placeHolder = 'Edit Document Name'

    }
  }
  declineDelete(){
    this.modelService.close(false);
  }
  renameProject(){
    if(this.renameType == 'project'){
        this.projectService.renameProject(this.projectId,this.userId,this.projectName)
        .subscribe(data => {
          if(data.success == true){
            console.log("Printing Responce",data)
            this.modelService.close(true);
          }
        })
      }else if(this.renameType == 'document'){
        this.projectService.renameDocument(this.projectId,this.userId,this.projectName,this.documentId)
        .subscribe(data =>{
          console.log("Printing Data",data)
          this.modelService.close(true);
        },
        err =>{

        }
        )
      }
    }
}
