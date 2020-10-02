import { ProjectdashboardComponent } from './projectdashboard/projectdashboard.component';
import { Component, OnInit, } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ProjectService } from '@app/shared/services/project.service';
import { ProjectModalComponent } from './project-modal/project-modal.component';
import { Router, NavigationExtras } from '@angular/router';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss']
})


export class ProjectsComponent implements OnInit {

  allSelected: boolean;

  products: any[] = [];
  submitted = false;

  loading = false;
  returnUrl: string;
  projectDIV = true;
  ProjectDashboard = false;
  moduleInnerLoading: boolean = false;

  projects: any[] = [];

  constructor(
    private modalService: NgbModal,
    private projectService: ProjectService,
    private router: Router,
  ) { }

  ngOnInit(): void {
    this.getAllProjects();
  }

  getAllProjects() {
    this.moduleInnerLoading = true;
    this.projectService.getMyProjects()
    .subscribe(
      data => {
        if(data.success == true) {
          this.projects = data.response;
        }
        this.moduleInnerLoading = false;
        //console.log(this.projects);
      }
    );
  }

  openFormModal() {
    this.modalService.open(ProjectModalComponent, { ariaLabelledBy: 'modal-basic-title' })
    .result.then((result) => {
      console.log(result);
      if(result == "added") {
        this.getAllProjects();
      }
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
  Projectdocuments (projectId) {
    /*let navigationExtras: NavigationExtras = {
      queryParams: { 'project_id': projectId }
    };*/
    
    // Navigate to the screenplay page with extras
    this.router.navigate(['/projects/', projectId, 'documents']);
  }


  pro_dashboard(){
    this.projectDIV = false;

    this.ProjectDashboard = true;

  }

}
