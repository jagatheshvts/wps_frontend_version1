import { ProjectdashboardComponent } from './projectdashboard/projectdashboard.component';
import { Component, OnInit, Input, Output, EventEmitter, Injectable, NgModuleRef, ViewChild } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AuthService } from '@app/shared/services/auth.service';
import { ProjectService } from '@app/shared/services/project.service';
import { ProjectModalComponent } from './project-modal/project-modal.component';
import { RemoveProjectComponent } from './remove-project/remove-project.component';
import { SendOtpComponent } from './send-otp/send-otp.component';
import { Router, NavigationExtras, ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
// import {SidebarLargeComponent} from '@app/shared/components/layouts/admin-layout-sidebar-large/sidebar-large/sidebar-large.component.ts';
import {
  NavigationService,
  IMenuItem,
  IChildItem
} from '@app/shared/services/navigation.service';
import { toUnicode } from 'punycode';
import { FontDialogService } from '@syncfusion/ej2-angular-documenteditor';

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
  userId: string = null;
  userDetails: any = [];

  sendOTP: boolean = false;
  isAgreed: boolean = false;

  isRecordFound: boolean = false;

  @ViewChild('PopoverToSendOTP') popover;

  constructor(
    private modalService: NgbModal,
    private authService: AuthService,
    private projectService: ProjectService,
    private router: Router,
    // private SidebarLargeComponent: SidebarLargeComponent,
    private navigationService: NavigationService,
    private Activatedroute:ActivatedRoute,
    private toastr: ToastrService
  ) { 
    const user = this.authService.userValue;
    this.userId = user.id;
  }

  ngOnInit(): void {
    let UserData = localStorage.getItem('user');
    this.userDetails = JSON.parse(UserData);
 
    // console.log("Printing Local Storage Data:", localStorage.getItem('user'));
    localStorage.removeItem('projectId');
    localStorage.removeItem('documentId');
    this.Activatedroute.paramMap.subscribe(params => { 
      this.project_id = params.get('project_id'); 
      this.document_id = params.get('document_id');
  })
    this.getAllProjects();
    
    //.SidebarLargeComponent.navfunction(this.projectId, this.documentId);
    this.navigationService.publishNavigationChange(this.project_id, this.document_id);
  }

  // scrollHandler(event) {
  //   console.log("this is event binding",event)
  // }

  getAllProjects() {
    this.moduleInnerLoading = true;
    this.projectService.getMyProjects()
    .subscribe(
      data => {
        if(data.success == true) {
          this.projects = data.response;
          this.isRecordFound=true;
          this.projects.forEach((Projs,Indx) => {
            let userFound = Projs.invited_users.find((x) => x == this.userDetails.id);
            // console.log("this is user found",userFound)
            // console.log(Projs.userId.first_name)
            if(userFound) {
              Projs.isShared = true;
            }
          });

        }
        this.moduleInnerLoading = false;
        console.log("Printing Projects: ", this.projects);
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

    console.log("scripts integrated",this.fileToUpload)
    console.log("scripts integrated 2.0",project_index)

    var projectId = this.projects[project_index]._id;

    if (files && files.item(0)) {
      var reader = new FileReader();

      reader.readAsDataURL(files.item(0)); // read file as data url

      reader.onload = (event) => { // called once readAsDataURL is completed
        // this.url = event.target.result;
        // this.projects[project_index].url = event.target.result;
        console.log(this.fileToUpload);

        this.projectService.postFile(this.fileToUpload, projectId).subscribe(data => {
          var url='';
          console.log("this is reference",data)
          data.results.forEach(element => {
            url= element.mediaName
          });
          this.projects[project_index].url = event.target.result;

          this.projectService.getFile(url)
          .subscribe(
            data =>{
              console.log("this is response",data)
            },
            err =>
            console.log("this is err",err)
          )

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

  // AGREE TERMS
  agreeTerms(isAgreed) {
    this.isAgreed = isAgreed;
  }

  // REMOVE PROJECT WITH OTP
  removeProject(projectId, projectName) {
    this.popover.close();
    
    // CODE TO SEND OTP TO REGISTERED EMAIL
    let ProjectName = projectName.toUpperCase();
    this.projectService.sendProjectRemoveOTP(projectId, ProjectName, this.userId).
    subscribe(
      data => {
        this.toastr.success('OTP sent to your registered mail...', 'OTP Send success!', { timeOut: 3000, closeButton: true, progressBar: true });
        
        const modalRef = this.modalService.open(RemoveProjectComponent, { ariaLabelledBy: 'modal-basic-title', size: 'lg' });
        modalRef.componentInstance.projectId = projectId;
        modalRef.componentInstance.IsOTPSent = true;
        modalRef.result.then((result) => {
          this.getAllProjects();
        }, (reason) => {
          console.log('Err!', reason);
        });
        
      },
      error => {
        this.toastr.error('Incorrect Details', 'Oops!', { timeOut: 3000, closeButton: true, progressBar: true });
        this.loading = false;
      }
    );

    // const modalRef = this.modalService.open(SendOtpComponent, { ariaLabelledBy: 'modal-basic-title', size: 'lg' });
    // modalRef.componentInstance.titleTxt = "Required Authentication!";
    // modalRef.componentInstance.displayTxt = "OTP Authentication is Required to Remove Project. Please confirm to receive OTP at your registered email.";
    // modalRef.result.then((result) => {
    //   if(result){
    //     console.log(result);
    //     if(result.SubmitStatus) {
    //       this.sendOTP = true;
              // UNABLE TO CALL ANOTHER MODAL POPUP ON CLOSE OF A MODAL POPUP 
    //     }        
    //   }
    // }, (reason) => {
    //   console.log('Err!', reason);
    //   this.sendOTP = false;
    // });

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
