
import { Component, OnInit } from '@angular/core';
import { NgbModal,ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { FormControl,Validators } from '@angular/forms';
import { CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
// import {DragDropModule} from '@angular/cdk/drag-drop';
import {ShareService} from '../../../../share.service';
import {MatMenuModule} from '@angular/material/menu';
import {ViewEncapsulation, ViewChild, Injectable, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProjectService } from '@app/shared/services/project.service';


@Component({
  selector: 'app-elementlist',
  templateUrl: './elementlist.component.html',
  styleUrls: ['./elementlist.component.scss']
})
export class ElementlistComponent implements OnInit {
  elearray :any;
  displayMode: number;
  listarray: any[];
  elementArray: String[] =[];
  elements: any = this.share.elements;

  elementsList: any =this.share.elementslist;
  modalReference: any;
  selectedIndex: number;
  constructor(
    private modalService: NgbModal,
    private share: ShareService,
    private projectService: ProjectService

    ) { }
    newElementNameControl = new FormControl('', [Validators.required]);
 

  ngOnInit(): void {

    this.elements = this.share.elements;

    this.elementsList = this.share.elementslist;

    //alert(this.elements);

    this.elearray = this.elements;
    console.log(this.elearray);
    console.log(this.elearray[0].elementlist[0]);

    this.listarray=this.elementsList;
    console.log(this.listarray);
    console.log(this.listarray[0]);

  }

  public setRow(_index: number) {
    this.selectedIndex = _index;
  }

  AddCategory: string="welcome";

  // createcategory(){
  //   // debugger
  //   alert(this.AddCategory);
    
  // }


//   onDisplayModeChange(mode: number): void {
//     this.displayMode = mode;
//     console.log("hello");
// }

drop(event: CdkDragDrop<string[]>) {
  // moveItemInArray(this.movies, event.previousIndex, event.currentIndex);
  moveItemInArray(this.elementsList, event.previousIndex, event.currentIndex);
}

  closeResult = '';

  open(newelement) {
   this.modalReference= this.modalService.open(newelement, {ariaLabelledBy: 'modal-basic-title'})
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


  createElement(newElementNameControl: FormControl) {
    this.elementArray.push(newElementNameControl.value);
    this.modalReference.close();
  }  

}
