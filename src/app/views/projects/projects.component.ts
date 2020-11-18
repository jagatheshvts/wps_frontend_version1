import { ProjectdashboardComponent } from './projectdashboard/projectdashboard.component';
import { Component, OnInit, Injectable } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ProjectService } from '@app/shared/services/project.service';
import { ProjectModalComponent } from './project-modal/project-modal.component';
import { Router, NavigationExtras, ActivatedRoute } from '@angular/router';
import {SidebarLargeComponent} from '@app/shared/components/layouts/admin-layout-sidebar-large/sidebar-large/sidebar-large.component.ts';
import {
  NavigationService,
  IMenuItem,
  IChildItem
} from '@app/shared/services/navigation.service';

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
  toggle:boolean = true;
  url = "../../../assets/images/project_logo/joker.png";
  fileToUpload: File = null;
  projects: any[] = [];

  project_id: string = null;
  document_id: string = null;

  constructor(
    private modalService: NgbModal,
    private projectService: ProjectService,
    private router: Router,
    private SidebarLargeComponent: SidebarLargeComponent,
    private navigationService: NavigationService,
    private Activatedroute:ActivatedRoute,
  ) { }

  ngOnInit(): void {
    localStorage.removeItem('projectId');
    localStorage.removeItem('documentId');
    this.Activatedroute.paramMap.subscribe(params => { 
      this.project_id = params.get('project_id'); 
      this.document_id = params.get('document_id');
  })
    this.getAllProjects();
    // debugger
    //.SidebarLargeComponent.navfunction(this.projectId, this.documentId);
    this.navigationService.publishNavigationChange(this.project_id, this.document_id);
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
        console.log(this.projects);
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
    localStorage.setItem('projectId', projectId);
  }


  pro_dashboard(){
    this.projectDIV = false;

    this.ProjectDashboard = true;

  }


  onSelectFile( files: FileList, project_index) {

    this.fileToUpload = files.item(0);

    var projectId = this.projects[project_index]._id;

    if (files && files.item(0)) {
      var reader = new FileReader();

      reader.readAsDataURL(files.item(0)); // read file as data url

      reader.onload = (event) => { // called once readAsDataURL is completed
        // this.url = event.target.result;
        // this.projects[project_index].url = event.target.result;
        console.log(this.fileToUpload);

        this.projectService.postFile(this.fileToUpload, projectId).subscribe(data => {

          this.projects[project_index].url = event.target.result;

          }, error => {
            console.log(error);
          });
      }
    }
  }

//   handleFileInput(files: FileList) {
//     this.fileToUpload = files.item(0);
//     console.log(this.fileToUpload);
//     this.projectService.postFile(this.fileToUpload).subscribe(data => {
//       //console.log(data);
//       // do something, if upload success
//       }, error => {
//         console.log(error);
//       });
// }

}
