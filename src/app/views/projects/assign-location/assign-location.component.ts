// import { Component, OnInit } from '@angular/core';
import { Component, OnInit, Input, ViewChild, ElementRef } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { FormGroup, FormBuilder, FormArray, FormControl, Validators, ValidatorFn } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ProjectService } from '@app/shared/services/project.service';

@Component({
  selector: 'app-assign-location',
  templateUrl: './assign-location.component.html',
  styleUrls: ['./assign-location.component.scss']
})


export class AssignLocationComponent implements OnInit {
  
  project_id: string;
  document_id: string;
  document_name: string = "";

  ShootLocations: any;
  LocationList: any;
  LatestLocations: any;
  LocationDetails: any = [];

  LocationBtn = true;
  CreateLocationDiv = false;
  masterShootLocations: any;
  selectedLocations2: any[];

  constructor(
    private activeModal: NgbActiveModal, 
    private Router:Router,
    private projectService:ProjectService,
    private toastr: ToastrService,
  ) { }

  @Input() SceneId: any;
  @Input() SluglineData: any;

  ngOnInit(): void {
    this.project_id = localStorage.getItem('projectId');
    console.log("project Id",this.project_id)
    this.document_id = localStorage.getItem('documentId');
    setTimeout(x => { 
      this.document_name = localStorage.getItem('documentName');
    },100);

    this.fetchLatestLocations();
    this.getMasterLocation();

    setTimeout(() => {
      this.fetchAllLocations();
    }, 100);

  }


  
  getMasterLocation = () =>{
    this.projectService.getMasterLocation()
    .subscribe(data =>{
      console.log("this is final output",data.response[0].M_ShootLocations)
      this.masterShootLocations=data.response[0].M_ShootLocations;
    })
  }

  LocationName = new FormControl('', [Validators.required]);
  LocationType = new FormControl('', [Validators.required]);
  LocationAddress = new FormControl('', [Validators.required]);
  LocationLandmark = new FormControl('', [Validators.required]);
  LocationNotes = new FormControl('', [Validators.required]);


  fetchAllLocations() {
    this.projectService.fetchAllShootLocations(this.project_id)
    .subscribe(
        data => {
            this.ShootLocations = data.response[0].shootlocations;
            console.log("this is locationssss",this.ShootLocations)
            var SluglineLocations = this.SluglineData.slugline_locations;

            // console.log('Printing ShootLocations', this.ShootLocations);
            // console.log('Printing SluglLocations', SluglineLocations);

            this.ShootLocations.forEach(function(Location) {
              let IsLocFound = SluglineLocations.find((LocData) => (LocData == Location.location));
              if(IsLocFound) {
                Location.checked = true;
              } else {
                console.log("Location Not found!!"+Location.location);
              }

            });

            this.masterShootLocations.forEach(element => {

              let Found = SluglineLocations.find((datas)=>(datas == element.location))
              if(Found){
                element.checked = true;
              }else{
                console.log("err Found")
              }
              
            });

            
            // this.loading = false;
        },
        error => {
            // this.loading = false;
        });
  }

  // FETCH THE LATEST LOCATIONS LINKED TO THE PROJECT
  fetchLatestLocations() {
    this.projectService.fetchLatestLocations(this.project_id)
    .subscribe(
        data => {
            this.LatestLocations = data.response[0].shootlocations;
        },
        error => {
            // this.loading = false;
        });
  }

  clicked() {
    console.log("this is shoot locations",this.ShootLocations)
    console.log("this is Master shoot locations",this.masterShootLocations)

    setTimeout(() => {
      var selectedLocationData = [];
      var selectedLocations = [];
      this.selectedLocations2=[];
      
      var globalShootLocations=[];
      
      this.ShootLocations.forEach(element => {
        globalShootLocations.push(element);
      });


      this.masterShootLocations.forEach(element => {
        globalShootLocations.push(element);
      });


      // console.log("this is global solutions",globalShootLocations)
      // return false;

      globalShootLocations.forEach(function (value) {
        if(value.checked){
          // console.log('Printing Checked items for ',value);

          console.log("this is checked value",value)
          selectedLocationData.push(value);
          selectedLocations.push(value.location);


        } else {

        }
      });
      console.log("this is update works",selectedLocations)
      this.assignLocation(selectedLocations);
    },100);

  }
 

  
  assignLocation(selectedLocations) {
    const sceneId = this.SceneId;
    const sluglineId = this.SluglineData.slugline_id;
    // Update the location into the document here
    this.projectService.assignShootLocation(this.project_id, this.document_id, selectedLocations, sceneId, sluglineId)
    .subscribe(data => {
        console.log('Printing Response: ', data);
    },
    error => {
        // this.loading = false;
    });
  }

  ShowLocationDiv() {
    this.CreateLocationDiv = true;
    this.LocationBtn = false;
  }
  
  ShowExistingLocationDiv() {
    this.CreateLocationDiv = false;
    this.LocationBtn = true;
  }

  HideLocationDiv() {
    this.CreateLocationDiv = false;
    this.LocationBtn = true;
  }

  
  products = [
    {name: 'banana'},
    {name: 'apple'},
    {name: 'orange'}
  ];

  filterProducts({target: {value}}) {
    alert('It Works');
    // console.log("Printing Slugline Data: ", this.SluglineData.slugline_locations);
    // console.log("Printing ShootLocations: ", this.ShootLocations);

    let products = [
      {name: 'banana'},
      {name: 'apple'},
      {name: 'orange'}
    ];
    
    let Locs = [
      {id: 2, location: "Apartment", type: "Private"},
      {id: 4, location: "Marina Mall", type: "Public"},
      {id: 3, location: "Cloud Nine", type: "Studio"}
    ];

    let filteredProducts = this.ShootLocations;

    // const filteredProducts = products.filter(filtered=>filtered.name.includes(value));
    // const filteredProducts = this.SluglineData.slugline_locations.filter(filtered=>filtered.includes(value))
    filteredProducts = this.ShootLocations.filter(filtered=>filtered.location.includes(value));
    console.log(filteredProducts); // this prints the array of filtered

    this.ShootLocations = filteredProducts;
  }

  AssignLocationClose() {
    this.activeModal.close();
  }

  createshootlocation() {
    // this.modalReference.close('added');
    
    // ARRAY SORT
    var SortedLocation = this.LatestLocations.sort((n1,n2) => {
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

    this.LocationDetails.push({
      id: nextId,
      location: this.LocationName.value,
      type: this.LocationType.value,
      address: this.LocationAddress.value,
      landmark: this.LocationLandmark.value,
      notes: this.LocationNotes.value
    });

    this.projectService.updateProjectLocations(this.project_id, this.LocationDetails)
    .subscribe(
        data => {
            console.log('Printing RetData: ', data);
            if(data.success == true) {
              this.toastr.success('Created Shoot Location', 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
              // this.modalReference.close('added');
              // this.activeModal.close();
              this.fetchAllLocations();
              this.CreateLocationDiv = false;
              this.LocationBtn = true;
            }
            // this.loading = false;
        },
        error => {
            // this.loading = false;
        });
  }


  
}
