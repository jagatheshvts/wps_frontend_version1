import { Component, OnInit,ElementRef, ViewEncapsulation, ViewChild, NgZone, Input } from '@angular/core';
import { FormGroup,FormControl,FormBuilder,Validators } from '@angular/forms';
import { MapsAPILoader, AgmMap } from '@agm/core';
import { NgbModal, ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { } from "googlemaps";
import * as $ from 'jquery';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import { Category } from '@app/shared/models/category';
import { Assignlocation } from '@app/shared/models/assignlocation'

declare var $: any;

@Component({
  selector: 'app-shooting-modal',
  templateUrl: './shooting-modal.component.html',
  styleUrls: ['./shooting-modal.component.scss']
})
export class ShootingModalComponent implements OnInit {

  closeResult = '';
  submitted = false;

  @ViewChild('search')
  public searchElementRef: ElementRef;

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

  constructor(
    private mapsAPILoader: MapsAPILoader,
    private ngZone: NgZone,
    private modalService: NgbModal,
    private formBuilder: FormBuilder,
    private activeModal: NgbActiveModal,
    private toastr: ToastrService,
  ) { }

  ngOnInit(): void {
    // console.log('test');
    this.zoom = 8;
    this.latitude = 39.8282;
    this.longitude = -98.5795;
    // this.searchControl = this.formBuilder.group({
    //   location_name: ['', Validators.required]
    // });
    // this.searchControl = new FormControl();
     console.log(this.locationName);
    this.mapsAPILoader.load().then(() => {
    this.setCurrentLocation;

    this.geoCoder = new google.maps.Geocoder;
  
    let autocomplete = new google.maps.places.Autocomplete(this.searchElementRef.nativeElement);
    autocomplete.addListener("place_changed", () => {
      this.ngZone.run(() => {
        let place: google.maps.places.PlaceResult = autocomplete.getPlace();
        this.loc_name = place.name;
        this.loc_add = place.formatted_address;
        this.loc_url = place.url;
        this.loc_arr.push({
          loc_name: this.loc_name,
          loc_Address: this.loc_add,
          loc_url: this.loc_url
        });
        console.log(this.loc_arr); 
        if (place.geometry === undefined || place.geometry === null) {
          return;
        }

        this.latitude = place.geometry.location.lat();
        this.longitude = place.geometry.location.lng();
        this.zoom = 12;
      });
    });
  });
  }

  //   this.mapsAPILoader.load().then(() => {
  //     const autocomplete = new google.maps.places.Autocomplete(this.searchElementRef.nativeElement, {
  //       types: [],
  //      // componentRestrictions: { country: 'IN' }
  //     });
  //     autocomplete.addListener('place_changed', () => {
  //       this.ngZone.run(() => {
  //         const place: google.maps.places.PlaceResult = autocomplete.getPlace();
  //         if (place.geometry === undefined || place.geometry === null) {
  //           return;
  //         }
  //         const latlong = {
  //           latitude: place.geometry.location.lat(),
  //           longitude: place.geometry.location.lng()
  //         };
  //         this.latlongs.push(latlong);
  //         this.searchControl.reset();
  //       });
  //     });
  //   });
  // }

  // private setCurrentPosition() {
  //   if ('geolocation' in navigator) {
  //     navigator.geolocation.getCurrentPosition((Position) => {
  //       this.latitude = Position.coords.latitude;
  //       this.longitude = Position.coords.longitude;
  //       this.zoom = 8;
  //       this.getAddress(this.latitude, this.longitude);
  //     });
  //   }
  // }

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
