import { CdkDrag, CdkDragDrop, CdkDragEnd, CdkDragMove, CdkDropList, CdkDropListGroup, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';
import { ViewportRuler } from '@angular/cdk/overlay';
import { Component, ElementRef, OnInit, ViewChild,ViewEncapsulation } from '@angular/core';
import { ProjectService } from '@app/shared/services/project.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { QuillEditorComponent } from 'ngx-quill';
import { filter } from 'rxjs/operators';
import { EncrDecrService } from '@app/shared/services/encrypt.service';
import { environment } from '@environments/environment';
import { NavigationService } from '@app/shared/services/navigation.service';
import { ToastrService } from 'ngx-toastr';
import { AddIndexComponent } from './add-index/add-index.component';
// import { StoryeditorComponent } from '../screenplay/storyeditor.component';

@Component({
  selector: 'app-indexing',
  templateUrl: './indexing.component.html',
  styleUrls: ['./indexing.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class IndexingComponent implements OnInit {
  // THIS FULL COMPONENT WORKING  BY HARIPRASATH
  @ViewChild('LastIndexChange') LastIndexChange:ElementRef
  @ViewChild('sluglineContentView') sluglineContentView:ElementRef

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
  
  
  moduleInnerLoading: boolean = false;
  reArrangeSluglineScenewise:any=[];
  scenesCountIndynamicData: any=[];
  tempSceneCountData:any=[];

  GlobaltargetIndexSceneNumber: any;
  GlobalnextIndexSceneNumber: any;
  Global_targetIndexSceneNumber: any;
  Global_nextIndexSceneNumber: any;
  Global_previousIndexSceneNumber: any;
  nextButton: boolean;
  cancelButton: boolean;
  updateScenesAndSluglines: any;
  divdivitions: string;
  sluglineHtmlContent: any;
  targetSc: any;
  previousSc: any;
  nextSc: string;
  project_id: string;
  document_name: string;
  sluglineContent: any;
  currentSluglineNumber: any;
  sluglineContentEn: string;
  currentsceneNumber: any;
  constructor(
    private viewportRuler: ViewportRuler,
    private projectService:ProjectService,
    private ngModel :NgbModal,
    private encrypted:EncrDecrService,
    private navigationService:NavigationService,
    private toastr:ToastrService
    
    ) {
    this.target = null;
    this.source = null;
  }

  ngOnInit(): void {
    console.log("Enter in Oninit function")
    this.project_id = localStorage.getItem('projectId');
    this.document_id=localStorage.getItem('documentId');
    this.project_name = localStorage.getItem('projectName'); 
    setTimeout(() => {
      this.document_name = localStorage.getItem('documentName');
    }, 700);
    this.navigationService.publishNavigationChange('this.project_id', this.document_id);
    this.moduleInnerLoading = true;
    this.fetchDocumentById();
    // setTimeout(() => {
    //   var pwd ="Green$$$999"
    //   var ans=this.encrypted.set(environment.wpsEncryptKey,pwd);
    //   console.log("Praveen Password",ans);
      
    // }, 200);
    // this.getAllUsersFromAdminLogin();
  }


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
           this.singleArrayConvert(this.documentData);
         
         
      },
      error => {
      }
    );
  }
  encryptSliglines(sceneList){

    sceneList.forEach(element1 => {
      this.sluglineHtmlContent="";
      var sluglineEncryptedTemp;

      sluglineEncryptedTemp='<div class="divblottype_6" id="'+element1.scene_id+'" data-block="scenetitle" data-scenetitle="'+element1.scene_heading.numbering+'">'+element1.scene_heading.content.en+'</div>';

       this.sluglineHtmlContent = this.divdivitions;
        element1.scene_body.forEach(element2 => {
            if(element2 != ''){
              let travel=this.encrypted.get(environment.wpsEncryptKey,element2.slugline_htmlcontent)
              sluglineEncryptedTemp += travel;
              if(element2.decrypt_synopsis){
                delete element2.decrypt_synopsis;
              }
              delete element2.character_Notarray;
            }

        });

        let encrypted = this.encrypted.set(environment.wpsEncryptKey,sluglineEncryptedTemp);
        element1.htmlcontent=encrypted;

      });
      
   return sceneList;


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


  getAllUsersFromAdminLogin(){
    this.projectService.getAllUsersFromAdminLogin()
    // .subscribe(
    //   data =>{
    //     console.log("this is get all users from admin login",data)
    //   },
    //   err =>{
    //     console.log("this is error",err)
    //   }
    // )
    .toPromise().then(res=>{
      console.log("this is promise",res.response)
    })
    .catch(err=>{
      console.log("this is err",err)
    })
    .finally(()=>{
      console.log("finaly key word")
    })


    this.projectService.getAllUsersFromAdminLogin()
    .subscribe(
      data =>{
        console.log("this is get all users from admin login",data.response)
      },
      err =>{
        console.log("this is error",err)
      }
    )
  }


  singleArrayConvert(documentData){
    console.log('this is function document data',documentData)
    this.sluglineCount=0;
    let scenesCount=1;
    this.sceneLength=[];
    if(documentData.length > 0){

      documentData.forEach(element1 => {
        var e2 = this.encrypted.get(environment.wpsEncryptKey,element1.htmlcontent)
        // var e21 = this.encrypted.get(environment.wpsEncryptKey,pwd)
        console.log("this is decrypt",e2)
        // console.log("this is decrypt",e21)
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
          this.moduleInnerLoading = false;
          scenesCount++;
        
      });
    }else if(documentData.length == 0){
      this.moduleInnerLoading = false;
    }
    
    console.log('this is scene count in array',this.scenesCountIndynamicData)
    console.log('this is scene length arry',this.sceneLength)
    console.log("this is pushed array",this.sluglinesList)
    console.log('this is scene and slugline counts',this.tempSceneCountData);
    this.sluglinesList.forEach(element => {
      if(element.slugline_synopsis){
        var decrypt =this.encrypted.get(environment.wpsEncryptKey,element.slugline_synopsis.content.en)
        element.decrypt_synopsis =decrypt
      }
      // var charecter
      // if(element.slugline_locations != []){
      //   element.slugline_locations.forEach(element => {
      //     charecter = element+','
      //   });
      // }
      // element.character_Notarray=charecter;
    });
  }
  @ViewChild(CdkDropListGroup) listGroup: CdkDropListGroup<CdkDropList>;
  @ViewChild(CdkDropList) placeholder: CdkDropList;
  @ViewChild(QuillEditorComponent, { static: true }) editorInstance: QuillEditorComponent
 
  public items: Array<number> = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

  public target: CdkDropList;
  public targetIndex: number;
  public source: CdkDropList;
  public sourceIndex: number;
  public dragIndex: number;
  public activeContainer;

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
    // console.log('this is next index',this.targetIndex+1)
    // console.log('this is slugline list length',this.sluglinesList.length)
    if(this.targetIndex-1 == -1){
      console.log("En1")
      this.sluglinesList[this.targetIndex].sceneNo=this.sluglinesList[this.targetIndex+1].sceneNo;
      
    }else if(this.sluglinesList.length == this.targetIndex+1){
      console.log("Single")
    }
    else {
      console.log("En2")
      this.Global_previousIndexSceneNumber=this.sluglinesList[this.targetIndex-1].sceneNo;
      this.Global_nextIndexSceneNumber=this.sluglinesList[this.targetIndex+1].sceneNo;
      this.Global_targetIndexSceneNumber=this.sluglinesList[this.targetIndex].sceneNo;
      
    var previousIndexSceneNumber=this.sluglinesList[this.targetIndex-1].sceneNo;
    var nextIndexSceneNumber=this.sluglinesList[this.targetIndex+1].sceneNo;
    var targetIndexSceneNumber=this.sluglinesList[this.targetIndex].sceneNo;
    
    if(this.sourceIndex!=this.targetIndex){
      if(previousIndexSceneNumber==nextIndexSceneNumber){
              console.log("En3")
              this.sluglinesList[this.targetIndex].sceneNo=this.sluglinesList[this.targetIndex-1].sceneNo;
            }else{
              if(targetIndexSceneNumber==previousIndexSceneNumber){
                  console.log("En4")
                  this.targetSc='';
                  this.previousSc='';
                  this.nextSc='';
                  this.nextSc=nextIndexSceneNumber;
                  this.targetSc=targetIndexSceneNumber;
                  this.previousSc=previousIndexSceneNumber;
                  this.cancelButton=false;
                  this.nextButton=true;
                }else{
                  console.log("En5")
                  this.targetSc='';
                  this.previousSc='';
                  this.nextSc='';
                  this.nextSc=nextIndexSceneNumber;
                  this.targetSc=targetIndexSceneNumber;
                  this.previousSc=previousIndexSceneNumber;
                  this.nextButton=false;
                  this.cancelButton=true;
                }
                console.log("DEFENITION OF THE THIS ORIENTED",this.LastIndexChange)
                this.modalReference1 =this.ngModel.open(this.LastIndexChange,{
                  ariaLabelledBy: "modal-basic-title",
                  windowClass:'popup',
                  size: "sm",
                });
            }
        }
    }
    
  }
  nextScene=()=>{
  this.sluglinesList[this.targetIndex].sceneNo = this.Global_nextIndexSceneNumber;
  this.toastr.success("Success",'Update Success!',{timeOut : 3000, closeButton: true, progressBar: true})
  console.log("Printing statements1",this.sluglinesList)
    this.modalReference1.close();

  }
  currentScene=()=>{
  this.sluglinesList[this.targetIndex].sceneNo = this.Global_targetIndexSceneNumber;
  this.toastr.success("Success",'Update Success!',{timeOut : 3000, closeButton: true, progressBar: true})
  this.modalReference1.close();

  }
  previousScene=()=>{
  this.sluglinesList[this.targetIndex].sceneNo = this.Global_previousIndexSceneNumber;
  this.toastr.success("Success",'Update Success!',{timeOut : 3000, closeButton: true, progressBar: true})
  this.modalReference1.close();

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

 


  save(){
    // this.moduleInnerLoading = true;
    this.sluglinesListTemp=[];
    var i=1;
    this.sluglinesList.forEach(element => {
      element.slugline_heading.numbering=i;
      i++;
    });
    console.log("this is loaded document data",this.documentData)
    console.log("this is loaded document data",this.sluglinesList)

    // return false;
    var finalIndex=0;
    for(let i=1;i<=this.documentData.length;i++){
      var differentSceneSplit=[];

      this.sluglinesList.forEach(element => {
        if(element.sceneNo==i){
          differentSceneSplit.push(element);
        }
      });
      this.documentData[finalIndex].scene_body = differentSceneSplit;
      console.log("Printing details 2",differentSceneSplit)
      finalIndex++;
    }

    console.log("loaded document data",this.documentData)
    // return false;
    let finalSluglinesChange=this.encryptSliglines(this.documentData);
    console.log("This is final output",finalSluglinesChange)
    // return false;
      this.projectService.updateSluglineNumbersIndexing(this.document_id,finalSluglinesChange)
      .subscribe(data =>{
        console.log(data);
        this.toastr.success('Success','Saved Successfully',{timeOut: 3000, closeButton: true, progressBar: true})
        this.moduleInnerLoading = false;
        this.fetchDocumentById();
      })
    console.log("this is loaded document data",finalSluglinesChange)
    this.modalReference1.close();
  }



  reset(){
    this.fetchDocumentById();
    this.toastr.success('Success','Reset Slugline Numbers',{timeOut: 3000,closeButton: true,progressBar:true})
    this.modalReference1.close();
  }
 

  Cancel = () =>{
    this.modalReference1.close();
  }

  getSluglineContent=(sluglineNumber,sceneNo)=>{
    console.log("click ebvent",this.documentData);
    console.log("click ebvent23",this.sluglinesList);

    this.documentData.forEach(element1 => {
      
      element1.scene_body.forEach(element2 => {
       
          if(element2.slugline_heading.numbering==sluglineNumber){
            
            this.sluglineContent= this.encrypted.get(environment.wpsEncryptKey,element2.slugline_htmlcontent)
            this.currentSluglineNumber=sluglineNumber;
            this.currentsceneNumber=sceneNo;
          }


      });
    });

    this.modalReference1 =this.ngModel.open(this.sluglineContentView,{
      ariaLabelledBy: "modal-basic-title",
      size: "lg",
    });
  }

  popupAll(){
    this.modalReference1.close();
    // this.modalReference2.close();
    
  }
  addSlugline(){
    console.log("Prinitng ")
    this.sluglinesList.map(result =>{
      result.slugline_breakdown_htmlcontent
      if(result.slugline_heading.numbering == 1){
        var decrypt1 = this.encrypted.get(environment.wpsEncryptKey,result.slugline_breakdown_htmlcontent)
        console.log("Printing decrypt data decrypt1",decrypt1)
        var decrypt2 = this.encrypted.get(environment.wpsEncryptKey,result.slugline_htmlcontent)
        console.log("Printing decrypt data decrypt2",decrypt2)
        var decrypt3 = this.encrypted.get(environment.wpsEncryptKey,result.slugline_shotdivisions_htmlcontent)
        console.log("Printing decrypt data decrypt3",decrypt3)
      }
    })
    // console.log("Priinitng data length",this.sluglinesList.length)
    const modelreference = this.ngModel.open(AddIndexComponent,{
      ariaLabelledBy: "modal-basic-title",
      size: "md",
    })
    modelreference.componentInstance.numberOfSlugline = this.sluglinesList.length
    modelreference.result.then(result =>{
      console.log("Printing Popup result",result)
      var slugline = {
        breakdown_reset:"N",
        shotdivisions_reset:"N",
        sl_offset_height:64,
        slugline_body:[],
        sceneNo:'1',
        slugline_breakdown_htmlcontent:"",
        slugline_characters:[],
        slugline_count:[],
        slugline_elements:[],
        slugline_elements_data:[],
        slugline_elements_disp:[],
        slugline_heading:{ 
          class_name :"divblottype_0",
          content:{en: ''},
          context:{en: ''},
          div_id:"",
          numbering:"1",
          offset_height:64,
          sequence:{en: ''},
          setting:{en: ''}
        },
        slugline_htmlcontent:"",
        slugline_id:"",
        slugline_locations:[],
        slugline_pages:"",
        slugline_shotdivisions_htmlcontent:""
      }

      // if(result){
      // }
      var sluglineEncryptedTemp='<div class="divblottype_0" id="" data-block="slugline" data-sceneslugnumber="1.'+result.sluglineCardNumber+'">'+result.sluglineType+" "+result.sluglineHeading+" - "+result.sluglineLocations+'</div>';
      console.log("Prinitng slugline value",sluglineEncryptedTemp)
      var decrypt = this.encrypted.set(environment.wpsEncryptKey,sluglineEncryptedTemp)
      console.log("prinitng encrypt data",decrypt)
      slugline.slugline_heading.content.en = result.sluglineType+" "+result.sluglineHeading+" - "+result.sluglineLocations;
      slugline.slugline_heading.context.en = result.sluglineType;
      slugline.slugline_heading.numbering = result.sluglineCardNumber;
      slugline.slugline_heading.sequence.en = result.sluglineLocations;
      slugline.slugline_heading.setting.en = result.sluglineHeading;
      slugline.slugline_htmlcontent = decrypt;
      slugline.slugline_breakdown_htmlcontent = decrypt;
      slugline.slugline_shotdivisions_htmlcontent = decrypt;

      console.log("Setting up slugline datas",result.sluglineCardNumber-1)
      // if(result.sluglineCardNumber == 1)
      this.sluglinesList.splice(result.sluglineCardNumber-1, 0,slugline )
      console.log("Pritning date",this.sluglinesList)
      for(var i=0; i<this.sluglinesList.length; i++){
        console.log("Printing data",this.sluglinesList[i])
        this.sluglinesList[i].slugline_heading.numbering = i + 1;
      }
      this.save();
    })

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
