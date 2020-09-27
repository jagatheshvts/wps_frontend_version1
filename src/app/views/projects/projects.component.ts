import { Component, OnInit} from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ProjectService } from '@app/shared/services/project.service';
import { ProjectModalComponent } from './project-modal/project-modal.component';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss']
})


export class ProjectsComponent implements OnInit {

  allSelected: boolean;

  projects: any[] = [];

  constructor(
    private modalService: NgbModal,
    private projectService: ProjectService
  ) { }

  ngOnInit(): void {
    this.getAllProjects();
  }

  getAllProjects() {
    this.projectService.getMyProjects()
    .subscribe(
      data => {
        console.log(data);
        //this.projects = data.result;
      }
    );
  }

  openFormModal() {
    this.modalService.open(ProjectModalComponent, { ariaLabelledBy: 'modal-basic-title' })
    .result.then((result) => {
      console.log(result);
    }, (reason) => {
      console.log('Err!', reason);
    });
  }

  selectAll(e) {
    this.projects = this.projects.map(p => {
      p.isSelected = this.allSelected;
      return p;
    });

    if (this.allSelected) {

    }
    console.log(this.allSelected);
  }
  Projectdocuments () {
    
  }
}
