import { Component, OnInit } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { NgbModal, ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { FormBuilder, FormGroup } from '@angular/forms';
import { FormArray } from '@angular/forms';


@Component({
  selector: 'app-shootlocations',
  templateUrl: './shootlocations.component.html',
  styleUrls: ['./shootlocations.component.scss']
})
export class ShootlocationsComponent implements OnInit {
  form: FormGroup
  modalReference: any;
  newShootLocationsControl = new FormControl('', [Validators.required]);
  shootLocations: any[] =[];
  locationName: any;
  show: boolean = false;


  constructor(private modalService: NgbModal,   private formBuilder: FormBuilder) { }

  ngOnInit(): void {
    this.form = new FormGroup({
      locationName: new FormControl('', [Validators.required]), 
      shootLocation: new FormControl('', [Validators.required]),
      parkingLocation: new FormControl('', [Validators.required]),
      phonenumber:  new FormControl('',[Validators.required, Validators.minLength(10),Validators.maxLength(10)]), 
      additionalnotes: new FormControl('',[Validators.required])
   });

  // address: this.formBuilder.group({
  //   locationName: ['',Validators.required],
  //   shootLocation: ['',Validators.required],
  //   parkingLocation: ['',Validators.required],
  //   phonenumber: ['',Validators.required],
  //   additionalnotes: ['',Validators.required]
  // })

  }



  closeResult = '';

  open(newcategory) {
   this.modalReference= this.modalService.open(newcategory, {ariaLabelledBy: 'modal-basic-title'})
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

  press(extrawindow) {

    this.modalService.open(extrawindow, { ariaLabelledBy: 'modal-basic-title' }).result.then((result) => {

      this.closeResult = `Closed with: ${result}`;
    },

      (reason) => {

        this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;

      });
  }

  edit(editlocation) {
    this.modalReference= this.modalService.open(editlocation, {ariaLabelledBy: 'modal-basic-title'})
    this.modalReference.result.then((result) => {
       this.closeResult = `Closed with: ${result}`;
     }, (reason) => {
       this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
     });
   }


  public saveAddress( ) {
    this.shootLocations.push(
      {
        locationName: this.form.controls.locationName.value,
        shootLocation:this.form.controls.shootLocation.value,
        parkingLocation: this.form.controls.parkingLocation.value,
        phonenumber: this.form.controls.phonenumber.value,
        additionalnotes: this.form.controls.additionalnotes.value
        
      }
    );

    console.log(this.form.controls.locationName.value);
    console.log(this.form.controls.shootLocation.value);
    console.log(this.form.controls.parkingLocation.value);
    console.log(this.form.controls.phonenumber.value);
    console.log(this.form.controls.additionalnotes.value);
    this.modalReference.close();
    
  }

  
  // addressForm = new FormGroup({
  //   locationName: new FormControl(''),
  //   shootLocation: new FormControl(''),
  //   parkingLocation: new FormControl(''),
  //   phonenumber: new FormControl(''),
  //   additionalnotes: new FormControl(''),
  // });

  // onSubmit() {
  //   console.warn(this.addressForm.value);
  // }

}

