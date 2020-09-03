import { OnInit } from '@angular/core';
import { Component, ViewEncapsulation, ViewChild, Injectable ,NgModule} from '@angular/core';
import { DocumentEditorComponent,PrintService } from '@syncfusion/ej2-angular-documenteditor';
import { NgbModal,ModalDismissReasons} from '@ng-bootstrap/ng-bootstrap';
import { shareReplay } from 'rxjs/operators';

// import { NONE_TYPE } from '@angular/compiler';
// import { CdkDragDrop} from '@angular/cdk/drag-drop';

// import { Renderer2,  ElementRef, RendererFactory2 } from '@angular/core';
// import { DragDropModule } from '@angular/cdk/drag-drop';
// import {  moveItemInArray } from '@angular/cdk/drag-drop';
// import { interval, timer } from 'rxjs';
// import { map } from 'rxjs/operators'

@Component({
  selector: 'app-breakdown',
  templateUrl: './breakdown.component.html',
  styleUrls: ['./breakdown.component.scss'],
  encapsulation: ViewEncapsulation.None,
  // providers: [PrintService]

})

@Injectable({
  providedIn: 'root'
})   

export class BreakdownComponent implements OnInit {

          constructor(private modalService: NgbModal) {

             }
                  content0: string = "";
                  selectedText: string = '';


             ngOnInit() {

              }


     @ViewChild('document_editor')
      public documentEditor: DocumentEditorComponent;

      public onFileOpenClick(): void {

              document.getElementById('open_sfdt').click();
       }

      public onFileChange(e: any): void {
    
            if (e.target.files[0]) {
            let file = e.target.files[0];
            if (file.name.substr(file.name.lastIndexOf('.')) === '.sfdt') {
            let fileReader: FileReader = new FileReader();
            fileReader.onload = (e: any) => {
            let contents: string = e.target.result;
            this.documentEditor.open(contents);
        };

            fileReader.readAsText(file);
            this.documentEditor.documentName = file.name.substr(0, file.name.lastIndexOf('.'));

          }
      }
  }

  // drop(event: CdkDragDrop<string[]>) {
  //   // moveItemInArray(this.movies, event.previousIndex, event.currentIndex);
  //   moveItemInArray(this.users, event.previousIndex, event.currentIndex);
  // }

        open(content) {
              this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title' })
              .result.then((result) => {
              console.log(result);
              }, (reason) => {
              console.log('Err!', reason);
              });
      }

  handleClick() {
    var selection = window.getSelection();
    if (selection.toString().length === 0) {
      alert('you clicked');
    }

  }


  showSelectedText(content) {
    var text = "";
    if (window.getSelection) {
      text = window.getSelection().toString();
    } else {
      text = "jello";
    }
    this.selectedText = text;

    // setTimeout(() => {                           //<<<---using ()=> syntax
    // this.openSmall(this.content0);
    // }, 1000);

    if (text != "") {

      this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title', size: 'sm' })
        .result.then((result) => {
          console.log(result);
        }, (reason) => {
          console.log('Err!', reason);
        });
    }

  }

  mufunction(){
   
    var input, filter, ul, li, a, i, txtValue;
    input = document.getElementById("myInput");
    filter = input.value.toUpperCase();
    ul = document.getElementById("myUL");
    li = ul.getElementsByTagName("li");
    for (i = 0; i < li.length; i++) {
      a = li[i].getElementsByTagName("a")[0];
      txtValue = a.textContent || a.innerText;
      if (txtValue.toUpperCase().indexOf(filter) > -1) {
        li[i].style.display = "";
      } else {
        li[i].style.display = "none";
      }
    }
  }



  sortOrders: string[] = ["Year", "Title", "Author"];
  selectedSortOrder: string = "Sort by...";
  
  ChangeSortOrder(newSortOrder: string) { 

    
    this.selectedSortOrder = newSortOrder;
    alert(this.selectedSortOrder);
  }


}

export class NgbdModalBasic {

  closeResult = '';

  constructor(private modalService: NgbModal) {}


  

  open(sharewindow) {
    this.modalService.open(sharewindow, {ariaLabelledBy: 'modal-basic-title'}).result.then((result) => {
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
//   print(): void {
//     console.log("sekhr");
//     alert("sekhr");
//     let printContents, popupWin;
//     printContents = document.getElementById('print-section').innerHTML;
//     popupWin = window.open('', '_blank', 'top=0,left=0,height=100%,width=auto');
//     popupWin.document.open();
//     popupWin.document.write(`
//       <html>
//         <head>
//           <title>Print tab</title>
//           <style>
//           //........Customized style.......
//           </style>
//         </head>
//     <body onload="window.print();window.close()">${printContents}</body>
//       </html>`
//     );
//     popupWin.document.close();
// }
}











