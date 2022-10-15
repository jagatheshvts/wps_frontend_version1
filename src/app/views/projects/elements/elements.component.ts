
import { ViewEncapsulation, ViewChild, Injectable, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { NgbModal,ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { Text } from '@angular/compiler/src/i18n/i18n_ast';
import { FormControl,Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ColorPickerModule, Cmyk } from 'ngx-color-picker';
import { ToastrService } from 'ngx-toastr';
import { NavigationService, IMenuItem, IChildItem } from '@app/shared/services/navigation.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ProjectService } from '@app/shared/services/project.service';
import * as $ from 'jquery';

@Component({
  selector: 'app-elements',
  templateUrl: './elements.component.html',
  styleUrls: ['./elements.component.scss']
})
export class ElementsComponent implements OnInit {

  elearray :any =[];
  displayMode: number;
  color :string;
  modalReference: any;
  project_id: string;
  document_id: string;
  document_name: string = "";
  project_name: string = "";
  elementlength: any;
  colorcode: any;
  theInput: any;
  theColor: any;
  loading = false;

  constructor(private modalService: NgbModal, 
    private Router:Router,
    private projectService:ProjectService,
    private toastr: ToastrService,
    private navigationService: NavigationService,
    //private activeModal: NgbActiveModal,
    ) { }
    elements: any =[];
  // elements: any[] = [
  //   {
  //     id: 1,
  //     name: 'Castemembers',
  //     color: 'purple',
  //     elementlist:[
  //       {
  //         list1: 'Arun',
  //         list2: 'Karthick',
  //         list3: 'Dolly',
  //         list4: 'Raghul',
  //         list5: 'Sekhar',
  //       }
  //     ] 

  //   },
  //   {
  //     id: 2,
  //     name: 'Extras',
  //     color: 'blue',
  //     elementlist:[
  //       {
  //         list1: 'American',
  //         list2: 'Stan',
  //       }
  //     ] 

  //   },
  //   {
  //     id: 3,
  //     name: 'Makeup',
  //     color: 'pink',
  //     elementlist:[
  //       {
  //         list1: 'comb',
  //         list2: 'lipstick',
  //         list3: 'powder',
  //         list4: 'facewash',
  //         list5: 'sanitizer',
  //       }
  //     ] 

  //   },
  //   {
  //     id: 4,
  //     name: 'props',
  //     color: 'purple',
  //     elementlist:[
  //       {
  //         list1: 'pen',
  //         list2: 'bike',
          
  //       }
  //     ] 
  //   },
  //   {
  //   id: 5,
  //     name: 'SetDressing',
  //     color: 'blue',
  //     elementlist:[
  //       {
  //         list1: 'mi',
  //         list2: 'redmi',
          
  //       }
  //     ] 
  //   },
  //   {
  //   id: 6,
  //     name: 'Costume',
  //     color: 'pink',
  //     elementlist:[
  //       {
  //         list1: 'mi',
  //         list2: 'redmi',
          
  //       }
  //     ] 
  //   }
  // ];

  ngOnInit(): void {

    // alert(this.elements);
    this.project_id = localStorage.getItem('projectId');
    this.document_id = localStorage.getItem('documentId');
    setTimeout(x => { 
      this.document_name = localStorage.getItem('documentName');
      this.project_name = localStorage.getItem('projectName'); 
    },100);

    this.navigationService.publishNavigationChange(this.project_id, this.document_id);

    this.projectService.fetchDocumentsbyid(this.document_id)
    // this.BreakdownService.FetchSceneNameList("5f72d12c758caa01ed17a35e", "5f87eaf8ae92932dd807e7e7", businessId)
      .subscribe(
        data => {
          console.log('elements:',data.response.breakdown_categories);
          this.elements = data.response.breakdown_categories;
          this.elementlength = data.response.breakdown_categories.length;
          console.log(this.elementlength);
        })

      this.color = "purple";

  }


  categoryFormControl = new FormControl('', [Validators.required]);
  categorycolorFormControl = new FormControl('',[Validators.required])


  AddCategory: string="welcome";
  


  createelementcategory(categoryFormControl: FormControl){

    this.colorcode = $('#myColor').val();
    console.log(this.colorcode);
    
    this.elements.push(
      {
        id: this.elementlength + 1,
        name: this.categoryFormControl.value,
        color: this.colorcode,
        // elementlist:[
        //   {
        //     list1: 'Arun',
        //     list2: 'Karthick',
        //     list3: 'Dolly',
            
        //   }
        //] 
      }
    )
    this.projectService.updateDocumentById(this.document_id, this.elements)
    .subscribe(
        data => {
            console.log(data);
            if(data.success == true) {
                this.toastr.success(data.msg, 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
                this.modalReference.close('added');
            }
            this.loading = false;
        },
        error => {
            this.loading = false;
        });
      
  }


test(){

  this.colorcode = $('#myColor').val();

    $('#hex').html(this.colorcode);
}

  closeResult = '';

  open(newcategory) {
    this.modalReference = this.modalService.open(newcategory, {
      ariaLabelledBy: 'modal-basic-title',
      size: 'md',
      backdrop:'static',
      keyboard:false
    })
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

  elementlist(){
    // this.Router.navigateByUrl("/projects/elementlist");
  }
  close_popup(){
    this.modalReference.close();
  }

}
