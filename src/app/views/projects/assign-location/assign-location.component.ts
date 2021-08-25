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

  LocationBtn = true;
  CreateLocationDiv = false;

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
    this.document_id = localStorage.getItem('documentId');
    this.document_name = localStorage.getItem('documentName');

    this.fetchAllLocations();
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

            
            // this.loading = false;
        },
        error => {
            // this.loading = false;
        });
  }

  clicked() {

    setTimeout(() => {
      var selectedLocationData = [];
      var selectedLocations = [];
      this.ShootLocations.forEach(function (value) {
        if(value.checked){
          // console.log('Printing Checked items for ',value);


          selectedLocationData.push(value);
          selectedLocations.push(value.location);


        } else {
          // console.log('UnChecked items for ',value);
        }
      });
      // console.log(selectedLocations);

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
        // return data;

        // this.loading = false;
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
    this.activeModal.close();
  }


  
}
