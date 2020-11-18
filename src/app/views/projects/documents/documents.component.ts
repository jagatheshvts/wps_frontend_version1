import { Component, OnInit } from '@angular/core';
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
import {
  NavigationService,
  IMenuItem,
  IChildItem
} from '@app/shared/services/navigation.service';

@Component({      
  selector: 'app-documents',
  templateUrl: './documents.component.html',
  styleUrls:  ['./documents.component.scss']
})
export class DocumentsComponent implements OnInit {
  documentList : any[] = [];
  project_id: string = "";
  moduleInnerLoading: boolean = false;
  projectId: string = null;
  documentId: string = null;
  modalReference : any;
  categoryFormControl: FormGroup;
  documentNameControl = new FormControl('', [Validators.required]);

 constructor( 
   private formBuilder: FormBuilder, 
   private modalService: NgbModal, 
   private datePipe: DatePipe,
    private projectService: ProjectService, 
    private authService: AuthService, 
    private toastr: ToastrService, 
    private router: Router,
    private navigationService: NavigationService,
    private Activatedroute:ActivatedRoute) {

     }
  
  ngOnInit() {
    localStorage.removeItem('documentId');
    this.Activatedroute.paramMap.subscribe(params => { 
      this.project_id = params.get('project_id'); 
      this.fetchProjectDocuments();
    });
    this.projectId = localStorage.getItem('projectId');
    console.log(localStorage.getItem('projectId'));

    this.categoryFormControl = this.formBuilder.group({      
       documentNameControl:  ['',Validators.required,Validators.minLength(3),Validators.maxLength(10)], 
    }); 
    this.navigationService.publishNavigationChange(this.project_id, this.documentId);
  }

  fetchProjectDocuments() {
    this.moduleInnerLoading = true;
    let projectId = this.project_id ;
    this.projectService.fetchDocuments(projectId)
    .subscribe(
      data => {
        console.log(data);
        if(data.success == true) {
          if (data.response.length != 0) {
            this.documentList = data.response;
            $('.disp').show();
            $('.imgdisp').hide();
          }
          else{
            this.documentList = data.response;
            $('.disp').hide();
            $('.imgdisp').show();
          }
          
        }
        this.moduleInnerLoading = false;
        console.log(this.documentList);
      }
    );
  }

  drop(event: CdkDragDrop<string[]>) {
    // moveItemInArray(this.movies, event.previousIndex, event.currentIndex);
    moveItemInArray(this.documentList, event.previousIndex, event.currentIndex);
  }

 // documentName = new FormControl('', [Validators.required]); 

  createDocument(documentName: FormControl) {
    this.projectService.createDocument(this.project_id, documentName.value)
      .subscribe(
          data => {
              //console.log(data);
              if(data.success == true) {
                  this.toastr.success(data.msg, 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
                  this.fetchProjectDocuments();
                  this.modalReference.close();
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

  open(newcategory) {
    this.modalReference = this.modalService.open(newcategory, {ariaLabelledBy: 'modal-basic-title'});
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

  // onSubmit() {
  //   this.selectionDiv=false;
  //   this.textDiv=true;
  // }

  gotoscreenplay(projectId, documentId) {
    this.router.navigate(['/projects/', projectId, 'documents', documentId, 'screenplay']);
    localStorage.setItem('documentId', documentId);
  }


}
