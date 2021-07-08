import { Component, OnInit } from '@angular/core';
import { NgbModal,ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { FormControl,Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ProjectService } from '@app/shared/services/project.service';
import * as $ from 'jquery';


@Component({
  selector: 'app-shoot-locations',
  templateUrl: './shoot-locations.component.html',
  styleUrls: ['./shoot-locations.component.scss']
})
export class ShootLocationsComponent implements OnInit {

  project_id: string;
  document_id: string;
  document_name: string = "";

  modalReference: any;

  LocationDetails: any = [];

  constructor(
    private modalService: NgbModal, 
    private Router:Router,
    private projectService:ProjectService,
    private toastr: ToastrService,
  ) { 
    
  }

  ngOnInit(): void {
    this.project_id = localStorage.getItem('projectId');
    this.document_id = localStorage.getItem('documentId');
    this.document_name = localStorage.getItem('documentName');
  }

  LocationName = new FormControl('', [Validators.required]);
  LocationType = new FormControl('', [Validators.required]);
  LocationAddress = new FormControl('', [Validators.required]);
  LocationLandmark = new FormControl('', [Validators.required]);
  LocationNotes = new FormControl('', [Validators.required]);
  // crewCostFormControl = new FormControl('',[Validators.required])

  createshootlocation() {
    

    this.LocationDetails.push({
      id: 3,
      location: this.LocationName.value,
      type: this.LocationType.value,
      address: this.LocationAddress.value,
      landmark: this.LocationLandmark.value,
      notes: this.LocationNotes.value
    });

    console.log(this.LocationDetails);
    this.projectService.updateProjectLocations(this.project_id, this.LocationDetails)
    .subscribe(
        data => {
            console.log('Printing RetData: ', data);
            return false;
            if(data.success == true) {
                this.toastr.success(data.msg, 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
                this.modalReference.close('added');
            }
            // this.loading = false;
        },
        error => {
            // this.loading = false;
        });
  }

  closeResult = '';
  open(newshootlocation) {
    this.modalReference = this.modalService.open(newshootlocation, {ariaLabelledBy: 'modal-basic-title',size: 'md'})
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
