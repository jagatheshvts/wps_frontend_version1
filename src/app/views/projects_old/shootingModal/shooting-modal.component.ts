import { Component, OnInit,ElementRef, ViewEncapsulation, ViewChild, NgZone, Input, HostListener } from '@angular/core';
import { FormGroup,FormControl,FormBuilder,Validators } from '@angular/forms';
import { MapsAPILoader, AgmMap } from '@agm/core';
import { NgbModal, ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { } from "googlemaps";
import * as $ from 'jquery';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import { Category } from '@app/shared/models/category';
import { Assignlocation } from '@app/shared/models/assignlocation'
import { trigger } from '@angular/animations';

declare var $: any;

@Component({
  selector: 'app-shooting-modal',
  templateUrl: './shooting-modal.component.html',
  styleUrls: ['./shooting-modal.component.scss']
})
export class ShootingModalComponent implements OnInit {

  closeResult = '';
  submitted = false;
  autocomplete;

  @ViewChild('search')
  public searchElementRef: ElementRef;

//   test() {
//     setTimeout(() => this.searchElementRef.nativeElement.focus());
//  }

  public zoom: number;
  public latitude: number;
  public longitude: number;
  public latlongs: any = [];
  public latlong: any = {};
  loc_arr: any = [];
  loc_name: string;
  loc_add: string;
  loc_url: any;
  address: string;
  private geoCoder;
  locationName = "";
  //searchControl: FormGroup;
  // @Input() location_name: any;
  public agmMap: AgmMap;

  @Input() ShootLocation: any;

  constructor(
    private mapsAPILoader: MapsAPILoader,
    private ngZone: NgZone,
    private modalService: NgbModal,
    private formBuilder: FormBuilder,
    private activeModal: NgbActiveModal,
    private toastr: ToastrService,
  ) { }

  ngOnInit(): void {
   console.log(this.ShootLocation);
   this.locationName = this.ShootLocation.loc_Address;
    if (this.ShootLocation.latitude) {
      this.zoom = 14;
      this.latitude = this.ShootLocation.latitude;
      this.longitude = this.ShootLocation.longitude;
    }
    else{
    this.zoom = 8;
    this.latitude = 39.8282;
    this.longitude = -98.5795;
  }
     console.log(this.locationName);
    this.mapsAPILoader.load().then(() => {
    this.setCurrentLocation;

    this.geoCoder = new google.maps.Geocoder;
  
    this.autocomplete = new google.maps.places.Autocomplete(this.searchElementRef.nativeElement);
    this.autocomplete.addListener("place_changed", () => {
      this.ngZone.run(() => {
        let place: google.maps.places.PlaceResult = this.autocomplete.getPlace();
        this.loc_name = place.name;
        this.loc_add = place.formatted_address;
        this.loc_url = place.url;
        console.log(place); 
        if (place.geometry === undefined || place.geometry === null) {
          return;
        }
        this.latitude = place.geometry.location.lat();
        this.longitude = place.geometry.location.lng();
        this.loc_arr.push({
          loc_name: this.loc_name,
          loc_Address: this.loc_add,
          loc_url: this.loc_url,
          latitude: this.latitude,
          longitude: this.longitude
        });
        console.log(this.loc_arr);
        this.zoom = 12;
      });
    });
  });
  }

  private setCurrentLocation() {

    if ('geolocation' in navigator) {

      navigator.geolocation.getCurrentPosition((position) => {

        this.latitude = position.coords.latitude;

        this.longitude = position.coords.longitude;

        this.zoom = 8;

        this.getAddress(this.latitude, this.longitude);

      });

    }

  }

  getAddress(latitude, longitude) {
    this.geoCoder.geocode({ 'location': { lat: latitude, lng: longitude } }, (results, status) => {
      if (status === 'OK') {
        if (results[0]) {
          this.zoom = 12;
          this.address = results[0].formatted_address;
        } else {
          window.alert('No results found');
        }
      } else {
        window.alert('Geocoder failed due to: ' + status);
      }
  
    });
  }

  submitForm() {
    //console.log(this.searchControl.value);

  }

  loca(Assignlocation){
    this.locationName = Assignlocation.locationName;
    console.log(this.locationName);

  }

  open(sharewindow) {

    this.modalService.open(sharewindow, { ariaLabelledBy: 'modal-basic-title' }).result.then((result) => {

      this.closeResult = `Closed with: ${result}`;
    },

      (reason) => {

        this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;

      });
  }

  private getDismissReason(reason: any): string {

    if (reason === ModalDismissReasons.ESC) {

      return 'by pressing ESC';
    }
    else if (reason === ModalDismissReasons.BACKDROP_CLICK) {

      return 'by clicking on a backdrop';
    }
    else {

      return `with: ${reason}`;
    }
  }

  close(mode) {
   this.submitted = true;// set false while you need open your model popup
   // do your more code
   if(mode == 'dismiss'){
   this.activeModal.close('close');
  }
  else if(mode == 'Save'){
   this.toastr.success("Location Added" ,'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
   this.activeModal.close(this.loc_arr);
  }
  return;
}



}
