import { Component, OnInit } from '@angular/core';
import { NgbModal,ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { FormControl,Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ProjectService } from '@app/shared/services/project.service';
import * as $ from 'jquery';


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

  constructor(
    private modalService: NgbModal, 
    private Router:Router,
    private projectService:ProjectService,
    private toastr: ToastrService,
  ) {
    
   }

   crewlist: any =[];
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
          this.elementlength = data.response.breakdown_categories.length;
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
  

  crewFormControl = new FormControl('', [Validators.required]);
  crewCostFormControl = new FormControl('',[Validators.required])

  createcrew(crewFormControl: FormControl){

    
    

    this.crewCost = $('#crewCost').val();
    // alert(this.crewCost);
    
    // return false;

    this.crewlist.push(
      {
        id: this.elementlength + 1,
        category: this.crewFormControl.value,
        costStatus: 1,
        cost: this.crewCost,
      }
    )
    this.projectService.updateDocumentCrewlistById(this.document_id, this.crewlist)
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

  closeResult = '';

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
