import { CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { Component, OnInit } from '@angular/core';
import { ProjectService } from '@app/shared/services/project.service';

@Component({
  selector: 'app-indexing',
  templateUrl: './indexing.component.html',
  styleUrls: ['./indexing.component.scss']
})
export class IndexingComponent implements OnInit {
  document_id:any;
  documentData:any;
  sluglinesList:any=[];

  constructor(
    private projectService:ProjectService
  ) { }

  ngOnInit(): void {
    this.document_id=localStorage.getItem('documentId');
    this.fetchDocumentById();
  }
  drop(event: CdkDragDrop<string[]>) {
    // moveItemInArray(this.movies, event.previousIndex, event.currentIndex);
    moveItemInArray(this.sluglinesList, event.previousIndex, event.currentIndex);
  }


  fetchDocumentById() {
    console.log('this is document id',this.document_id)
    // return false;
    this.projectService.fetchDocumentsbyid(this.document_id)
    .subscribe(
      data => {
        // alert();
          this.documentData = data.response.scenesList;
          console.log("this is slugline list",this.documentData)
          var ArrayLength;
          ArrayLength=this.documentData.length;
          // console.log('this is array length',ArrayLength)
          if(ArrayLength != 0 && ArrayLength != 1)
          {
            this.singleArrayConvert(this.documentData);
          }
          
          if(ArrayLength==1){
            console.log('this is slugline',this.documentData[0])
            this.documentData[0].scene_body.forEach(element => {
              // console.log('this is sluglines',element)
              this.sluglinesList.push(element)
            });
          }
         
      },
      error => {
      }
    );
  }


  singleArrayConvert(documentData){
    console.log('this is function document data',documentData)

    documentData.forEach(element1 => {
      // console.log('this is shot lists',element1.scene_body)
      element1.scene_body.forEach(element => {
          // console.log('this is sluglines',element)
          this.sluglinesList.push(element)
        });
      
    });
    console.log("this is pushed array",this.sluglinesList)

    this.sluglinesList.forEach(element => {
      console.log('this is slugline list names',element.slugline_heading.numbering)
    });

  }


}
