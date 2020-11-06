import { Component, OnInit } from '@angular/core';
import { NgbModal,ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { Form, FormBuilder,FormControl,FormGroup,Validators } from '@angular/forms';
import { CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';

@Component({
  selector: 'app-departments',
  templateUrl: './departments.component.html',
  styleUrls: ['./departments.component.scss']
})
export class DepartmentsComponent implements OnInit {

  constructor(
    private formBuilder: FormBuilder, 
    private modalService: NgbModal
  ) { }

  form: FormGroup
  modalReference : any;
  categoryFormControl: FormGroup;
  Department: string;
  positionName: Array<string> = new Array<string>();
  shortName: Array<string> = new Array<string>();
  departments : Map<string, any> = new Map<string, Array<string[]>>();
  ngOnInit(): void {
   this.form = new FormGroup({
    departmentNameControl: new FormControl('',[Validators.required,Validators.minLength(3),Validators.maxLength(10)]),
    positionName: new FormControl('', [Validators.required]),
    shortName: new FormControl('', [Validators.required])
    });
  }

  // drop(event: CdkDragDrop<string[]>) {
  //   // moveItemInArray(this.movies, event.previousIndex, event.currentIndex);
  //   moveItemInArray(this.departments, event.previousIndex, event.currentIndex);
  // }

  closeResult = '';

  open(newdepartment) {
    this.modalReference = this.modalService.open(newdepartment, {ariaLabelledBy: 'modal-basic-title'})
    this.modalReference.result.then((result) => {
      this.closeResult = `Closed with: ${result}`;
    }, (reason) => {
      this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
    });
  }

  openPositionPopup(newposition, dept) { 
     this.Department = dept;
    this.modalReference =  this.modalService.open(newposition, {ariaLabelledBy: 'modal-basic-title'})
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


  public newDepartment(){
  
    if(this.departments.has(this.Department)) 
    {    
       var previousValue = this.departments.get(this.Department);
      // this.shortName = this.departments.get(this.Department).shortName;
      // this.positionName.push(this.form.controls.positionName.value);  
      // this.shortName.push(this.form.controls.shortName.value);
      let positionlist: any = 
     {
       positionName : this.form.controls.positionName.value,
       shortName: this.form.controls.shortName.value,  

      } 
      console.log(previousValue)
      console.log(positionlist);

      previousValue.push(positionlist);

      console.log(previousValue)

      this.departments.set(this.Department, previousValue)
      this.Department="";

    }
    else
    {
       let arry = [];
      this.departments.set(this.form.controls.departmentNameControl.value , arry)  
    }    

    this.modalReference.close();
    console.log(this.form.controls.departmentNameControl.value);
  }

}

// export class newposition{   

//   constructor(private modalService: NgbModal) { }

//   closeResult = '';


//   private getDismissReason(reason: any): string {
//     if (reason === ModalDismissReasons.ESC) {
//       return 'by pressing ESC';
//     } else if (reason === ModalDismissReasons.BACKDROP_CLICK) {
//       return 'by clicking on a backdrop';
//     } else {
//       return `with: ${reason}`;
//     }
//   }

//   open(newposition) {
//     this.modalService.open(newposition, {ariaLabelledBy: 'modal-basic-title'}).result.then((result) => {
//       this.closeResult = `Closed with: ${result}`;
//     }, (reason) => {
//       this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
//     });
//   }
// }