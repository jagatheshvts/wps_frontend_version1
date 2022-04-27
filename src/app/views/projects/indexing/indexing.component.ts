import { CdkDrag, CdkDragDrop, CdkDragEnd, CdkDragMove, CdkDropList, CdkDropListGroup, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';
import { ViewportRuler } from '@angular/cdk/overlay';
import { Component, OnInit, ViewChild,ViewEncapsulation } from '@angular/core';
import { ProjectService } from '@app/shared/services/project.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-indexing',
  templateUrl: './indexing.component.html',
  styleUrls: ['./indexing.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class IndexingComponent implements OnInit {
  document_id:any;
  documentData:any;
  sluglinesList:any=[];
  sluglinesListTemp:any=[];
  project_name: string;
  modalReference1: any;
  modalReference2: any;
  documentId: any;
  sluglineCount:any;
  sceneLength:any=[];
  

  reArrangeSluglineScenewise:any=[];
  scenesCountIndynamicData: any=[];
  tempSceneCountData:any=[];
  // scenSlugline:any=[];
  // viewportRuler: any;

  // todo = ['Get to work', 'Pick up groceries', 'Go home', 'Fall asleep','Get up', 'Brush teeth', 'Take a shower', 'Check e-mail', 'Walk dog'];

  done = ['Get up', 'Brush teeth', 'Take a shower', 'Check e-mail', 'Walk dog'];


  items: Array<number> = Array.from({ length: 21 }, (v, k) => k + 1);
  // two dimensional table matrix representing view model
  itemsTable: Array<number[]>;

  // fix column width as defined in CSS (150px + 5px margin)
  boxWidth = 155;
  // calculated based on dynamic row width
  columnSize: number;

  constructor(
    private viewportRuler: ViewportRuler,
    private projectService:ProjectService,
    private ngModel :NgbModal
    ) {
    this.target = null;
    this.source = null;
  }

  ngOnInit(): void {
    this.document_id=localStorage.getItem('documentId');
    this.project_name = localStorage.getItem('projectName'); 
    // this.documentId =localStorage.getItem('documentId')
    this.fetchDocumentById();
  }
  // drop(event: CdkDragDrop<string[]>) {
    
  //   moveItemInArray(this.sluglinesList, event.previousIndex, event.currentIndex);
  //  console.log("this previous index",event.previousIndex)
  //  console.log("this currentIndex index",event.currentIndex)
  // }


  fetchDocumentById() {
    console.log('this is document id',this.document_id)
    // return false;
    this.projectService.fetchDocumentsbyid(this.document_id)
    .subscribe(
      data => {
        this.sluglinesList=[];

          this.documentData = data.response.scenesList;
          console.log("this is slugline list",this.documentData)
          var ArrayLength;
          ArrayLength=this.documentData.length;
          // if(ArrayLength != 0 )
          // {
           this.singleArrayConvert(this.documentData);
          // }
          
          // if(ArrayLength==1){
          //   this.sluglineCount=0;
          //   console.log('this is slugline',this.documentData[0])
          //   this.documentData[0].scene_body.forEach(element => {
          //     this.sluglinesList.push(element)
          //     this.sluglineCount++;
          //   });
          //   console.log('this is slugline count',this.sluglineCount)
          // }
         
      },
      error => {
      }
    );
  }

  openPopupSave = (TemplateName) =>{
    this.modalReference1 =this.ngModel.open(TemplateName,{
      ariaLabelledBy: "modal-basic-title",
      windowClass:'popup',
      size: "sm",
    });
  }

  openPopupReset = (TemplateName) =>{
    this.modalReference1=this.ngModel.open(TemplateName,{
      ariaLabelledBy: "modal-basic-title",
      windowClass:'popup',
      size: "sm",
    });
  }


  singleArrayConvert(documentData){
    console.log('this is function document data',documentData)
    this.sluglineCount=0;
    let scenesCount=1;
    this.sceneLength=[];
    documentData.forEach(element1 => {
      this.sceneLength.push(element1.scene_body.length);
      // this.scenSlugline.push(element1);
      var sceneAndSlugline={
        sceneNo:scenesCount,
        Sluglines:element1.scene_body
      }
      this.scenesCountIndynamicData.push(scenesCount);
      this.tempSceneCountData.push(sceneAndSlugline);

      element1.scene_body.forEach(element => {
          element.sceneNo=element1.scene_heading.numbering;
          this.sluglinesList.push(element)
          console.log('this is scene nos',element1.scene_heading.numbering)
          this.sluglineCount++;
        });

        scenesCount++;
      
    });
    console.log('this is scene count in array',this.scenesCountIndynamicData)
    console.log('this is scene length arry',this.sceneLength)
    console.log("this is pushed array",this.sluglinesList)
    // console.log('this is slugline count',this.sluglineCount)
    // this.scenesCountIndynamicData.forEach(element => {
    //   var sceneAndSlugline={
    //     sceneNo:element,
    //     Sluglines:this.sluglinesList
    //   }
    //   this.tempSceneCountData.push(sceneAndSlugline);
    // });
    console.log('this is scene and slugline counts',this.tempSceneCountData);
  }
  @ViewChild(CdkDropListGroup) listGroup: CdkDropListGroup<CdkDropList>;
  @ViewChild(CdkDropList) placeholder: CdkDropList;

  // public items: Array<number> = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

  public target: CdkDropList;
  public targetIndex: number;
  public source: CdkDropList;
  public sourceIndex: number;
  public dragIndex: number;
  public activeContainer;

  // constructor(private viewportRuler: ViewportRuler) {
  //   this.target = null;
  //   this.source = null;
  // }

  ngAfterViewInit() {
    let phElement = this.placeholder.element.nativeElement;

    phElement.style.display = "none";
    phElement.parentElement.removeChild(phElement);
  }

  add() {
    this.items.push(this.items.length + 1);
  }

  shuffle() {
    this.items.sort(function() {
      return 0.5 - Math.random();
    });
  }

  dragMoved(e: CdkDragMove) {
    let point = this.getPointerPositionOnPage(e.event);

    this.listGroup._items.forEach(dropList => {
      if (__isInsideDropListClientRect(dropList, point.x, point.y)) {
        this.activeContainer = dropList;
        return;
      }
    });
  }


  getItemsTable(tableElement: Element): number[][] {
    // calculate column size per row
    const { width } = tableElement.getBoundingClientRect();
    const columnSize = Math.round(width / this.boxWidth);
    // view has been resized? => update table with new column size
    if (columnSize != this.columnSize) {
      this.columnSize = columnSize;
      this.initTable();
    }
    return this.itemsTable;
  }

  initTable() {
    // create table rows based on input list
    // example: [1,2,3,4,5,6] => [ [1,2,3], [4,5,6] ]
    this.itemsTable = this.items
      .filter((_, outerIndex) => outerIndex % this.columnSize == 0) // create outter list of rows
      .map((
        _,
        rowIndex // fill each row from...
      ) =>
        this.items.slice(
          rowIndex * this.columnSize, // ... row start and
          rowIndex * this.columnSize + this.columnSize // ...row end
        )
      );
  }

  reorderDroppedItem(event: CdkDragDrop<number[]>) {
    // same row/container? => move item in same row
    if (event.previousContainer === event.container) {
      moveItemInArray(
        event.container.data,
        event.previousIndex,
        event.currentIndex
      );
    } else {
      // different rows? => transfer item from one to another list
      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex
      );
    }

    console.log( event.container.data);
    console.log(event.previousIndex);
    console.log( event.currentIndex);
    console.log(event.previousContainer.data);
    console.log(event.container.data);
    

    // update items after drop: flatten matrix into list
    // example: [ [1,2,3], [4,5,6] ] => [1,2,3,4,5,6]
    this.items = this.itemsTable.reduce(
      (previous, current) => previous.concat(current),
      []
    );

    // re-initialize table - makes sure each row has same numbers of entries
    // example: [ [1,2], [3,4,5,6] ] => [ [1,2,3], [4,5,6] ]
    this.initTable();
  }

  dropListDropped() {
    if (!this.target) return;

    let phElement = this.placeholder.element.nativeElement;
    let parent = phElement.parentElement;

    phElement.style.display = "none";

    parent.removeChild(phElement);
    parent.appendChild(phElement);
    parent.insertBefore(
      this.source.element.nativeElement,
      parent.children[this.sourceIndex]
    );

    this.target = null;
    this.source = null;

    if (this.sourceIndex != this.targetIndex)
      moveItemInArray(this.sluglinesList, this.sourceIndex, this.targetIndex);
    console.log("save here!", this.items);
  }

  dropListEnterPredicate = (drag: CdkDrag, drop: CdkDropList) => {
    if (drop == this.placeholder) return true;

    if (drop != this.activeContainer) return false;

    let phElement = this.placeholder.element.nativeElement;
    let sourceElement = drag.dropContainer.element.nativeElement;
    let dropElement = drop.element.nativeElement;

    let dragIndex = __indexOf(
      dropElement.parentElement.children,
      this.source ? phElement : sourceElement
    );
    let dropIndex = __indexOf(dropElement.parentElement.children, dropElement);

    if (!this.source) {
      this.sourceIndex = dragIndex;
      this.source = drag.dropContainer;

      phElement.style.width = sourceElement.clientWidth + "px";
      phElement.style.height = sourceElement.clientHeight + "px";

      sourceElement.parentElement.removeChild(sourceElement);
    }

    this.targetIndex = dropIndex;
    this.target = drop;

    phElement.style.display = "";
    dropElement.parentElement.insertBefore(
      phElement,
      dropIndex > dragIndex ? dropElement.nextSibling : dropElement
    );

    // this.placeholder.enter(
    //   drag,
    //   drag.element.nativeElement.offsetLeft,
    //   drag.element.nativeElement.offsetTop
    // );
    this.placeholder._dropListRef.enter(
      drag._dragRef,
      drag.element.nativeElement.offsetLeft,
      drag.element.nativeElement.offsetTop
    );

    return false;
  };

  /** Determines the point of the page that was touched by the user. */
  getPointerPositionOnPage(event: MouseEvent | TouchEvent) {
    // `touches` will be empty for start/end events so we have to fall back to `changedTouches`.
    const point = __isTouchEvent(event)
      ? event.touches[0] || event.changedTouches[0]
      : event;
    const scrollPosition = this.viewportRuler.getViewportScrollPosition();

    return {
      x: point.pageX - scrollPosition.left,
      y: point.pageY - scrollPosition.top
    };
  }

  onClick(event) {
    console.log(event);
    alert("click!");
  }


  save(){
    // alert("this is alert box");
    return false;
    console.log("this is loaded document data",this.documentData)
    this.sluglinesListTemp=[];
    var i=1;
    this.sluglinesList.forEach(element => {
      element.slugline_heading.numbering=i;
     
      // console.log('this is increment',i)
      this.sluglinesListTemp.push(element)
      i++;
    });
    console.log('this is slugline list renumbering',this.sluglinesListTemp)
    console.log('this is before slugline change',this.documentData)
    var original_data=[];
    original_data=this.documentData;
    var dummy_data=[];
    dummy_data=original_data;
    original_data.forEach(element1 => {

      element1.scene_body.forEach(element => {
        // elementconosole
        // console.log("this is slugline datas",element.slugline_heading.numbering)
        element.slugline_heading.numbering=i;
        i++;
      });

    });
    console.log('this is document data fromre nummbering',original_data)
    console.log("this is loaded document data",this.documentData)
    return false;
    console.log('this is documnet id',this.sluglinesListTemp)
    // this.projectService.updateSluglineNumbersIndexing(this.document_id,this.documentData)
    // .subscribe(data =>{
    //   console.log(data.message);
    // })


    // console.log('this is output numbering values',this.sluglinesListTemp)
    this.modalReference1.close();
  }

  // sluglineOrederedByScenes(sluglinesListTemp){
  //   let previous_length=0;
  //   var scene_body=[];
  //   let i=0;
  //   this.reArrangeSluglineScenewise=[];
  //   var j=1;

  //   this.sceneLength.forEach(element => {
  //     var scene_body=[];

  //     for( i=previous_length;i<element+previous_length;i++){
        
  //       sluglinesListTemp[i].sceneNo=j;
  //       scene_body.push(sluglinesListTemp[i])

  //     }

  //     this.reArrangeSluglineScenewise.push(scene_body);
  //     previous_length=element+previous_length;
  //     j++;

  //   });
  //   // console.log('this is reArrange sluglines',this.reArrangeSluglineScenewise)
  //   // console.log('this is loded document data',this.documentData)
  //   for(let k=0;k<this.reArrangeSluglineScenewise.length;k++){

  //     for(let m=0;m<this.documentData.length;m++){

  //       if(k==m){
  //         this.documentData[k].scene_body=this.reArrangeSluglineScenewise[k]
  //         // console.log("this is splited document data",this.documentData[k].scene_body)
  //         // console.log('this is rearrange document data',this.reArrangeSluglineScenewise[k])
  //       }

  //     }

  //   }
  //   console.log('this is document data',this.documentData)
  //   return this.documentData;
  // }




  reset(){
    this.fetchDocumentById();
    this.modalReference1.close();
  }
 

  Cancel = () =>{
    this.modalReference1.close();
  }
}

function __indexOf(collection, node) {
  return Array.prototype.indexOf.call(collection, node);
}

/** Determines whether an event is a touch event. */
function __isTouchEvent(event: MouseEvent | TouchEvent): event is TouchEvent {
  return event.type.startsWith("touch");
}

function __isInsideDropListClientRect(
  dropList: CdkDropList,
  x: number,
  y: number
) {
  const {
    top,
    bottom,
    left,
    right
  } = dropList.element.nativeElement.getBoundingClientRect();
  return y >= top && y <= bottom && x >= left && x <= right;

}
