import { ProjectdashboardComponent } from './projectdashboard/projectdashboard.component';
import { Component, OnInit,Input, Output, EventEmitter, Injectable } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ProjectService } from '@app/shared/services/project.service';
import { ProjectModalComponent } from './project-modal/project-modal.component';
import { Router, NavigationExtras, ActivatedRoute } from '@angular/router';
// import {SidebarLargeComponent} from '@app/shared/components/layouts/admin-layout-sidebar-large/sidebar-large/sidebar-large.component.ts';
import {
  NavigationService,
  IMenuItem,
  IChildItem
} from '@app/shared/services/navigation.service';
import { toUnicode } from 'punycode';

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
    // private SidebarLargeComponent: SidebarLargeComponent,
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

  ProjectWritedocument (projectId) {
    /*let navigationExtras: NavigationExtras = {
      queryParams: { 'project_id': projectId }
    };*/
    
    // Navigate to the screenplay page with extras
    this.router.navigate(['/projects/', projectId, 'documents', { data: 'WritePlan' }]);
    localStorage.setItem('projectId', projectId);
    this.fetchProjectDetails(projectId);
  }
  Breakdowndocument (projectId) {
    /*let navigationExtras: NavigationExtras = {
      queryParams: { 'project_id': projectId }
    };*/
    
    // Navigate to the screenplay page with extras
    this.router.navigate(['/projects/', projectId, 'documents',  { data: 'Breakdown' }]);
    localStorage.setItem('projectId', projectId);
  }

  Breakdownsummary (projectId) {

    // Navigate to the screenplay page with extras
    this.router.navigate(['/projects/', projectId, 'documents',  { data: 'Breakdownsummary' }]);
    localStorage.setItem('projectId', projectId);
  }
  Shootschedule (projectId) {

    // Navigate to the screenplay page with extras
    this.router.navigate(['/projects/', projectId, 'documents',  { data: 'Shootschedule' }]);
    localStorage.setItem('projectId', projectId);
  }
  Shotlisting (projectId) {

    // Navigate to the screenplay page with extras
    this.router.navigate(['/projects/', projectId, 'documents',  { data: 'Shotlisting' }]);
    localStorage.setItem('projectId', projectId);
  }


  document (projectId) {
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

  // pro_documents(){
  //   this.projectDIV = false;

  //   this.documentOpen = true;
  // }

  // hideButtons(){
  //   if () {
  //     this.menuItems.next(this.userMenu);
  //         }
  //    else if (projectId == null && documentId == null) {
  //     this.menuItems.next(this.defaultMenu);
  //       }
  // }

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

  // FETCHING PROJECT NAME AND DETAILS 
  fetchProjectDetails(projectId) {
    this.projectService.fetchProjectById(projectId)
    .subscribe(
      data => {
        console.log('Printing Project Details: ',data);
        if(data.success == true) {
          // if (data.response.length == 1) {
            let projectName = data.response.projectname;
            localStorage.setItem('projectName', projectName);
          // }
          // else{
            // No such Document available
          // }
          
        }
      }
    );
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
