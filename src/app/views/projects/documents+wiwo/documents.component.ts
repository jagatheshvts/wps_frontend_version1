import { Component, OnInit, Input, ViewChild, ElementRef } from '@angular/core';
import { NgbModal,ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { Form, FormBuilder,FormControl,FormGroup,Validators } from '@angular/forms';
import { CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { StoryDocument } from '../../../shared/models/document'
import { Router, ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { DatePipe } from '@angular/common';
import { ProjectService } from '@app/shared/services/project.service';
import { AuthService } from '@app/shared//services/auth.service';
import * as $ from 'jquery';
import { CloneDocumentComponent } from './clone-document/clone-document.component';
import { DocumentEditorComponent, PrintService } from '@syncfusion/ej2-angular-documenteditor';
import {
  NavigationService,
  IMenuItem,
  IChildItem
} from '@app/shared/services/navigation.service';
import { RenameProjectComponent } from '../rename-project/rename-project.component'
import { mode } from 'crypto-js';

// SHARE DOCUMENT
import { InviteUserPopupComponent} from '../invite-user/invite-user-popup/invite-user-popup.component'
import { THIS_EXPR } from '@angular/compiler/src/output/output_ast';

@Component({      
  selector: 'app-documents',
  templateUrl: './documents.component.html',
  styleUrls:  ['./documents.component.scss']
})
export class DocumentsComponent implements OnInit {
  public documentEditor: DocumentEditorComponent;
  documentList : any = [];
  user_id: string = "";
  project_id: string = "";
  project_name: string = "";
  moduleInnerLoading: boolean = false;
  projectId: string = null;
  documentId: string = null;
  modalReference : any;
  shareStatus : any;
  categoryFormControl: FormGroup;
  documentForm :  FormGroup;
  // documentNameControl = new FormControl('', [Validators.required]);
  page : any;
  isButtonVisible = false;
  NewCat : string = "newcategory";
  userDetails:any;
 constructor( 
   private formBuilder: FormBuilder, 
   private modalService: NgbModal, 
   private datePipe: DatePipe,
    private projectService: ProjectService, 
    private authService: AuthService, 
    private toastr: ToastrService, 
    private router: Router,
    private navigationService: NavigationService,
    private Activatedroute:ActivatedRoute,
    ) {
      const user = this.authService.userValue;
      this.user_id = user.id;
     }


  @ViewChild('template') template: ElementRef;
  @ViewChild('PopoverToSendOTP') popover;
  ngOnInit() {
    var projectView = localStorage.getItem('projectType')
    // console.log("Getting a project view status",JSON.parse(projectView))

    // localStorage.getItem('user')
    localStorage.removeItem('documentId');
    localStorage.removeItem('projectStatus');
    localStorage.removeItem('projectStatus');
    localStorage.getItem('documentType')
    this.Activatedroute.paramMap.subscribe(params => { 
      this.project_id = params.get('project_id'); 
      // console.log("i get a ngoninit")
      this.page = params.get('data'); 
      this.fetchProjectDocuments();
    });

    if(this.page === "WritePlan" && !projectView)
    {
      this.isButtonVisible = true
    }

    this.projectId = localStorage.getItem('projectId');
    setTimeout(x => { setTimeout(x => { this.project_name = localStorage.getItem('projectName'); },300); },800);
    
    // console.log(localStorage.getItem('projectId'));

    // this.documentForm = this.formBuilder.group({      
    //    documentNameControl:  ['',Validators.required,Validators.minLength(3),Validators.maxLength(10)], 
    //    sceneType:  ['',Validators.required], 
    // }); 
    // this.documentForm = this.formBuilder.group({
    //   documentName : ['',Validators.required,Validators.minLength(3),Validators.maxLength(10)],
    //   documentType : ['',Validators.required]
    // })


    this.documentForm = this.formBuilder.group({
      documentName : ['',[Validators.required,Validators.minLength(3)]],
      sceneType : ['',Validators.required]
    })

    this.navigationService.publishNavigationChange(this.project_id, this.documentId);
    let UserData = localStorage.getItem('user');
    this.userDetails = JSON.parse(UserData);
  }
  get documentFormControl() { return this.documentForm.controls}
  fetchProjectDocuments() {
    this.moduleInnerLoading = true;


    console.log("This is ROuter",this.project_id);
    let projectId = this.project_id ;
    this.projectService.fetchDocumentNames(projectId)
    .subscribe(
      data => {
        console.log(data);
        if(data.success == true) {
          if (data.response.length != 0) {
            
            this.documentList = data.response;
            console.log("Printing",data.response)
            $('.disp').show();
            $('.imgdisp').hide();

            this.shareStatus = localStorage.getItem('projectType')
            this.documentList.forEach((docs, index) => {
              if(docs.lockstatus) {
                if(docs.lockstatus == "locked") {
                  docs.checked = true;
                } else {
                  docs.checked = false;
                }
              } else {
                docs.checked = false;
              }
              if(this.shareStatus == "SharedProject"){
               var shareDocument = docs.invited_users.find( x => x.sharedUser === this.userDetails.id)
                // console.log("Printing invited users",docs.invited_users)
                // console.log("Printing invited users",shareDocument)
                console.log("getting share document data",shareDocument)
                if(shareDocument){
                  docs.isSharedDocument = true;
                  docs.menuDetails = shareDocument
                  console.log("getting value",this.page)
                  if(this.page === "WritePlan"){
                    if(shareDocument.userMenuAccess[0].menuStatus == true && shareDocument.userMenuAccess[0].submenuArray[0].subMenuStatus != "No" && shareDocument.temporaryClose == true){
                      docs.isSharedDocumentVisible = true;
                    }else{
                      docs.isSharedDocumentVisible = false;

                    }
                  }else if(this.page === "Breakdown"){
                    if(shareDocument.userMenuAccess[1].menuStatus == true && shareDocument.userMenuAccess[1].submenuArray[0].subMenuStatus != "No" && shareDocument.temporaryClose == true){
                      docs.isSharedDocumentVisible = true;
                    }else{
                      docs.isSharedDocumentVisible = false;

                    }
                  }else if (this.page === "Breakdownsummary") {
                    if(shareDocument.userMenuAccess[3].menuStatus == true && shareDocument.userMenuAccess[3].submenuArray[0].subMenuStatus != "No" && shareDocument.temporaryClose == true){
                      docs.isSharedDocumentVisible = true;
                    }else{
                      docs.isSharedDocumentVisible = false;

                    }
                  }else if (this.page === "Shootschedule") {
                    if(shareDocument.userMenuAccess[1].menuStatus == true && shareDocument.userMenuAccess[1].submenuArray[2].subMenuStatus != "No" && shareDocument.temporaryClose == true){
                      docs.isSharedDocumentVisible = true;
                    }else{
                      docs.isSharedDocumentVisible = false;

                    }
                  }else if (this.page === "Shotlisting") {
                    if(shareDocument.userMenuAccess[1].menuStatus == true && shareDocument.userMenuAccess[1].submenuArray[1].subMenuStatus != "No" && shareDocument.temporaryClose == true){
                      docs.isSharedDocumentVisible = true;
                    }else{
                      docs.isSharedDocumentVisible = false;

                    }
                  }else if(this.page === 'indexing'){
                    if(shareDocument.userMenuAccess[0].menuStatus == true && shareDocument.userMenuAccess[0].submenuArray[2].subMenuStatus != "No" && shareDocument.temporaryClose == true){
                      docs.isSharedDocumentVisible = true;
                    }else{
                      docs.isSharedDocumentVisible = false;

                    }
                  }
                  else if(this.page === 'take'){
                    if(shareDocument.userMenuAccess[2].menuStatus == true && shareDocument.userMenuAccess[2].submenuArray[0].subMenuStatus != "No" && shareDocument.temporaryClose == true){
                      docs.isSharedDocumentVisible = true;
                    }else{
                      docs.isSharedDocumentVisible = false;

                    }
                  }
                }else{
                  
                  docs.isSharedDocument = false;
                }
                // this.page == 
                
              }
            });

          }
          else{
            this.documentList = data.response;
            $('.disp').hide();
            $('.imgdisp').show();
            
            // SHOW CREATE DOCUMENT POPUP ON-LOAD IF NO DOCUMENT IS AVAILABLE
            this.modalReference = this.modalService.open(this.template, {ariaLabelledBy: 'modal-basic-title'});
            this.modalReference.result.then((result) => {
              this.closeResult = `Closed with: ${result}`;
            }, (reason) => {
              this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
            });
            
          }
          
        }
        this.moduleInnerLoading = false;
        console.log('this.documentList',this.documentList);
      }
    );
  }

  drop(event: CdkDragDrop<string[]>) {
    // moveItemInArray(this.movies, event.previousIndex, event.currentIndex);
    moveItemInArray(this.documentList, event.previousIndex, event.currentIndex);
  }

 // documentName = new FormControl('', [Validators.required]); 

  createDocument() {
    if(this.documentForm.invalid){
      // alert();
      // console.log("invalid",this.documentForm)
      return
    }

    console.log("valid",this.documentForm.value)
    this.projectService.createDocument(this.project_id,this.documentForm.value.documentName,this.documentForm.value.sceneType)
      .subscribe(
          data => {
              //console.log(data);
              if(data.success == true) {
                  this.toastr.success(data.msg, 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
                  this.fetchProjectDocuments();
                  this.modalReference.close();
                  this.gotoscreenplay(this.projectId, data.response._id,data.response.documentType);
              }
          },
          error => {
          });

  }



  // delete(event,index) {
  //   if(event.checked){
  //     this.removeItems.push(this.documentList[index]);
  //     console.log(index,this.documentList[index],this.removeItems);
  //   }
  //   else{
  //     var ind = this.removeItems.indexOf(this.documentList[index]);
  //       if(ind >= 0){
  //         this.removeItems.splice(ind,1);
  //       }
  //   }
  //   console.log(index,this.documentList[index],this.removeItems);
  // }

  closeResult = '';

  open(documentId) {
    // alert(documentId)
    const shareProject = this.modalService.open(InviteUserPopupComponent, {ariaLabelledBy: 'modal-basic-title',size : "lg",backdrop : 'static'});
    shareProject.componentInstance.documentId = documentId;
    shareProject.componentInstance.tabIndex = 1;
    shareProject.result.then(result =>{
      if(result == true){
        setTimeout(() => {
          this.fetchProjectDocuments();
        }, 500);
      }
    })
    return
    shareProject.result.then((result) => {
      this.closeResult = `Closed with: ${result}`;
    }, (reason) => {
      this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
    });
  }
  openNewScript(template) {
    // alert(documentId)
    this.modalReference = this.modalService.open(template, {ariaLabelledBy: 'modal-basic-title',size : "lg"});
    // shareProject.componentInstance.documentId = documentId
    // return
    this.modalReference.result.then((result) => {
      this.closeResult = `Closed with: ${result}`;
    }, (reason) => {
      this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
    });
  }

  private getDismissReason(reason: any): string {
    if (reason === ModalDismissReasons.ESC) {
      return 'by pressing ESC';
    } else if (reason === ModalDismissReasons.BACKDROP_CLICK) {
      return 'by clicking on a backdrop';
    } else {
      return `with: ${reason}`;
    }
  }

  public onFileOpenClick(): void {

    document.getElementById('open_FDX').click();
  }

  public onFileChange(e: any): void {

    if (e.target.files[0]) {
      let file = e.target.files[0];
      if (file.name.substr(file.name.lastIndexOf('.')) === '.fdx') {

        let fileReader: FileReader = new FileReader();

        fileReader.onload = (e: any) => {

          let contents: string = e.target.result;
          this.documentEditor.open(contents);

        };

        fileReader.readAsText(file);
        this.documentEditor.documentName = file.name.substr(0, file.name.lastIndexOf('.'));

      }
      else
      {
        alert("please select .fdx format only");
      }
    }
  }

  // onSubmit() {
  //   this.selectionDiv=false;
  //   this.textDiv=true;
  // }

  //navigate to related page by selecting button

  breakdown(projectId, documentId) { 
    /*let navigationExtras: NavigationExtras = {   

      queryParams: { 'project_id': projectId }
    };*/
    
    // Navigate to the screenplay page with extra
    this.router.navigate(['/projects/breakdown',{data:"Plan"}])
    localStorage.setItem('documentId', documentId);
    this.isButtonVisible = false;
  }

  breakdownsummary(projectId, documentId){
    this.router.navigate(['/projects/breakdownsummary',{data:"Plan"}])
    localStorage.setItem('documentId', documentId);
    this.isButtonVisible = false;

  }

  shotlisting(projectId, documentId){
    this.router.navigate(['/projects/shot-divisions',{data:"Plan"}])
    localStorage.setItem('documentId', documentId);
    this.isButtonVisible = false

  }

  shootschedule(projectId, documentId){
    this.router.navigate(['/projects/shooting-schedule',{data:"Plan"}])
    localStorage.setItem('documentId', documentId);
    this.isButtonVisible = false

  }

  indexing(projectId,documentId){
    this.router.navigate(['/projects/indexing',{data:"Plan"}])
    localStorage.setItem('documentId', documentId);
    this.isButtonVisible = false
  }
  
  take(projectId,documentId){
    this.router.navigate(['/projects/shot-takes',{data : "plan"}]);
    localStorage.setItem('documentId', documentId);
    this.isButtonVisible = false
  }


onCheck(projectId, documentId, menuData, document)
{
  var documentType = null
  if(document.documentType){
    documentType = document.documentType
  }
  // if(project.isShared){
  //     localStorage.setItem('projectType', JSON.stringify(project.viewerRole));
  //   }

  if(this.page === "WritePlan")
  {
    this.gotoscreenplay(projectId, documentId,documentType);
    
  }
  else if(this.page === "Breakdown")
  {
    this.breakdown(projectId, documentId);

  }
  if (this.page === "Breakdownsummary") {
    this.breakdownsummary(projectId, documentId);
  }
  if (this.page === "Shootschedule") {
    this.shootschedule(projectId, documentId)
  }
  if (this.page === "Shotlisting") {
    this.shotlisting(projectId, documentId)
  }
  if(this.page === 'indexing'){
    this.indexing(projectId,documentId)
  }
  if(this.page === 'take'){
    this.take(projectId,documentId);
  }
  console.log("entering the next data",menuData)
  if(menuData != null){
    // alert();
    localStorage.setItem('projectStatus', JSON.stringify(menuData.userMenuAccess))
  }
  this.fetchDocumentDetails(documentId);

}

// FETCHING DOCUMENT NAME AND DETAILS 
fetchDocumentDetails(documentId) {
  this.projectService.fetchDocumentsbyid(documentId)
  .subscribe(
    data => {
      console.log('Printing Document Details: ',data);
      if(data.success == true) {
        if (data.response.length != 0) {
          let documentName = data.response.documentname;
          console.log("Printing document name",documentName)
          localStorage.setItem('documentName', documentName);
        }
        else{
          // No such Document available
        }
        
      }
    }
  );
}

// CLONE DOCUMENT
cloneDocument(projectId, documentId, documentName) {
  console.log("Printing documents",this.documentList)
  const cloneModal = this.modalService.open(CloneDocumentComponent, {ariaLabelledBy: 'modal-basic-title', size: 'lg'});
  cloneModal.componentInstance.projectId = projectId;
  cloneModal.componentInstance.documentId = documentId;
  cloneModal.componentInstance.documentName = documentName;
  cloneModal.componentInstance.userId = this.user_id;
  cloneModal.result.then((result) => {
    if(result == 1) {
      this.fetchProjectDocuments();
    }
  }, (reason) => {
    console.log('Err!', reason);
  });
}
delete_project_Id:any;
delete_document_Id:any;
// REMOVE DOCUMENT
delete_Document_Name:any;
removeDocument(projectId, documentId,deleteTemplate,documentName) {
  this.delete_Document_Name = '';
  this.delete_Document_Name = documentName;
  this.delete_project_Id = '';
  this.delete_document_Id = '';

  this.delete_project_Id = projectId;
  this.delete_document_Id = documentId;


  this.modalReference = this.modalService.open(deleteTemplate, {ariaLabelledBy: 'modal-basic-title'});

  // this.projectService.removeDocumentById(projectId, documentId)
  // .subscribe(
  //   response => {
  //       console.log('Delete Ret Data: ', response);
  //       if(response) {
  //         this.toastr.success('Document Removed Successfully', 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
  //         this.fetchProjectDocuments();
  //       }
  //   },
  //   error => {
  //     console.log("Printing Error: ",error);
  //   }
  // );
}

// LOCK / UNLOCK SCRIPT
LockScript(documentData) {
  console.log("Printing Lock Status:"+documentData._id,documentData.checked);
  this.projectService.updateDocumentLockStatus(this.project_id, documentData._id, documentData.checked)
  .subscribe(
    data => {
        console.log(data);
        this.fetchProjectDocuments();
    },
    error => {
    }
  );
}

  
  gotoscreenplay(projectId, documentId, documentType = null) {
    this.router.navigate(['/projects/', projectId, 'documents', documentId, 'screenplay']);
    localStorage.setItem('documentId', documentId);
    // console.log("geting function name",documentType)
    if(documentType == null || documentType == 0){
      documentType = 0;
      localStorage.setItem("documentType", documentType)
    }else if(documentType == 1){
      localStorage.setItem("documentType", documentType)
      
    }
  }

  close_popup(){
    this.modalReference.close();
  }
  
  delete_document(){
     this.projectService.removeDocumentById(this.delete_project_Id,this.delete_document_Id)
  .subscribe(
    response => {
        console.log('Delete Ret Data: ', response);
        if(response) {
          this.toastr.success('Document Removed Successfully', 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
          this.modalReference.close();
          this.fetchProjectDocuments();
        }
    },
    error => {
      console.log("Printing Error: ",error);
    }
  );
  }

  close(mode) {
    // this.submitted = true;// set false while you need open your model popup
    // do your more code
    if(mode == 'dismiss'){
    // this.activeModal.close('close');
   }
   else if(mode == 'Delete'){
    this.toastr.success("Shot Deleted" ,'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
    // this.activeModal.close("Delete");
   }

}

  renameDocument(project_id,documentId,documentname){
    console.log("Timing",this.documentList)
    console.log("Printing project ID",project_id)
    console.log("Printing DocumnetId",documentId)
    console.log("Printing Deleted document",documentname)
    const modelReference = this.modalService.open(RenameProjectComponent,{ariaLabelledBy: 'modal-basic-title',size : 'md',backdrop:'static'})
    modelReference.componentInstance.projectId = project_id;
    modelReference.componentInstance.documentId = documentId;
    modelReference.componentInstance.renameType = 'document';
    modelReference.componentInstance.projectName = documentname;
    modelReference.componentInstance.userId = this.userDetails.id

    modelReference.result.then(result =>{
      if(result == true){
        this.fetchProjectDocuments();
      }
    })
  }

  // SHARED USERS PROFILE
  sharedUser(userEmail){
    // alert(userEmail)
  }

  removeSharedUser(sharedUserMail, sharedUserId, userId, documentId, info){
    this.projectService.removeProjectSharedUser(sharedUserMail, sharedUserId, userId, documentId, this.projectId)
    .subscribe(data =>{
      console.log(data)
      if(data.success == true){
        info.close();
        this.toastr.success("Removed user successfully" ,'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
        this.fetchProjectDocuments();
      }
    })
  }

  editAccess(userId, documentId, invited_users){
    const modalEdit =  this.modalService.open(InviteUserPopupComponent,{ariaLabelledBy: 'modal-basic-title',size : "lg",backdrop : 'static'})
    modalEdit.componentInstance.shareType = 'Edit';
    modalEdit.componentInstance.userId = userId;
    modalEdit.componentInstance.documentId = documentId;
    modalEdit.componentInstance.invited_users = invited_users;
    modalEdit.componentInstance.tabIndex = 0;
    modalEdit.result.then(result => {
      if(result == true){
        setTimeout(() => {
          this.fetchProjectDocuments();
        }, 500);
      }
    })
  }

}
