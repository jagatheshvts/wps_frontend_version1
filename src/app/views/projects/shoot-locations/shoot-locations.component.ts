import { Component, OnInit } from '@angular/core';
import { NgbModal,ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { FormControl,Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { NavigationService, IMenuItem, IChildItem } from '@app/shared/services/navigation.service';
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
  project_name: string = "";

  modalReference: any;

  ShootLocations: any;
  LocationList: any;
  LatestLocations: any;
  LocationDetails: any = [];

  constructor(
    private modalService: NgbModal, 
    private Router:Router,
    private projectService:ProjectService,
    private toastr: ToastrService,
    private navigationService: NavigationService,
  ) { 
    
  }

  ngOnInit(): void {
    this.project_id = localStorage.getItem('projectId');
    this.document_id = localStorage.getItem('documentId');
    setTimeout(x => { 
      this.document_name = localStorage.getItem('documentName');
      this.project_name = localStorage.getItem('projectName'); 
    },100);

    this.navigationService.publishNavigationChange(this.project_id, this.document_id);

    this.fetchAllLocations();
    this.fetchLatestLocations();
  }

  LocationName = new FormControl('', [Validators.required]);
  LocationType = new FormControl('', [Validators.required]);
  LocationAddress = new FormControl('', [Validators.required]);
  LocationLandmark = new FormControl('', [Validators.required]);
  LocationNotes = new FormControl('', [Validators.required]);
  // crewCostFormControl = new FormControl('',[Validators.required])

  createshootlocation() {
    
    // ARRAY SORT
    console.log("Sorting Before",this.LatestLocations)
    var SortedLocation = this.LatestLocations.sort((n1,n2) => {
      // console.log("this is sorting 1",n1)
      // console.log("this is sorting 2",n2)
      if (n1.id > n2.id) {
          return -1;      // DESCENDING
          // return 1;    // ASCENDING
      }
  
      if (n1.id < n2.id) {
          return 1;       // DESCENDING
          // return -1;   // ASCENDING
      }
  
      return 0;
    });
    
    if(this.LatestLocations.length > 0) {
      var nextId = Number(SortedLocation[0].id) + 1;
    } else {
      var nextId = 1;
    }
    // setTimeout(() => {
      
    //   console.log("After Sorting",SortedLocation)
    // }, 3000);
    this.LocationDetails.push({
      id: nextId,
      location: this.LocationName.value,
      type: this.LocationType.value,
      address: this.LocationAddress.value,
      landmark: this.LocationLandmark.value,
      notes: this.LocationNotes.value
    });
    // return false;
    this.projectService.updateProjectLocations(this.project_id, this.LocationDetails)
    .subscribe(
        data => {
            console.log('Printing RetData: ', data);
            if(data.success == true) {
              this.toastr.success('Created Shoot Location', 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
              this.modalReference.close('added');
              this.fetchAllLocations();
            }
            // this.loading = false;
        },
        error => {
            // this.loading = false;
        });
  }
  
  // FETCH ALL SHOOT LOCATIONS LINKED TO THE PROJECT
  fetchAllLocations() {
    this.projectService.fetchAllShootLocations(this.project_id)
    .subscribe(
        data => {
            this.ShootLocations = data.response[0].shootlocations;

            // console.log('Printing All Locations: ', this.ShootLocations);
            this.ShootLocations.forEach(function (Locations) {
              // Based on existing locations marked for this slugline, we need to mark all those existing locations
              // Locations.checked = true;
            });
            return false;
            
            // this.loading = false;
        },
        error => {
            // this.loading = false;
        });

    
    setTimeout(() => {
      this.showLocationByType('Public');
    },1000);
    
  }

  // GROUPING THE LOCATIONS BASED ON TYPE OF LOCATION (ie.) PUBLIC / PRIVATE / STUDIO
  showLocationByType(LocType) {
    const LocData = this.ShootLocations.filter((Location)=>(Location.type == LocType));
    if(LocData.length > 0) {
      this.LocationList = LocData;
    } else {
      this.LocationList = 0;
    }
    console.log('Printing Shoot:',this.LocationList);
  }

  // FETCH THE LATEST LOCATIONS LINKED TO THE PROJECT
  fetchLatestLocations() {
    this.projectService.fetchLatestLocations(this.project_id)
    .subscribe(
        data => {
            this.LatestLocations = data.response[0].shootlocations;
            console.log("this is latestLoctions",this.LatestLocations)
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
