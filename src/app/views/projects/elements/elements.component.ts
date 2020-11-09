
import { ViewEncapsulation, ViewChild, Injectable, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { NgbModal,ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { Text } from '@angular/compiler/src/i18n/i18n_ast';
import { FormControl,Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ColorPickerModule, Cmyk } from 'ngx-color-picker';




@Component({
  selector: 'app-elements',
  templateUrl: './elements.component.html',
  styleUrls: ['./elements.component.scss']
})
export class ElementsComponent implements OnInit {

  elearray :any =[];
  displayMode: number;
  color :string;
  modalReference: any;
  

  constructor(private modalService: NgbModal, private Router:Router) { }

  elements: any[] = [
    {
      id: 1,
      name: 'Castemembers',
      color: 'purple',
      elementlist:[
        {
          list1: 'Arun',
          list2: 'Karthick',
          list3: 'Dolly',
          list4: 'Raghul',
          list5: 'Sekhar',
        }
      ] 

    },
    {
      id: 2,
      name: 'Extras',
      color: 'blue',
      elementlist:[
        {
          list1: 'American',
          list2: 'Stan',
        }
      ] 

    },
    {
      id: 3,
      name: 'Makeup',
      color: 'pink',
      elementlist:[
        {
          list1: 'comb',
          list2: 'lipstick',
          list3: 'powder',
          list4: 'facewash',
          list5: 'sanitizer',
        }
      ] 

    },
    {
      id: 4,
      name: 'props',
      color: 'purple',
      elementlist:[
        {
          list1: 'pen',
          list2: 'bike',
          
        }
      ] 
    },
    {
    id: 5,
      name: 'SetDressing',
      color: 'blue',
      elementlist:[
        {
          list1: 'mi',
          list2: 'redmi',
          
        }
      ] 
    },
    {
    id: 6,
      name: 'Costume',
      color: 'pink',
      elementlist:[
        {
          list1: 'mi',
          list2: 'redmi',
          
        }
      ] 
    }
  ];

  ngOnInit(): void {

    // alert(this.elements);
   this.elearray = this.elements;
    
    console.log(this.elearray);
   

    this.color = "purple";

  }


  categoryFormControl = new FormControl('', [Validators.required]);
  categorycolorFormControl = new FormControl('#2be31d',[Validators.required])


  AddCategory: string="welcome";


  createelementcategory(categoryFormControl: FormControl){
    
    this.elearray.push(
      {
        id: 1,
        name: this.categoryFormControl.value,
        color: this.categorycolorFormControl.value,
        elementlist:[
          {
            list1: 'Arun',
            list2: 'Karthick',
            list3: 'Dolly',
            
          }
        ] 
  
      }
    )
    this.modalReference.close();
    console.log( this.categoryFormControl.value);
    console.log( this.categorycolorFormControl.value);

    
  }


//   onDisplayModeChange(mode: number): void {
//     this.displayMode = mode;
//     console.log("hello");
// }

  closeResult = '';

  open(newcategory) {
    this.modalReference = this.modalService.open(newcategory, {ariaLabelledBy: 'modal-basic-title',size: 'md'})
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

  elementlist(){
    this.Router.navigateByUrl("/projects/elementlist");
  }

  



}
