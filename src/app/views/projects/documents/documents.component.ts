import { Component, OnInit } from '@angular/core';
import { NgbModal,ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { Form, FormBuilder,FormControl,FormGroup,Validators } from '@angular/forms';
import { CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { StoryDocument } from '../../../shared/models/document'

@Component({      
  selector: 'app-documents',
  templateUrl: './documents.component.html',
  styleUrls:  ['./documents.component.scss']
})
export class DocumentsComponent implements OnInit {
  documentList : any[] = [];
  modalReference : any;
  categoryFormControl: FormGroup;
  documentNameControl = new FormControl('', [Validators.required]);
 constructor( private formBuilder: FormBuilder, private modalService: NgbModal) { }
  
  ngOnInit() {

     this.categoryFormControl = this.formBuilder.group({
      
       documentNameControl:  ['',Validators.required,Validators.minLength(3),Validators.maxLength(10)], 

      });   


  }

  drop(event: CdkDragDrop<string[]>) {
    // moveItemInArray(this.movies, event.previousIndex, event.currentIndex);
    moveItemInArray(this.documentList, event.previousIndex, event.currentIndex);
  }

 // documentName = new FormControl('', [Validators.required]); 

  createDocument(documentName: FormControl) {
    var element = new StoryDocument();
     element.name= documentName.value;
   element.time = new Date();
    element.member = "1 member" ;
   console.log(documentName);

    this.documentList.push(element); 
    this.modalReference.close();
  }

  closeResult = '';

  open(newcategory) {
    this.modalReference = this.modalService.open(newcategory, {ariaLabelledBy: 'modal-basic-title'});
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

  // onSubmit() {
  //   this.selectionDiv=false;
  //   this.textDiv=true;
  // }


}
