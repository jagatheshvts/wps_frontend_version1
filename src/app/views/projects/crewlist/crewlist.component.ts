import { Component, OnInit } from '@angular/core';
import { NgbModal,ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { FormControl,Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ProjectService } from '@app/shared/services/project.service';
import * as $ from 'jquery';
import { KeyObject } from 'crypto';


@Component({
  selector: 'app-crewlist',
  templateUrl: './crewlist.component.html',
  styleUrls: ['./crewlist.component.scss']
})

export class CrewlistComponent implements OnInit {
  
  elearray :any =[];
  displayMode: number;
  color :string;
  modalReference: any;
  project_id: string;
  document_id: string;
  document_name: string = "";
  elementlength: any;
  colorcode: any;
  crewCost: any;
  theInput: any;
  theColor: any;
  loading = false;
   isEditing: boolean = false;
  enableEditIndex = null;
 
  
  constructor(
    private modalService: NgbModal, 
    private Router:Router,
    private projectService:ProjectService,
    private toastr: ToastrService,

    
  ) {
    
   }

   crewlist: any =[];
   crewarraylist: any =[];
   FinalCrewlist: any =[];
   
  
   ngOnInit(): void {
    this.project_id = localStorage.getItem('projectId');
    this.document_id = localStorage.getItem('documentId');
    this.document_name = localStorage.getItem('documentName');
    this.projectService.fetchDocumentsbyid(this.document_id)
    
   
   
    // this.BreakdownService.FetchSceneNameList("5f72d12c758caa01ed17a35e", "5f87eaf8ae92932dd807e7e7", businessId)
      .subscribe(
        data => {
          console.log('elements:',data.response.breakdown_categories);
          // console.log("Printing Crewlist:", data.response.crewlist);
         
          const CrewlistArry = data.response.crewlist;

          const grouped = groupBy(CrewlistArry, crews => crews.Department);
          // debugger
          let FinalCrewListArry = [];
          grouped.forEach((item) => {
            FinalCrewListArry[item[0].Department] = item;
            // FinalCrewListArry.push(item);
          });
          console.log('Printing Crewlist - ',CrewlistArry);
          console.log('---------');
          console.log('Printing Finalists',FinalCrewListArry);
          this.crewlist = CrewlistArry;
          this.FinalCrewlist = FinalCrewListArry;
          // this.crewlist = data.response.crewlist;
          this.elementlength = data.response.crewlist.length;
          console.log(this.elementlength);
        })  

      this.color = "purple";
      function groupBy(list, keyGetter) {
          const map = new Map();
          list.forEach((item) => {
              const key = keyGetter(item);
              const collection = map.get(key);
              if (!collection) {
                  map.set(key, [item]);
              } else {
                  collection.push(item);
              }
          });
          return map;
      }      
  }

  depatmentlist(obj){
  $('.depatments').attr('style','background-color: f7f7f7 !important;color: #47404f !important');
  $('#depatments_'+obj).attr('style','background-color: #0095fc !important;color: #fff !important');
  $('.depatmentdetails').attr('style','display: none !important');
  $('#depatmentdetails_'+obj).attr('style','display: block !important');

 }

  editCategory(id,Category:string,Tier:string,Price:string,Department:string) {
    var catId = id;    
    this.projectService.updateDocumentCategory(this.project_id,this.document_id,catId,Category,Department,Tier,Price )
    .subscribe(
      data => {
          if(data.success == true) {
              this.toastr.success(data.msg, 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
              this.ngOnInit();
              $('#popupclose').css('display','none');  
             // $('#depatments_Acting').trigger("click");
          }
          this.loading = false;
      },
      error => {
          this.loading = false;
      });
      
  }
  closepop(){
    $('#popupclose').css('display','none');
  }
 
  
  crewFormControl = new FormControl('', [Validators.required]);
  crewCostFormControl = new FormControl('',[Validators.required])
  crewDepartmentFormControl = new FormControl('',[Validators.required])
  crewTierFormControl = new FormControl('',[Validators.required])
  createcrew(crewFormControl: FormControl,crewDepartmentFormControl: FormControl,crewTierFormControl: FormControl){
    this.crewCost = $('#crewCost').val();
    this.crewDepartmentFormControl = $('#crewDepartment').val();
    
    
    // return false;

    this.crewlist.push(
      {
        Id: this.elementlength + 1,
        Category: this.crewFormControl.value,
        Department: this.crewDepartmentFormControl,
        Tier: this.crewTierFormControl.value,
        costStatus: 1,
        Price: this.crewCost,
      }
    )
    this.projectService.updateDocumentCrewlistById(this.document_id, this.crewlist)
    .subscribe(
        data => {
            console.log(data);
            if(data.success == true) {
                this.toastr.success(data.msg, 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
                this.modalReference.close('added');
                
                //window.location.reload();
            }
            this.loading = false;
        },
        error => {
            this.loading = false;
        });
      
  }

  closeResult = '';

  crewDepartmentsFormControl = new FormControl('',[Validators.required])
  createcrewss(crewFormControl: FormControl,crewDepartmentsFormControl: FormControl){
    this.crewDepartmentsFormControl = $('#crewDepartments').val();
    //alert(this.crewDepartmentsFormControl);
    
    // return false;

    this.crewlist.push(
      {
        Id: this.elementlength + 1,
        
        Category: this.crewFormControl.value,
        Department: this.crewDepartmentsFormControl,
        Tier: this.crewTierFormControl.value,
        costStatus: 1,
        Price: this.crewCost,
      }
    )
    this.projectService.updateDocumentCrewlistById(this.document_id, this.crewlist)
    .subscribe(
        data => {
            console.log('testing',data);
            if(data.success == true) {
                this.toastr.success(data.msg, 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
                this.modalReference.close('added');
                window.location.reload();
            }
            this.loading = false;
        },
        error => {
            this.loading = false;
        });
      
  }

  save() {
    this.isEditing = false;
    this.enableEditIndex = null;
  }

  cancel() {
    this.isEditing = false;
    this.enableEditIndex = null;
  }






  open(newcrew) {
    this.modalReference = this.modalService.open(newcrew, {ariaLabelledBy: 'modal-basic-title',size: 'md'})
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

}
