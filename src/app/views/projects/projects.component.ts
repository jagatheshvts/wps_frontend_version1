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
import { RenameProjectComponent } from './rename-project/rename-project.component'
// import {SidebarLargeComponent} from '@app/shared/components/layouts/admin-layout-sidebar-large/sidebar-large/sidebar-large.component.ts';

import { PaymentSuccessComponent } from './payment-success/payment-success.component';
import {
  NavigationService,
  IMenuItem,
  IChildItem
} from '@app/shared/services/navigation.service';
import { toUnicode } from 'punycode';
import { FontDialogService } from '@syncfusion/ej2-angular-documenteditor';
import { resourceLimits } from 'worker_threads';
import { DatePipe } from '@angular/common';

import { SubscriptionPopupComponent } from './subscription-popup/subscription-popup.component';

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
  toggle: boolean = true;
  url = "../../../assets/images/project_logo/joker.png";
  // url = "http://drive.google.com/uc?export=view&id=1J5zY45Sygz98S7ru_x4N5W_DEuit--4h";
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
    private Activatedroute: ActivatedRoute,
    private toastr: ToastrService,
    private datePipe: DatePipe
  ) {
    const user = this.authService.userValue;
    this.userId = user.id;
  }

  ngOnInit(): void {
    // Subscription works

    let UserData = localStorage.getItem('user');
    this.userDetails = JSON.parse(UserData);

    localStorage.removeItem('projectId');
    localStorage.removeItem('documentId');
    localStorage.removeItem('projectType');
    this.Activatedroute.paramMap.subscribe(params => {
      this.project_id = params.get('project_id');
      this.document_id = params.get('document_id');
      // productId = params.get('session_id')
      // console.log("printing projectId",params.get('session_id'))
    });


    //  console.log("Printing productId",productId)


    this.getAllProjects();
    this.navigationService.publishNavigationChange(this.project_id, this.document_id);
    var date = new Date(); // Now
    date.setDate(date.getDate() + 30); // Set now + 30 days as the new date
    // console.log('Adding 30 days inside a db', date);
    this.subscriptionWorks();


  }

  subscriptionWorks() {
    var checkoutId = undefined || null;
    this.Activatedroute.queryParams.subscribe(param => {
      // console.log("Printing param", param)
      checkoutId = param.session_id;
    })
    // this.modalService.open(PaymentSuccessComponent, { ariaLabelledBy: 'modal-basic-title', size: 'md' })
    if (localStorage.getItem("priseId")) {
      // console.log("printing first if condition")
      var subscriptionDetails = {
        productId: localStorage.getItem("priseId"),
        checkoutId: checkoutId,
        userId: this.userDetails.id
      }
      //* Payment success popup *//

      // if (checkoutId) {
      //   console.log("Enter succes msg")
      //   this.projectService.confirmSubscription(subscriptionDetails)
      //     .subscribe(data => {
      //       console.log("Printing err", data["productName"]);
      //       var updateLocalStorage = JSON.parse(localStorage.getItem("user"));
      //       updateLocalStorage.subscription_type = data["productName"];
      //       localStorage.setItem("user", JSON.stringify(updateLocalStorage));
      //       this.userDetails = JSON.parse(localStorage.getItem("user"));
      //       this.modalService.open(PaymentSuccessComponent, { ariaLabelledBy: 'modal-basic-title', size: 'md' })
      //     },
      //       err => {
      //         console.log("Printing err", err)
      //       })
      // }

      //* Success popup code end *//
      localStorage.removeItem("priseId")
    } else {
      //* Subscription popup open *//

      // if (this.userDetails.subscription_type == "trial") {
      //   const paymentPopup = this.modalService.open(SubscriptionPopupComponent, { size: "xl", backdrop: "static" })
      //   paymentPopup.componentInstance.subscriptionUserData = this.subscriptionUserData

      // }

      //* Subscription popup code end*//
    }

  }

  subscriptionUserData: any;
  getAllProjects() {
    this.moduleInnerLoading = true;
    this.projectService.getMyProjects()
      .subscribe(
        data => {
          if (data.success == true) {
            this.projects = data.response;
            // console.log("Printing after user details thats calling", data)
            this.subscriptionUserData = data.customer;
            this.isRecordFound = true;
            this.projects.forEach((Projs, Indx) => {
              // let userFound = Projs.invited_users.find((x) => x == this.userDetails.id);
              let userFound = Projs.invited_users.find((x) => {
                if (x == this.userDetails.id) {

                  return true;
                }
              });
              if (userFound) {
                Projs.isShared = true;
              } else {
                Projs.write = true
                Projs.plan = true
              }
            });
            // console.log("Printing database data", this.userDetails.subscription_valid_till, "Current date at the system", new Date())
            // if(this.datePipe.transform(this.userDetails.subscription_valid_till, "MM-dd-yyyy") < this.datePipe.transform(new Date(), "MM-dd-yyyy") ){
            //   // alert("Enter Subscription")
            //  const paymentPopup =  this.modalService.open(SubscriptionPopupComponent,{size : "xl",backdrop : "static"})
            //  paymentPopup.componentInstance.subscriptionUserData = this.subscriptionUserData

            // }

            // console.log("Printing payment user", this.subscriptionUserData)

          }
          this.moduleInnerLoading = false;
          // console.log("Printing Projects: ", this.projects);
        }
      );
  }
  renameProject(project_id, projectName) {
    const modelReference = this.modalService.open(RenameProjectComponent, { ariaLabelledBy: 'modal-basic-title', size: 'md', backdrop: 'static' })
    modelReference.componentInstance.projectId = project_id;
    modelReference.componentInstance.userId = this.userDetails.id;
    modelReference.componentInstance.projectName = projectName;
    modelReference.componentInstance.renameType = 'project'

    modelReference.result.then(result => {
      if (result == true) {
        this.getAllProjects();
      }
    })
  }
  openFormModal() {
    // if(localStorage.getItem('')){
    //   this.modalService.open(SubscriptionPopupComponent,{size : "xl",backdrop : "static"})
    // }else{
    // }
    this.modalService.open(ProjectModalComponent, { ariaLabelledBy: 'modal-basic-title' })
      .result.then((result) => {
        // console.log(result);
        if (result == "added") {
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
    // console.log(this.allSelected);
  }

  ProjectWritedocument(projectId, project) {
    /*let navigationExtras: NavigationExtras = {
      queryParams: { 'project_id': projectId }
    };*/

    // Navigate to the screenplay page with extras
    this.router.navigate(['/projects/', projectId, 'documents', { data: 'WritePlan' }]);
    localStorage.setItem('projectId', projectId);
    if (project.isShared) {
      localStorage.setItem('projectType', "SharedProject");
    }
    this.fetchProjectDetails(projectId);
  }
  Breakdowndocument(projectId, project) {
    /*let navigationExtras: NavigationExtras = {
      queryParams: { 'project_id': projectId }
    };*/

    // Navigate to the screenplay page with extras
    this.router.navigate(['/projects/', projectId, 'documents', { data: 'Breakdown' }]);
    localStorage.setItem('projectId', projectId);
    if (project.isShared) {
      localStorage.setItem('projectType', "SharedProject");
    }
    this.fetchProjectDetails(projectId);
  }

  Breakdownsummary(projectId) {

    // Navigate to the screenplay page with extras
    this.router.navigate(['/projects/', projectId, 'documents', { data: 'Breakdownsummary' }]);
    localStorage.setItem('projectId', projectId);
    this.fetchProjectDetails(projectId);
  }
  indexing(projectId, project) {

    // Navigate to the screenplay page with extras
    this.router.navigate(['/projects/', projectId, 'documents', { data: 'indexing' }]);
    localStorage.setItem('projectId', projectId);
    if (project.isShared) {
      localStorage.setItem('projectType', "SharedProject");
    }
    this.fetchProjectDetails(projectId);
  }
  take(projectId, project) {
    this.router.navigate(['/projects/', projectId, 'documents', { data: 'take' }]);
    localStorage.setItem('projectId', projectId);
    if (project.isShared) {
      localStorage.setItem('projectType', "SharedProject");
    }
    this.fetchProjectDetails(projectId);
  }
  Shootschedule(projectId, project) {

    // Navigate to the screenplay page with extras
    this.router.navigate(['/projects/', projectId, 'documents', { data: 'Shootschedule' }]);
    localStorage.setItem('projectId', projectId);
    if (project.isShared) {
      localStorage.setItem('projectType', "SharedProject");
    }
    this.fetchProjectDetails(projectId);
  }
  Shotlisting(projectId, project) {

    // Navigate to the screenplay page with extras
    this.router.navigate(['/projects/', projectId, 'documents', { data: 'Shotlisting' }]);
    localStorage.setItem('projectId', projectId);
    if (project.isShared) {
      localStorage.setItem('projectType', "SharedProject");
    }
    this.fetchProjectDetails(projectId);
  }


  document(projectId) {
    /*let navigationExtras: NavigationExtras = {
      queryParams: { 'project_id': projectId }
    };*/

    // Navigate to the screenplay page with extras
    this.router.navigate(['/projects/', projectId, 'documents']);
    localStorage.setItem('projectId', projectId);
    this.fetchProjectDetails(projectId);
  }




  pro_dashboard() {
    // this.projectDIV = false;

    // this.ProjectDashboard = true;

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

  onSelectFile(files: FileList, project_index) {

    this.fileToUpload = files.item(0);

    // console.log("scripts integrated", this.fileToUpload)
    // console.log("scripts integrated 2.0", project_index)

    var projectId = this.projects[project_index]._id;

    if (files && files.item(0)) {
      var reader = new FileReader();

      reader.readAsDataURL(files.item(0)); // read file as data url

      reader.onload = (event) => { // called once readAsDataURL is completed
        // this.url = event.target.result;
        // this.projects[project_index].url = event.target.result;
        // console.log(this.fileToUpload);

        this.projectService.postFile(this.fileToUpload, projectId).subscribe(data => {
          var url = '';
          // console.log("this is reference", data)
          data.results.forEach(element => {
            url = element.mediaName
          });
          this.projects[project_index].url = event.target.result;

          // this.projectService.getFile(url)
          // .subscribe(
          //   data =>{
          //     console.log("this is response",data)
          //   },
          //   err =>
          //   console.log("this is err",err)
          // )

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
          console.log('Printing Project Details: ', data);
          if (data.success == true) {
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
