import { CdkDrag, CdkDragDrop, CdkDragEnd, CdkDragMove, CdkDropList, CdkDropListGroup, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';
import { ViewportRuler } from '@angular/cdk/overlay';
import { Component, ComponentFactoryResolver, ElementRef, OnInit, ViewChild,ViewEncapsulation } from '@angular/core';
import { ProjectService } from '@app/shared/services/project.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { QuillEditorComponent } from 'ngx-quill';
import { filter } from 'rxjs/operators';
import { EncrDecrService } from '@app/shared/services/encrypt.service';
import { environment } from '@environments/environment';
import { NavigationService } from '@app/shared/services/navigation.service';
import { ToastrService } from 'ngx-toastr';
import { AddIndexComponent } from './add-index/add-index.component';
import { async } from 'rxjs/internal/scheduler/async';
import { coerceCssPixelValue } from '@angular/cdk/coercion';
import { isNgContent } from '@angular/compiler';
import { BreakdownService } from '@app/shared/services/breakdown.service';
import { DatePipe } from '@angular/common';
import { Console } from 'console';
import { Observable } from 'rxjs/Observable';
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
  deactivate = false;
  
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
  projectSharedStatus : any;
  projectMenuStatus : any;
  constructor(
    private viewportRuler: ViewportRuler,
    private projectService:ProjectService,
    private ngModel :NgbModal,
    private encrypted:EncrDecrService,
    private navigationService:NavigationService,
    private toastr:ToastrService,
    private BreakdownService : BreakdownService,
    private datePipe : DatePipe
    
    ) {
    this.target = null;
    this.source = null;
  }
  documentType : any;

  ngOnInit(): void {
    // const dates = ["2022-12-14T18:30:00.000Z","2022-12-02T18:30:00.000Z"];
    // dates.sort();
    // console.log("Pritning date sorting",dates);
    // var a=10;
    // var b=5;
    // console.log("Printing a",a,"Printing b",b);
    // [a,b] = [b,a]
    // console.log("Printing a",a,"Printing b",b)
    // console.log("Enter in Oninit function")
    this.documentType = localStorage.getItem("documentType");
    this.project_id = localStorage.getItem('projectId');
    this.document_id=localStorage.getItem('documentId');
    this.projectSharedStatus = localStorage.getItem('projectType')
    if(this.projectSharedStatus == 'SharedProject'){
      var menuStatus = JSON.parse(localStorage.getItem('projectStatus'))
      this.projectMenuStatus = menuStatus[0].submenuArray[2].subMenuStatus
    }
    this.project_name = localStorage.getItem('projectName'); 
    setTimeout(() => {
      this.document_name = localStorage.getItem('documentName');
    }, 700);
    this.navigationService.publishNavigationChange(this.project_id, this.document_id);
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
    // debugger
    console.log("Deleting scenelist",sceneList)
    sceneList.forEach(element1 => {
      // debugger
      this.sluglineHtmlContent="";
      var sluglineEncryptedTemp = "";
      // debugger
      if(element1.htmlcontent == ""){
        // debugger
        // alert(1)
        sluglineEncryptedTemp = '<div class="divblottype_6" id="'+element1.scene_id+'" data-block="scenetitle" data-scenetitle="'+element1.scene_heading.numbering+'">'+element1.scene_heading.content.en+'</div>';
      }else{
        // alert(2)
        // debugger
        var deleteElement = document.createElement("div"); 
        var getScene = true;
        var getSceneSy = true;
        deleteElement.innerHTML =  this.encrypted.get(environment.wpsEncryptKey, element1.htmlcontent);
        deleteElement.querySelectorAll('div').forEach( function (item, index){
          if(getScene){
            if(item.className == "divblottype_6"){
              sluglineEncryptedTemp += item.outerHTML;
              getScene = false;
            }
          }
          if(getSceneSy){
            if(item.className == "divblottype_11"){
             sluglineEncryptedTemp += item.outerHTML;
             getSceneSy = false;
            }
          }
        })
      }
      // debugger
      console.log("Printing debugs",element1.scene_body)
       this.sluglineHtmlContent = this.divdivitions;
        element1.scene_body.forEach(element2 => {
          console.log("Prinitng console element",element2)
            if(element2 != ''){
              // alert('enter')
              let travel=this.encrypted.get(environment.wpsEncryptKey,element2.slugline_htmlcontent)
              console.log("loopings",travel)
              sluglineEncryptedTemp += travel;
              if(element2.decrypt_synopsis){
                delete element2.decrypt_synopsis;
              }
              delete element2.character_Notarray;
            }

        });
        console.log("Printing before slug numbers",sluglineEncryptedTemp)
        let encrypted = this.encrypted.set(environment.wpsEncryptKey,sluglineEncryptedTemp);
        element1.htmlcontent = encrypted;

      });
      
   return sceneList;


  }

  openPopupSave = (TemplateName) =>{
    this.modalReference1 =this.ngModel.open(TemplateName,{
      ariaLabelledBy: "modal-basic-title",
      // windowClass:'popup',
      // size: "md",
    });
  }

  openPopupReset = (TemplateName) =>{
    this.modalReference1=this.ngModel.open(TemplateName,{
      ariaLabelledBy: "modal-basic-title",
      // windowClass:'popup',
      // size: "md",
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
    this.tempSceneCountData = [];
    if(documentData.length > 0){

      documentData.forEach(element1 => {
        console.log("Printing document data",element1)
        var e2 = this.encrypted.get(environment.wpsEncryptKey,element1.htmlcontent)
        // var e21 = this.encrypted.get(environment.wpsEncryptKey,pwd)
        console.log("this is decrypt",e2)
        // console.log("this is decrypt",e21)
        this.sceneLength.push(element1.scene_body.length);
        // this.scenSlugline.push(element1);
       
        this.scenesCountIndynamicData.push(scenesCount);
  
        element1.scene_body.forEach(element => {
          // console.log("Prining element",element)
          if(element.slugline_id){
            element.sceneNo=element1.scene_heading.numbering;
            this.sluglinesList.push(element)
            // console.log('this is scene nos',element1.scene_heading.numbering)
            this.sluglineCount++;
          }else {
            // return false;
            // alert("Enter")
            // element = [];
            element1.scene_body = []
          }
        });
        var sceneAndSlugline={
          sceneNo:scenesCount,
          Sluglines:element1.scene_body
        }
        this.tempSceneCountData.push(sceneAndSlugline);
        console.log("Printing slugline scene body",element1.scene_body)
        this.moduleInnerLoading = false;
        scenesCount++;
        
      });
      // var addSlug = {
      //   addSlug  : true
      // }
      // this.sluglinesList.push(addSlug)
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
    // this.sluglinesList.map(result =>{
      // console.log("Prunitng decrypt1",this.encrypted.get(environment.wpsEncryptKey,this.sluglinesList[0].slugline_breakdown_htmlcontent))
      // console.log("Prunitng decrypt2",this.encrypted.get(environment.wpsEncryptKey,this.sluglinesList[0].slugline_htmlcontent))
      // console.log("Prunitng decrypt3",this.encrypted.get(environment.wpsEncryptKey,this.sluglinesList[0].slugline_shotdivisions_htmlcontent))
      // console.log("Prunitng decrypt4",this.encrypted.get(environment.wpsEncryptKey,this.sluglinesList[0].slugline_body[0].content.en))
      // console.log("Prunitng decrypt4",this.encrypted.get(environment.wpsEncryptKey,result.slugline_breakdown_htmlcontent))
      // console.log("Prunitng decrypt2")
      // console.log("Prunitng decrypt3")
      // console.log("Prunitng decrypt4")
    // })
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

  dropListDropped(event) {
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
    if(this.projectSharedStatus == 'SharedProject' && this.projectMenuStatus == 'Read'){
      return;
    } 

    if (this.sourceIndex != this.targetIndex)
      moveItemInArray(this.sluglinesList, this.sourceIndex, this.targetIndex);
    // console.log('this is next index',this.targetIndex+1)
    // console.log('this is slugline list length',this.sluglinesList.length)


    if(this.targetIndex-1 == -1){
      this.deactivate = true;
      console.log("En1")
      this.sluglinesList[this.targetIndex].sceneNo=this.sluglinesList[this.targetIndex+1].sceneNo;
      
    }else if(this.sourceIndex == this.targetIndex){
      this.deactivate = true;
      console.log("Single",this.targetIndex)
      
    }else {
      this.deactivate = true;
      console.log("En2")
      this.Global_previousIndexSceneNumber=this.sluglinesList[this.targetIndex-1].sceneNo;
      if(this.sluglinesList[this.targetIndex+1]){
        this.Global_nextIndexSceneNumber=this.sluglinesList[this.targetIndex+1].sceneNo;
        var nextIndexSceneNumber=this.sluglinesList[this.targetIndex+1].sceneNo;
      }else{
        this.Global_nextIndexSceneNumber=this.sluglinesList[this.targetIndex].sceneNo;
        var nextIndexSceneNumber=this.sluglinesList[this.targetIndex].sceneNo;
      }
      this.Global_targetIndexSceneNumber=this.sluglinesList[this.targetIndex].sceneNo;
      
      var previousIndexSceneNumber=this.sluglinesList[this.targetIndex-1].sceneNo;
      var targetIndexSceneNumber=this.sluglinesList[this.targetIndex].sceneNo;
      
      if(this.sourceIndex!=this.targetIndex){
        if((previousIndexSceneNumber==nextIndexSceneNumber) || (this.sluglinesList.length == this.targetIndex + 1 && previousIndexSceneNumber != nextIndexSceneNumber)){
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
                    // size: "md",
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
    
      this.sluglinesListTemp=[];
      var i=1;
      console.log("Printing ==>",this.sluglinesList)
      // return false;
      this.sluglinesList.forEach(element => {

        var el = document.createElement('div');
        el.innerHTML = this.encrypted.get(environment.wpsEncryptKey,element.slugline_htmlcontent);
        var slugline_htmlcontentContent = '';
        el.querySelectorAll('div').forEach(function (item, index) {

          console.log("Printing item",item)
          // Normol numbering content
          if(localStorage.getItem("documentType") == "0" || !localStorage.getItem("documentType")){
            if(item.className == "divblottype_0"){
              item.setAttribute("data-sceneslugnumber",element.sceneNo +'.'+ i)
            }
          }
          // Asci numbering content
          else if(localStorage.getItem("documentType") == "1"){
            if(item.className == "divblottype_0"){
              item.setAttribute("data-sceneslugnumber",element.slugline_heading.numbering)
            }
          }
          slugline_htmlcontentContent += item.outerHTML;
        });
        element.slugline_htmlcontent = this.encrypted.set(environment.wpsEncryptKey,slugline_htmlcontentContent);



        // Set a scenes slugline number
        var el1 = document.createElement('div');
        el1.innerHTML = this.encrypted.get(environment.wpsEncryptKey,element.slugline_breakdown_htmlcontent);
        var slugline_breakdown_htmlcontenttContent = '';
        el1.querySelectorAll('div').forEach(function (item, index) {
          // Normol scene numbering
          if(localStorage.getItem("documentType") == "0" || !localStorage.getItem("documentType")){

            if(item.className == "divblottype_0"){
              item.setAttribute("data-sceneslugnumber",element.sceneNo +'.'+ i)
            }
          }
          // Asci numbering
          else if(localStorage.getItem("documentType") == "1"){
            if(item.className == "divblottype_0"){
              item.setAttribute("data-sceneslugnumber",element.slugline_heading.numbering)
            }
          }
          slugline_breakdown_htmlcontenttContent += item.outerHTML;
        });
        element.slugline_breakdown_htmlcontent = this.encrypted.set(environment.wpsEncryptKey,slugline_breakdown_htmlcontenttContent);
        element.slugline_shotdivisions_htmlcontent = this.encrypted.set(environment.wpsEncryptKey,slugline_breakdown_htmlcontenttContent);
        // Set a numbering normol scene numbering
        if(localStorage.getItem("documentType") == "0" || !localStorage.getItem("documentType") ){
          element.slugline_heading.numbering=i;
        }
        i++;
      });
      console.log("this is loaded document data",this.sluglinesList)
      var el = document.createElement('div');
      
      var finalIndex=0;
      for(let i=1;i<=this.documentData.length;i++){
        var differentSceneSplit=[];
        this.sluglinesList.forEach(element => {
          if(element.sceneNo==i){
            differentSceneSplit.push(element);
          }
        });
        this.documentData[finalIndex].scene_body = differentSceneSplit;
        finalIndex++;
      }
      let finalSluglinesChange=this.encryptSliglines(this.documentData);

       //  CHECK UPDATE SCENE IDS BECAUSE BREAKDOWN CONTENT
       this.BreakdownService.FetchSceneNameList(this.project_id, this.document_id)
       .subscribe(datafirst =>{
         console.log("getting a details",)
         if(datafirst.scenesList.length == 0){
 
           var date = new Date();
           let createdDate = this.datePipe.transform(date, "yyyy-MM-dd");
           this.projectService.insertScripts(this.project_id, this.document_id, createdDate, finalSluglinesChange)
           .subscribe(
             async(data) => {
             console.log("Printing insert data",data)
           })
 
         }else {
           this.projectService.updateScripts(this.project_id, this.document_id, finalSluglinesChange)
           .subscribe(
             data => {
               console.log("printing update data",data)
             }
           );
         }
       })


      this.projectService.updateSluglineNumbersIndexing(this.document_id,finalSluglinesChange)
      .subscribe(data =>{
        console.log(data);
        this.toastr.success('Success','Saved Successfully',{timeOut: 3000, closeButton: true, progressBar: true})
        this.moduleInnerLoading = false;
        this.deactivate = false;
        this.fetchDocumentById();
        
      })

      if(this.modalReference1){
        
        this.modalReference1.close();
      }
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
  addSlugline(buttonType , editSlugline : Object = {}, index = undefined){
    console.log("Printing temp count data",this.tempSceneCountData)
    var constSlugNumber;
    var constSceneNumber;
    var actionType = undefined;
    var decryptSynopsis = undefined;
    if(buttonType == 'down'){
      actionType = "Down";
      if(localStorage.getItem("documentType") == "0" || !localStorage.getItem("documentType")){
        if(this.sluglinesList.length != 0){
          constSlugNumber = +this.sluglinesList[this.sluglinesList.length - 1].slugline_heading.numbering + 1;
          constSceneNumber = +this.sluglinesList[this.sluglinesList.length - 1].sceneNo ;
        }else if(this.sluglinesList.length == 0){
          constSlugNumber = 1;
          constSceneNumber = 1;
        }
      }else if(localStorage.getItem("documentType") == "1"){
        if(this.sluglinesList.length != 0){
          var slugline_count = this.tempSceneCountData.find( x => x.sceneNo.toString() === this.sluglinesList[this.sluglinesList.length - 1].sceneNo).Sluglines.length;
          constSlugNumber = this.sluglinesList[this.sluglinesList.length - 1].sceneNo + "." + String.fromCharCode(96 + slugline_count);
          constSceneNumber = +this.sluglinesList[this.sluglinesList.length - 1].sceneNo ;
        }else if(this.sluglinesList.length == 0){
          constSlugNumber = 1;
          constSceneNumber = 1;
        }
      }

    }else if(buttonType == "Edit"){
      actionType = "Edit";
      if(editSlugline['slugline_synopsis']){
        decryptSynopsis = this.encrypted.get(environment.wpsEncryptKey,editSlugline['slugline_synopsis'].content.en)
      }else {
        decryptSynopsis = "";
      }
    }else { 
      actionType = "Up";
    }
    // console.log("getting value",decryptSynopsis)
    // return
    console.log("Printing document data in scen links",constSlugNumber)
    const modelreference = this.ngModel.open(AddIndexComponent,{
      ariaLabelledBy: "modal-basic-title",
      size: "lg",
    })
    modelreference.componentInstance.numberOfSlugline = this.sluglinesList.length
    modelreference.componentInstance.numberOfScene = this.documentData.length
    modelreference.componentInstance.sceneList = this.tempSceneCountData
    modelreference.componentInstance.constSceneNumber = constSceneNumber
    modelreference.componentInstance.constSlugNumber = constSlugNumber
    modelreference.componentInstance.actionType = actionType;
    modelreference.componentInstance.editSlugline = editSlugline;
    modelreference.componentInstance.decryptSynopsis = decryptSynopsis;

    modelreference.result.then(async(result) =>{
      if(localStorage.getItem("documentType") == "0" || !localStorage.getItem("documentType")){
        this.deactivate = true;
        if(result != true && !result.sluglineSaveType){ 
          // alert("Enter Data")
            console.log("Printing Popup result",result)
            // IN FEAUTURE ADD A SLUGLINE CONTENT USE THIS FUNCTION 
  
            // tempSceneBody = this.sluglineFormetContent(result);
          // return
            var finalSy = this.sluglineSynopsisContent(result.slugline_Synopsis);
  
            var slugline = {  
            slugline_id : "",
            slugline_locations : [],
            slugline_pages : "",
            slugline_shotdivisions_htmlcontent : "",
            breakdown_reset : "N",
            shotdivisions_reset : "N",
            sl_offset_height : 64,
            slugline_body : [],
            sceneNo : result.sceneCardNumber,
            slugline_breakdown_htmlcontent : "",
            slugline_characters : [],
            slugline_count : [],
            slugline_elements : [],
            slugline_elements_data : [],
            slugline_elements_disp : [],
            slugline_heading : { 
              class_name : "divblottype_0",
              content : {en: ''},
              context : {en: ''},
              div_id : "",
              numbering : result.sluglineCardNumber,
              offset_height : 64,
              sequence : {en : ''},
              setting : {en: ''}
            },
            slugline_htmlcontent : ""
          
          }
  
          var chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
          var idArray = [8,4,4,4,12]
          var randomResult = ''
          idArray.forEach(element => {
            
            for (var i = 0; i < element; i++){
              randomResult += chars.charAt(Math.floor(Math.random() * chars.length));
            }
            
            if(element != 12){
              randomResult += '-'
            }
            
          });
          slugline.slugline_id = randomResult;
          slugline.slugline_heading.div_id = randomResult;
          var sluglineEncryptedTemp = '<div class="divblottype_0" id="'+randomResult+'" data-block="slugline" data-sceneslugnumber="'+result.sceneCardNumber+'.'+result.sluglineCardNumber+'">'+result.sluglineType+" "+result.sluglineHeading+" - "+result.sluglineLocations+'</div>';
          var decrypt = await this.encrypted.set(environment.wpsEncryptKey,sluglineEncryptedTemp + finalSy)
          slugline.slugline_body.push(this.synopsisContent);
          slugline.slugline_heading.content.en = result.sluglineType+" "+result.sluglineHeading+" - "+result.sluglineLocations;
          slugline.slugline_heading.context.en = result.sluglineType;
          slugline.slugline_heading.numbering = result.sluglineCardNumber;
          slugline.slugline_heading.sequence.en = result.sluglineLocations;
          slugline.slugline_heading.setting.en = result.sluglineHeading;
          slugline.slugline_htmlcontent = decrypt;
          slugline.slugline_breakdown_htmlcontent = decrypt;
          slugline.slugline_shotdivisions_htmlcontent = decrypt;
          if(this.synopsisContent != ''){
            slugline['slugline_synopsis'] = this.synopsisContent; 
          }
          this.sluglinesList.splice(result.sluglineCardNumber-1, 0, slugline )
          for(var i=0; i<this.sluglinesList.length; i++){
            this.sluglinesList[i].slugline_heading.numbering = i + 1;
          }
          console.log("Priinting scene number",result.sceneCardNumber)
          console.log("Priinting scene number",this.documentData.length)
  
          // return
          if(this.documentData.length != 0){
            if(this.documentData.length >= result.sceneCardNumber){
              await this.save();
            }else if(this.documentData.length < result.sceneCardNumber){
              var scene1 = {
                scene_id : "",
                locations : [],
                characters : [],
                elements : [],
                scene_heading : {
                  div_id : "",
                  class_name : "divblottype_6",
                  offset_height : 48,
                  type : "scenetitle",
                  numbering : result.sceneCardNumber,
                  content : {
                    en: 'SCENE HEADING '
                  }
                },
                scene_body : [],
                htmlcontent : "",
                scene_synopsis : {},
                encrypted : "Y"
                
              }
              var chars ='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
              var idArray = [8,4,4,4,12]
              var randomResult = ''
              idArray.forEach(element => {
                for (var i = 0; i < element; i++){
                  randomResult += chars.charAt(Math.floor(Math.random() * chars.length));
                }
                if(element != 12){
                  randomResult += '-'
                }
              });
            scene1.scene_id = randomResult;
            scene1.scene_heading.div_id = randomResult;
            this.documentData.push(scene1);
            await this.save()
            }
          }else if(this.documentData.length == 0){
  
            var scene2 = {
              scene_id : "",
              locations : [],
              characters : [],
              elements : [],
              scene_heading : {
                div_id : "",
                class_name : "divblottype_6",
                offset_height : 48,
                type : "scenetitle",
                numbering : result.sceneCardNumber,
                content : {
                  en: 'SCENE HEADING 1'
                }
              },
              scene_body : [],
              htmlcontent : "",
              scene_synopsis : {},
              encrypted : "Y"
              
            }
            var chars ='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
            var idArray = [8,4,4,4,12]
            var randomResult = ''
            idArray.forEach(element => {
              for (var i = 0; i < element; i++){
                randomResult += chars.charAt(Math.floor(Math.random() * chars.length));
              }
              if(element != 12){
                randomResult += '-'
              }
            });
          scene2.scene_id = randomResult;
          scene2.scene_heading.div_id = randomResult;
          this.documentData.push(scene2)
          await this.save()
          }
        }else if(result.sluglineSaveType){
          // alert("get Data")
          var updateSluglineData = this.sluglinesList[index];
          this.sluglinesList[index].slugline_heading.context.en = result.sluglineType;
          this.sluglinesList[index].slugline_heading.sequence.en = result.sluglineLocations;
          this.sluglinesList[index].slugline_heading.setting.en = result.sluglineHeading;
          this.sluglinesList[index].slugline_heading.content.en = result.sluglineType+" "+result.sluglineHeading+" - "+result.sluglineLocations;
  
          var synopsisContentUpdate = this.sluglineSynopsisContent(result.slugline_Synopsis);
          var tempArray = ['slugline_htmlcontent','slugline_breakdown_htmlcontent','slugline_shotdivisions_htmlcontent'];
          var overAllSynopsisAdd = false
          tempArray.map(  gettSynopsisValueMap => {
  
            var sluglineSynopsisUpdate = ''
            var tempDiv = document.createElement('div');
            var divIdSynopsis = this.sluglinesList[index].slugline_heading.div_id;
            tempDiv.innerHTML = this.encrypted.get(environment.wpsEncryptKey,this.sluglinesList[index][gettSynopsisValueMap])
            var checkSynopsis = false;
            console.log("Prinitng value of synx",tempDiv.innerHTML)
            console.log("'getting output",tempDiv.querySelectorAll('div').length)
            tempDiv.querySelectorAll('div').forEach(async function(item, indexLocal) {
              if(item.className == "divblottype_8"){
                console.log("getting index synopsis",item.innerHTML)
                item.innerHTML = result.slugline_Synopsis;
                checkSynopsis = true;
              }
  
              if(item.className == "divblottype_0" ){
                
                console.log("Alert()",item.id ,divIdSynopsis)
                if(item.id == divIdSynopsis){
  
                  item.innerHTML = result.sluglineType+" "+result.sluglineHeading+" - "+result.sluglineLocations;
  
                }
              }
  
              if(!checkSynopsis && tempDiv.querySelectorAll('div').length - 1 == indexLocal){
                sluglineSynopsisUpdate +=  synopsisContentUpdate;
  
              }else{
  
                sluglineSynopsisUpdate += item.outerHTML
              }
            })
            console.log("gettinig a update synopsis",sluglineSynopsisUpdate)
             this.sluglinesList[index][gettSynopsisValueMap] =  this.encrypted.set(environment.wpsEncryptKey,sluglineSynopsisUpdate)
          })
          if(!this.sluglinesList[index].slugline_synopsis){
  
            this.sluglinesList[index]['slugline_synopsis'] = this.synopsisContent; 
  
          }else if(this.sluglinesList[index].slugline_synopsis){
  
            this.sluglinesList[index].slugline_synopsis.content.en = this.encrypted.set(environment.wpsEncryptKey, result.slugline_Synopsis)
  
          }
        
          await this.save();
  
        }
      }
      // this block working on assci numbering
      else if(localStorage.getItem("documentType") == "1"){
        if(result != true && !result.sluglineSaveType){ 
          this.deactivate = true;
            console.log("Printing Popup result",result)
            // IN FEAUTURE ADD A SLUGLINE CONTENT USE THIS FUNCTION 
  
          // Getting a slugline synopsis content
            var finalSy = this.sluglineSynopsisContent(result.slugline_Synopsis);
  
            var slugline = {  
            slugline_id : "",
            slugline_locations : [],
            slugline_pages : "",
            slugline_shotdivisions_htmlcontent : "",
            breakdown_reset : "N",
            shotdivisions_reset : "N",
            sl_offset_height : 64,
            slugline_body : [],
            sceneNo : result.sceneCardNumber,
            slugline_breakdown_htmlcontent : "",
            slugline_characters : [],
            slugline_count : [],
            slugline_elements : [],
            slugline_elements_data : [],
            slugline_elements_disp : [],
            slugline_heading : { 
              class_name : "divblottype_0",
              content : {en: ''},
              context : {en: ''},
              div_id : "",
              numbering : result.sluglineCardNumber,
              offset_height : 64,
              sequence : {en : ''},
              setting : {en: ''}
            },
            slugline_htmlcontent : ""
          
          }
  
          var chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
          var idArray = [8,4,4,4,12]
          var randomResult = '';

          idArray.forEach(element => {
            for (var i = 0; i < element; i++){
              randomResult += chars.charAt(Math.floor(Math.random() * chars.length));
            }
            if(element != 12){
              randomResult += '-'
            }
          });
          
          slugline.slugline_id = randomResult;
          slugline.slugline_heading.div_id = randomResult;
          var sluglineEncryptedTemp = '<div class="divblottype_0" id="'+randomResult+'" data-block="slugline" data-sceneslugnumber="'+result.sceneCardNumber+'.'+result.sluglineCardNumber+'">'+result.sluglineType+" "+result.sluglineHeading+" - "+result.sluglineLocations+'</div>';
          var decrypt = await this.encrypted.set(environment.wpsEncryptKey,sluglineEncryptedTemp + finalSy)
          slugline.slugline_body.push(this.synopsisContent);
          slugline.slugline_heading.content.en = result.sluglineType+" "+result.sluglineHeading+" - "+result.sluglineLocations;
          slugline.slugline_heading.context.en = result.sluglineType;
          slugline.slugline_heading.numbering = result.sluglineCardNumber;
          slugline.slugline_heading.sequence.en = result.sluglineLocations;
          slugline.slugline_heading.setting.en = result.sluglineHeading;
          slugline.slugline_htmlcontent = decrypt;
          slugline.slugline_breakdown_htmlcontent = decrypt;
          slugline.slugline_shotdivisions_htmlcontent = decrypt;
          if(this.synopsisContent != ''){
            slugline['slugline_synopsis'] = this.synopsisContent; 
          }
          var getIndexPosition =  this.tempSceneCountData.find( x => x.sceneNo.toString() === result.sceneCardNumber.toString())
          .Sluglines
  
          var indexData = getIndexPosition.find(z => z.slugline_heading.numbering === result.sluglineCardNumber)
          var final_index_data = undefined;
          if(indexData){
            final_index_data = indexData.slugline_heading.slugline_numbering;
          }
  
          if(final_index_data){
  
            this.sluglinesList.splice(final_index_data - 1, 0, slugline )
          }else{
  
            var new_Position = +getIndexPosition[getIndexPosition.length - 1].slugline_heading.slugline_numbering;
            this.sluglinesList.splice(new_Position, 0, slugline );
          }
          // This block working on numbering the asci value
          this.tempSceneCountData.map( v =>{
            var asci_numbering = true;
            var asci_numbering_count = 1;
            for(var i=0; i<this.sluglinesList.length; i++){
                if(v.sceneNo == this.sluglinesList[i].sceneNo){
                  if(asci_numbering){
                    this.sluglinesList[i].slugline_heading.numbering = v.sceneNo;
                    asci_numbering = false; 
                  }else{
                    this.sluglinesList[i].slugline_heading.numbering =  v.sceneNo + '.' + String.fromCharCode(96 + asci_numbering_count)
                    asci_numbering_count ++;
                  } 
                }
              }
          });

          // Existing scene add slugline
          if(this.documentData.length != 0){
            if(this.documentData.length >= result.sceneCardNumber){

              await this.save();
            }else if(this.documentData.length < result.sceneCardNumber){

              var scene1 = {
                scene_id : "",
                locations : [],
                characters : [],
                elements : [],
                scene_heading : {
                  div_id : "",
                  class_name : "divblottype_6",
                  offset_height : 48,
                  type : "scenetitle",
                  numbering : result.sceneCardNumber,
                  content : {
                    en: 'SCENE HEADING '
                  }
                },
                scene_body : [],
                htmlcontent : "",
                scene_synopsis : {},
                encrypted : "Y"
                
              }
              var chars ='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
              var idArray = [8,4,4,4,12]
              var randomResult = ''
              idArray.forEach(element => {
                for (var i = 0; i < element; i++){
                  randomResult += chars.charAt(Math.floor(Math.random() * chars.length));
                }
                if(element != 12){
                  randomResult += '-'
                }
              });
            scene1.scene_id = randomResult;
            scene1.scene_heading.div_id = randomResult;
            this.documentData.push(scene1);
            await this.save()
            }
          }
          // New Scene add and add slugline
          else if(this.documentData.length == 0){
  
            var scene2 = {
              scene_id : "",
              locations : [],
              characters : [],
              elements : [],
              scene_heading : {
                div_id : "",
                class_name : "divblottype_6",
                offset_height : 48,
                type : "scenetitle",
                numbering : result.sceneCardNumber,
                content : {
                  en: 'SCENE HEADING 1'
                }
              },
              scene_body : [],
              htmlcontent : "",
              scene_synopsis : {},
              encrypted : "Y"
              
            }
            var chars ='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
            var idArray = [8,4,4,4,12]
            var randomResult = ''
            idArray.forEach(element => {
              for (var i = 0; i < element; i++){
                randomResult += chars.charAt(Math.floor(Math.random() * chars.length));
              }
              if(element != 12){
                randomResult += '-'
              }
            });
          scene2.scene_id = randomResult;
          scene2.scene_heading.div_id = randomResult;
          this.documentData.push(scene2)
          await this.save()
          }
        }else if(result.sluglineSaveType){
          // alert("get Data")
          var updateSluglineData = this.sluglinesList[index];
          this.sluglinesList[index].slugline_heading.context.en = result.sluglineType;
          this.sluglinesList[index].slugline_heading.sequence.en = result.sluglineLocations;
          this.sluglinesList[index].slugline_heading.setting.en = result.sluglineHeading;
          this.sluglinesList[index].slugline_heading.content.en = result.sluglineType+" "+result.sluglineHeading+" - "+result.sluglineLocations;
  
          var synopsisContentUpdate = this.sluglineSynopsisContent(result.slugline_Synopsis);
          var tempArray = ['slugline_htmlcontent','slugline_breakdown_htmlcontent','slugline_shotdivisions_htmlcontent'];
          var overAllSynopsisAdd = false
          tempArray.map(  gettSynopsisValueMap => {
  
            var sluglineSynopsisUpdate = ''
            var tempDiv = document.createElement('div');
            var divIdSynopsis = this.sluglinesList[index].slugline_heading.div_id;
            tempDiv.innerHTML = this.encrypted.get(environment.wpsEncryptKey,this.sluglinesList[index][gettSynopsisValueMap])
            var checkSynopsis = false;
            console.log("Prinitng value of synx",tempDiv.innerHTML)
            console.log("'getting output",tempDiv.querySelectorAll('div').length)
            tempDiv.querySelectorAll('div').forEach(async function(item, indexLocal) {
              if(item.className == "divblottype_8"){
                console.log("getting index synopsis",item.innerHTML)
                item.innerHTML = result.slugline_Synopsis;
                checkSynopsis = true;
              }
  
              if(item.className == "divblottype_0" ){
                
                console.log("Alert()",item.id ,divIdSynopsis)
                if(item.id == divIdSynopsis){
  
                  item.innerHTML = result.sluglineType+" "+result.sluglineHeading+" - "+result.sluglineLocations;
  
                }
              }
  
              if(!checkSynopsis && tempDiv.querySelectorAll('div').length - 1 == indexLocal){
                sluglineSynopsisUpdate +=  synopsisContentUpdate;
  
              }else{
  
                sluglineSynopsisUpdate += item.outerHTML
              }
            })
            console.log("gettinig a update synopsis",sluglineSynopsisUpdate)
             this.sluglinesList[index][gettSynopsisValueMap] =  this.encrypted.set(environment.wpsEncryptKey,sluglineSynopsisUpdate)
          })
          if(!this.sluglinesList[index].slugline_synopsis){
  
            this.sluglinesList[index]['slugline_synopsis'] = this.synopsisContent; 
  
          }else if(this.sluglinesList[index].slugline_synopsis){
  
            this.sluglinesList[index].slugline_synopsis.content.en = this.encrypted.set(environment.wpsEncryptKey, result.slugline_Synopsis)
  
          }
        
          await this.save();
  
        }
      }
    })

  }
  synopsisContent : any;
  // sluglineEncryptedContent = ''
  sluglineSynopsisContent(synopsis){
    // cls_name = 'divblottype_8';
    
    var chars ='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    var idArray = [8,4,4,4,12]
    var randomResult3 = ''
    idArray.forEach(element => {
      for (var i = 0; i < element; i++){
        randomResult3 += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      if(element != 12){
        randomResult3 += '-'
      }
    });

    var sluglineEncryptedTemp = '<div class="divblottype_8" id="'+randomResult3+'" data-block="sl-synopsis">'+synopsis+'</div>';
    var encryptContent = this.encrypted.set(environment.wpsEncryptKey, synopsis)
    this.synopsisContent = {
      charset : "utf8",
      class_name : "divblottype_8",
      content : {
        en: encryptContent
      },
      dir : "ltr",
      div_id : randomResult3,
      lang : "en",
      locked : false,
      offset_height : 48,
      omitted : false,
      revision : "",
      type : "synopsis"
    }

    return sluglineEncryptedTemp
  }








  divsEncryptedConted = "";
 
  sluglineFormetContent(slugContent){
    this.synopsisContent = '';
    var finalSceneBody = [];
    this.divsEncryptedConted = ""
    console.log("Prining content",slugContent)
    slugContent.category.map(divs =>{
      console.log("Printing technology",divs)
      var type_name  = divs.categoryName.toLowerCase(),cls_name
      var chars ='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
      var idArray = [8,4,4,4,12]
      var randomResult3 = ''
      idArray.forEach(element => {
        for (var i = 0; i < element; i++){
          randomResult3 += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        if(element != 12){
          randomResult3 += '-'
        }
      });
      var encryptContent = this.encrypted.set(environment.wpsEncryptKey,divs.content) 
      var sluglineEncryptedTemp = '';
      if(type_name == "action"){
         cls_name = 'divblottype_1';
         sluglineEncryptedTemp = '<div class="divblottype_1" id="'+randomResult3+'" data-block="action">'+divs.content+'</div>';
      }else if(type_name == "character"){
        cls_name = 'divblottype_2';
        sluglineEncryptedTemp = '<div class="divblottype_2" id="'+randomResult3+'" data-block="character">'+divs.content+'</div>';
      }else if(type_name == "dialogue"){
        cls_name = 'divblottype_4';
        sluglineEncryptedTemp = '<div class="divblottype_4" id="'+randomResult3+'" data-block="dialogue">'+divs.content+'</div>';
      }else if(type_name == "notes"){
        cls_name = 'divblottype_7';
        sluglineEncryptedTemp = '<div class="divblottype_7" id="'+randomResult3+'" data-block="note">'+divs.content+'</div>';
      }else if(type_name == "synopsis"){
        cls_name = 'divblottype_8';
        sluglineEncryptedTemp = '<div class="divblottype_8" id="'+randomResult3+'" data-block="sl-synopsis">'+divs.content+'</div>';

        this.synopsisContent = {
          charset : "utf8",
          class_name : "divblottype_8",
          content : {
            en: encryptContent
          },
          dir : "ltr",
          div_id : randomResult3,
          lang : "en",
          locked : false,
          offset_height : 48,
          omitted : false,
          revision : "",
          type : "sl-synopsis"
        }
      }
     
      
      var slugBodyObj = {
        div_id : randomResult3,
        class_name : cls_name,
        offset_height : 48,
        type : divs.categoryName.toLowerCase(),
        lang : "en",
        charset : "utf8",
        dir : "ltr" ,
        omitted : false,
        locked : false,
        revision : "",
        content : {
          en : encryptContent
        }
      }
      this.divsEncryptedConted += sluglineEncryptedTemp;
      finalSceneBody.push(slugBodyObj);
      
    })
    return finalSceneBody;

  }
  canDeactivate(): Observable<boolean> | Promise<boolean> | boolean{
    if(this.deactivate){
      return false;
    }else {
      return true;
    }
  }
  // updateDetails(sluglineData){
  //   console.log("getting slugline data",sluglineData)
  // }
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
