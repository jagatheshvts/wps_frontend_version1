import { Component, Input, OnInit } from '@angular/core';
import { ProjectService } from '@app/shared/services/project.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
@Component({
  selector: 'app-rename-project',
  templateUrl: './rename-project.component.html',
  styleUrls: ['./rename-project.component.scss']
})
export class RenameProjectComponent implements OnInit {

  constructor(
    private modelService : NgbActiveModal,
    private projectService : ProjectService
  ) { }
  @Input() projectId : any;
  @Input() userId : any;
  @Input() projectName:any;
  ngOnInit(): void {
    console.log("Priiting name",this.projectName);
    console.log("Priiting id",this.projectId);
    console.log("Priiting userId",this.userId);
  }
  declineDelete(){
    this.modelService.close(false);
  }
  renameProject(){
    this.projectService.renameProject(this.projectId,this.userId,this.projectName)
    .subscribe(data => {
      if(data.success == true){
        console.log("Printing Responce",data)
        this.modelService.close(true);
      }
    })
  }
}
