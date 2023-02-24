import { CdkDrag, CdkDragDrop, CdkDragEnd, CdkDragMove, CdkDropList, CdkDropListGroup, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';
import { ViewportRuler } from '@angular/cdk/overlay';
import { Component, ComponentFactoryResolver, ElementRef, OnInit, ViewChild, ViewEncapsulation } from '@angular/core';
import { ProjectService } from '@app/shared/services/project.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { QuillEditorComponent } from 'ngx-quill';
import { filter, retry } from 'rxjs/operators';
import { EncrDecrService } from '@app/shared/services/encrypt.service';
import { environment } from '@environments/environment';
import { NavigationService } from '@app/shared/services/navigation.service';
import { ToastrService } from 'ngx-toastr';
import { AddIndexingSceneComponent } from './add-indexing-scene/add-indexing-scene.component';
import { async } from 'rxjs/internal/scheduler/async';
import { coerceCssPixelValue } from '@angular/cdk/coercion';
import { isNgContent } from '@angular/compiler';
import { DatePipe } from '@angular/common';
import { BreakdownService } from '../../../shared/services/breakdown.service'
import { create } from 'domain';
import * as $ from 'jquery';
// import { DomSanitizer } from '@angular/platform-browser';
// import { StoryeditorComponent } from '../screenplay/storyeditor.component';




@Component({
  selector: 'app-indexing-scene',
  templateUrl: './indexing-scene.component.html',
  styleUrls: ['./indexing-scene.component.scss'],
  encapsulation: ViewEncapsulation.None
})

export class IndexingSceneComponent implements OnInit {

  // THIS FULL COMPONENT WORKING  BY HARIPRASATH



  @ViewChild('LastIndexChange') LastIndexChange: ElementRef
  @ViewChild('sluglineContentView') sluglineContentView: ElementRef

  // @ViewChild('AddIndexComponent') AddIndexComponent:ElementRef



  document_id: any;
  documentData: any;
  sluglinesList: any = [];
  sluglinesListTemp: any = [];
  project_name: string;
  modalReference1: any;
  modalReference2: any;
  documentId: any;
  sluglineCount: any;
  sceneLength: any = [];


  moduleInnerLoading: boolean = false;
  reArrangeSluglineScenewise: any = [];
  scenesCountIndynamicData: any = [];
  tempSceneCountData: any = [];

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
  sceneContent: any;
  currentSluglineNumber: any;
  sluglineContentEn: string;
  currentsceneNumber: any;
  projectSharedStatus: any
  sceneList: any;
  projectMenuStatus: any
  constructor(
    private viewportRuler: ViewportRuler,
    private projectService: ProjectService,
    private ngModel: NgbModal,
    private encrypted: EncrDecrService,
    private navigationService: NavigationService,
    private toastr: ToastrService,
    private datePipe: DatePipe,
    private BreakdownService: BreakdownService,

  ) {
    this.target = null;
    this.source = null;
  }

  ngOnInit(): void {


    this.project_id = localStorage.getItem('projectId');
    this.document_id = localStorage.getItem('documentId');
    this.project_name = localStorage.getItem('projectName');
    // this.projectSharedStatus = localStorage.getItem('projectType')

    this.projectSharedStatus = localStorage.getItem('projectType')
    if (this.projectSharedStatus == 'SharedProject') {
      var menuStatus = JSON.parse(localStorage.getItem('projectStatus'))
      this.projectMenuStatus = menuStatus[0].submenuArray[1].subMenuStatus
    }


    setTimeout(() => {
      this.document_name = localStorage.getItem('documentName');
    }, 700);
    this.navigationService.publishNavigationChange(this.project_id, this.document_id);
    this.moduleInnerLoading = true;
    this.fetchDocumentById();
  }

  // Fetchiung scene datas
  fetchDocumentById() {
    console.log('this is document id', this.document_id)
    // return false;
    this.projectService.fetchDocumentsbyid(this.document_id)
      .subscribe(
        data => {
          this.sluglinesList = [];

          this.documentData = data.response.scenesList;
          console.log("this is slugline list", data.response)
          var ArrayLength;
          ArrayLength = this.documentData.length;
          this.sceneList = this.documentData;
          this.moduleInnerLoading = false;
          var plus = "";
          this.sceneList.map(data => {
            plus += this.encrypted.get(environment.wpsEncryptKey, data.htmlcontent)
          })
          console.log("getting value of this scene list", plus)
          // return false;
          this.sceneList.map(data => {
            if (data.scene_synopsis) {
              data.synosisDecryptContent = this.encrypted.get(environment.wpsEncryptKey, data.scene_synopsis.content.en)
            }
          })
          this.singleArrayConvert(this.documentData);
          // console.log("Printng Decrypt",this.encrypted.get(environment.wpsEncryptKey,this.documentData[1].
          //   htmlcontent
          //   ))
          //  this.documentData[1].scene_body[0].slugline_htmlcontent
        },
        error => {
        }
      );
  }


  // Encrypt slugline
  encryptSliglines(sceneList) {

    console.log("Priting encrypted slugs", sceneList)

    // var sceneTemp = ""
    sceneList.forEach(element1 => {
      this.sluglineHtmlContent = "";
      var sluglineEncryptedTemp;





      // return false;
      sluglineEncryptedTemp = '<div class="divblottype_6" id="' + element1.scene_id + '" data-block="scenetitle" data-scenetitle="' + element1.scene_heading.numbering + '">' + element1.scene_heading.content.en + '</div>';

      this.sluglineHtmlContent = this.divdivitions;
      element1.scene_body.forEach(element2 => {
        if (element2 != '') {
          let travel = this.encrypted.get(environment.wpsEncryptKey, element2.slugline_htmlcontent)
          sluglineEncryptedTemp += travel;
          if (element2.decrypt_synopsis) {
            delete element2.decrypt_synopsis;
          }
          delete element2.character_Notarray;
        }

      });
      console.log("Printing before slug numbers", sluglineEncryptedTemp)
      let encrypted = this.encrypted.set(environment.wpsEncryptKey, sluglineEncryptedTemp);
      element1.htmlcontent = encrypted;

    });

    return sceneList;


  }

  openPopupSave = (TemplateName) => {
    this.modalReference1 = this.ngModel.open(TemplateName, {
      ariaLabelledBy: "modal-basic-title",
      // windowClass:'popup',
      // size: "md",
    });
  }

  openPopupReset = (TemplateName) => {
    this.modalReference1 = this.ngModel.open(TemplateName, {
      ariaLabelledBy: "modal-basic-title",
      // windowClass:'popup',
      // size: "md",
    });
  }


  getAllUsersFromAdminLogin() {
    this.projectService.getAllUsersFromAdminLogin()
      // .subscribe(
      //   data =>{
      //     console.log("this is get all users from admin login",data)
      //   },
      //   err =>{
      //     console.log("this is error",err)
      //   }
      // )
      .toPromise().then(res => {
        console.log("this is promise", res.response)
      })
      .catch(err => {
        console.log("this is err", err)
      })
      .finally(() => {
        console.log("finaly key word")
      })


    this.projectService.getAllUsersFromAdminLogin()
      .subscribe(
        data => {
          console.log("this is get all users from admin login", data.response)
        },
        err => {
          console.log("this is error", err)
        }
      )
  }


  singleArrayConvert(documentData) {
    console.log('this is function document data', documentData)
    this.sluglineCount = 0;
    let scenesCount = 1;
    this.sceneLength = [];
    this.tempSceneCountData = [];
    if (documentData.length > 0) {

      documentData.forEach(element1 => {
        var e2 = this.encrypted.get(environment.wpsEncryptKey, element1.htmlcontent)
        this.sceneLength.push(element1.scene_body.length);
        // this.scenSlugline.push(element1);

        this.scenesCountIndynamicData.push(scenesCount);

        element1.scene_body.forEach(element => {
          // console.log("Prining element",element)
          if (element.slugline_id) {
            element.sceneNo = element1.scene_heading.numbering;
            this.sluglinesList.push(element)
            // console.log('this is scene nos',element1.scene_heading.numbering)
            this.sluglineCount++;
          } else {
            // return false;
            // alert("Enter")
            // element = [];
            element1.scene_body = []
          }
        });
        var sceneAndSlugline = {
          sceneNo: scenesCount,
          Sluglines: element1.scene_body
        }
        this.tempSceneCountData.push(sceneAndSlugline);
        console.log("Printing slugline scene body", element1.scene_body)
        this.moduleInnerLoading = false;
        scenesCount++;

      });
      // var addSlug = {
      //   addSlug  : true
      // }
      // this.sluglinesList.push(addSlug)
    } else if (documentData.length == 0) {
      this.moduleInnerLoading = false;
    }

    console.log('this is scene count in array', this.scenesCountIndynamicData)
    console.log('this is scene length arry', this.sceneLength)
    console.log("this is pushed array", this.sluglinesList)
    console.log('this is scene and slugline counts', this.tempSceneCountData);
    this.sluglinesList.forEach(element => {
      if (element.slugline_synopsis) {
        var decrypt = this.encrypted.get(environment.wpsEncryptKey, element.slugline_synopsis.content.en)
        element.decrypt_synopsis = decrypt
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
    this.items.sort(function () {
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
    // return false
    if (this.projectSharedStatus == 'SharedProject' && this.projectMenuStatus == 'Read') {

      return
    };
    if (this.sourceIndex != this.targetIndex) {
      moveItemInArray(this.documentData, this.sourceIndex, this.targetIndex);
    }
    // console.log('this is next index',this.targetIndex+1)
    // console.log('this is slugline list length',this.sluglinesList.length)
    console.log("printing document data", this.documentData)

    return false;
    if (this.targetIndex - 1 == -1) {
      console.log("En1")
      this.sluglinesList[this.targetIndex].sceneNo = this.sluglinesList[this.targetIndex + 1].sceneNo;

    } else if (this.sourceIndex == this.targetIndex) {
      console.log("Single", this.targetIndex)

    }
    else {
      console.log("En2")
      this.Global_previousIndexSceneNumber = this.sluglinesList[this.targetIndex - 1].sceneNo;
      if (this.sluglinesList[this.targetIndex + 1]) {
        this.Global_nextIndexSceneNumber = this.sluglinesList[this.targetIndex + 1].sceneNo;
        var nextIndexSceneNumber = this.sluglinesList[this.targetIndex + 1].sceneNo;
      } else {
        this.Global_nextIndexSceneNumber = this.sluglinesList[this.targetIndex].sceneNo;
        var nextIndexSceneNumber = this.sluglinesList[this.targetIndex].sceneNo;
      }
      this.Global_targetIndexSceneNumber = this.sluglinesList[this.targetIndex].sceneNo;

      var previousIndexSceneNumber = this.sluglinesList[this.targetIndex - 1].sceneNo;
      var targetIndexSceneNumber = this.sluglinesList[this.targetIndex].sceneNo;

      if (this.sourceIndex != this.targetIndex) {
        if ((previousIndexSceneNumber == nextIndexSceneNumber) || (this.sluglinesList.length == this.targetIndex + 1 && previousIndexSceneNumber != nextIndexSceneNumber)) {
          console.log("En3")
          this.sluglinesList[this.targetIndex].sceneNo = this.sluglinesList[this.targetIndex - 1].sceneNo;
        } else {
          if (targetIndexSceneNumber == previousIndexSceneNumber) {
            console.log("En4")
            this.targetSc = '';
            this.previousSc = '';
            this.nextSc = '';
            this.nextSc = nextIndexSceneNumber;
            this.targetSc = targetIndexSceneNumber;
            this.previousSc = previousIndexSceneNumber;
            this.cancelButton = false;
            this.nextButton = true;
          } else {
            console.log("En5")
            this.targetSc = '';
            this.previousSc = '';
            this.nextSc = '';
            this.nextSc = nextIndexSceneNumber;
            this.targetSc = targetIndexSceneNumber;
            this.previousSc = previousIndexSceneNumber;
            this.nextButton = false;
            this.cancelButton = true;
          }
          console.log("DEFENITION OF THE THIS ORIENTED", this.LastIndexChange)
          this.modalReference1 = this.ngModel.open(this.LastIndexChange, {
            ariaLabelledBy: "modal-basic-title",
            windowClass: 'popup',
            // size: "md",
          });
        }
      }
    }

  }
  nextScene = () => {
    this.sluglinesList[this.targetIndex].sceneNo = this.Global_nextIndexSceneNumber;
    this.toastr.success("Success", 'Update Success!', { timeOut: 3000, closeButton: true, progressBar: true })
    console.log("Printing statements1", this.sluglinesList)
    this.modalReference1.close();

  }
  currentScene = () => {
    this.sluglinesList[this.targetIndex].sceneNo = this.Global_targetIndexSceneNumber;
    this.toastr.success("Success", 'Update Success!', { timeOut: 3000, closeButton: true, progressBar: true })
    this.modalReference1.close();

  }
  previousScene = () => {
    this.sluglinesList[this.targetIndex].sceneNo = this.Global_previousIndexSceneNumber;
    this.toastr.success("Success", 'Update Success!', { timeOut: 3000, closeButton: true, progressBar: true })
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




  save = async () => {
    // this.moduleInnerLoading = true;
    // console.log("printing document data",this.documentData)
    // return false
    console.log("printing save document data", this.documentData);
    // return
    this.sluglinesListTemp = [];
    var SCNumber = 1;
    var SLNumber = 1;
    var firstslugeNumber = 1;
    var slNumberSecond = 1
    this.documentData.map(data => {

      data.scene_heading.numbering = SCNumber.toString();
      var ScElement = document.createElement('div');
      ScElement.innerHTML = this.encrypted.get(environment.wpsEncryptKey, data.htmlcontent)
      var scene_SluglineContent = ""
      ScElement.querySelectorAll('div').forEach(function (item, index) {
        if (item.className == "divblottype_6") {
          item.setAttribute("data-scenetitle", SCNumber.toString())
        }
        if (item.className == "divblottype_0") {
          item.setAttribute("data-sceneslugnumber", SCNumber + '.' + firstslugeNumber);
          item.setAttribute("data-block", "slugline");
          item.setAttribute("data-slugline", firstslugeNumber.toString());
          firstslugeNumber++;
        }
        scene_SluglineContent += item.outerHTML;
      })
      data.htmlcontent = this.encrypted.set(environment.wpsEncryptKey, scene_SluglineContent);


      data.scene_body.forEach(element => {

        var el = document.createElement('div');

        // slugline_htmlcontent Change html content
        element.sceneNo = SCNumber;

        el.innerHTML = this.encrypted.get(environment.wpsEncryptKey, element.slugline_htmlcontent);
        var slugline_htmlcontentContent = '';
        el.querySelectorAll('div').forEach(function (item, index) {
          if (item.className == "divblottype_0") {
            item.setAttribute("data-sceneslugnumber", SCNumber + '.' + slNumberSecond)
          }
          slugline_htmlcontentContent += item.outerHTML;
        });
        element.slugline_htmlcontent = this.encrypted.set(environment.wpsEncryptKey, slugline_htmlcontentContent);



        // slugline_breakdown_htmlcontent and slugline_shotdivisions_htmlcontent Change Html Content

        var el1 = document.createElement('div');
        el1.innerHTML = this.encrypted.get(environment.wpsEncryptKey, element.slugline_breakdown_htmlcontent);
        var slugline_breakdown_htmlcontenttContent = '';

        el1.querySelectorAll('div').forEach(function (item, index) {
          if (item.className == "divblottype_0") {
            item.setAttribute("data-sceneslugnumber", SCNumber + '.' + slNumberSecond)
          }
          slugline_breakdown_htmlcontenttContent += item.outerHTML;
        });

        element.slugline_breakdown_htmlcontent = this.encrypted.set(environment.wpsEncryptKey, slugline_breakdown_htmlcontenttContent);
        element.slugline_shotdivisions_htmlcontent = this.encrypted.set(environment.wpsEncryptKey, slugline_breakdown_htmlcontenttContent);
        element.slugline_heading.numbering = slNumberSecond.toString();
        slNumberSecond++;
      });

      SCNumber++;
    })




    var minus = ""
    this.documentData.map(data => {
      minus += this.encrypted.get(environment.wpsEncryptKey, data.htmlcontent)
    })
    console.log("this is loaded document data", minus)
    // console.log("this is loaded document data",this.sluglinesList)
    var el = document.createElement('div');
    // console.log("pritnnig out the document data",this.documentData)
    // return
    //  CHECK UPDATE SCENE IDS BECAUSE BREAKDOWN CONTENT SCENE
    this.BreakdownService.FetchSceneNameList(this.project_id, this.document_id)
      .subscribe(datafirst => {
        console.log("getting a details",)
        if (datafirst.scenesList.length == 0) {

          var date = new Date();
          let createdDate = this.datePipe.transform(date, "yyyy-MM-dd");
          this.projectService.insertScripts(this.project_id, this.document_id, createdDate, this.documentData)
            .subscribe(
              async (data) => {
                console.log("Printing insert data", data)
              })

        } else {
          this.projectService.updateScripts(this.project_id, this.document_id, this.documentData)
            .subscribe(
              data => {
                console.log("printing update data", data)
              }
            );
        }
      })

    await this.projectService.updateSluglineNumbersIndexing(this.document_id, this.documentData)
      .subscribe(data => {
        console.log(data);
        this.toastr.success('Success', 'Saved Successfully', { timeOut: 3000, closeButton: true, progressBar: true })
        this.moduleInnerLoading = false;
        this.fetchDocumentById();
      })
    console.log("this is loaded document data", this.documentData)
    if (this.modalReference1) {

      this.modalReference1.close();
    }

  }



  reset() {
    this.fetchDocumentById();
    this.toastr.success('Success', 'Reset Slugline Numbers', { timeOut: 3000, closeButton: true, progressBar: true })
    this.modalReference1.close();
  }


  Cancel = () => {
    this.modalReference1.close();
  }

  getSluglineContent = (sceneId) => {
    console.log("click ebvent", this.documentData);
    console.log("click ebvent23", this.sluglinesList);
    this.sceneContent = ""
    this.documentData.forEach(element1 => {
      if (element1.scene_id == sceneId) {
        // this.sluglineContent = element1.htmlcontent;
        // this.sceneContent = '<div class="divblottype_6" id="36e93244-8b3b-4d60-8dfb-aca444b47728" data-block="scenetitle" data-scenetitle="1"></div>'
        // console.log("Printing numbering comntent",this.sceneContent)
        // return
        // $("#sceneContent").appendChild(this.sceneContent)
        this.sceneContent = this.encrypted.get(environment.wpsEncryptKey, element1.htmlcontent)
        console.log("getting html content", this.sceneContent)
        this.currentsceneNumber = element1.scene_heading.numbering;

      }
      // element1.scene_body.forEach(element2 => {

      //     if(element2.slugline_heading.numbering==sluglineNumber){

      //       this.currentSluglineNumber=sluglineNumber;
      //       this.currentsceneNumber=sceneNo;
      //     }


      // });
    });
    // $("#sceneContent").append(this.sceneContent);
    // console.log("Pritning content",document.getElementById("sceneContent"))
    // document.getElementById("sceneContent").appendChild(this.sceneContent)
    // document.getElementById("sceneContent").innerHTML = this.sceneContent;
    this.modalReference1 = this.ngModel.open(this.sluglineContentView, {
      ariaLabelledBy: "modal-basic-title",
      size: "lg",
    });
  }

  popupAll() {
    this.modalReference1.close();
    // this.modalReference2.close();

  }
  // AddIndexComponent : any
  addSlugline(buttonType, editContentScene = {}, indexValue = 0) {
    var constSlugNumber: Number;
    var constSceneNumber: Number;
    var popupType = '';
    console.log("gettinig value of the index", indexValue)
    if (buttonType == 'top' || buttonType == 'down') {
      popupType = 'create';
    } else {
      popupType = 'edit';
    }
    console.log("Printing document data in scen links", this.documentData)
    const modelreference = this.ngModel.open(AddIndexingSceneComponent, {
      ariaLabelledBy: "modal-basic-title",
      size: "lg",
    })
    modelreference.componentInstance.numberOfScene = this.documentData.length;
    modelreference.componentInstance.sceneType = buttonType;
    modelreference.componentInstance.popupType = popupType;
    modelreference.componentInstance.sceneNumberDown = this.documentData.length + 1;
    modelreference.componentInstance.editContentScene = editContentScene;
    modelreference.result.then(async (result) => {

      console.log("Printing value of this kind working", result)
      // return false;
      if (result != true) {
        // For now did not requiremnet this function return value
        // var gettingValue = this.sluglineSynopsisContent(result.sceneSynopsis);
        if (popupType == 'create') {
          var synopsis_dicContent = this.sluglineSynopsisContent(result.sceneSynopsis);

          var scene1 = {
            scene_id: "",
            locations: [],
            characters: [],
            elements: [],
            scene_heading: {
              div_id: "",
              class_name: "divblottype_6",
              offset_height: 48,
              type: "scenetitle",
              numbering: result.sceneCardNumber,
              content: {
                en: result.sceneHeading
              }
            },
            scene_body: [],
            htmlcontent: "",
            encrypted: "Y",
            scene_synopsis: this.synopsisContent

          }
          var chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
          var idArray = [8, 4, 4, 4, 12]
          var randomResult = ''
          idArray.forEach(element => {
            for (var i = 0; i < element; i++) {
              randomResult += chars.charAt(Math.floor(Math.random() * chars.length));
            }
            if (element != 12) {
              randomResult += '-'
            }
          });
          scene1.scene_id = randomResult;
          scene1.scene_heading.div_id = randomResult;
          var SceneEncryptedTemp = '<div class="divblottype_6" id="' + randomResult + '" data-block="scenetitle" data-scenetitle="' + result.sceneCardNumber + '">' + result.sceneHeading + '</div>' + synopsis_dicContent;
          var encrypted = this.encrypted.set(environment.wpsEncryptKey, SceneEncryptedTemp)
          scene1.htmlcontent = encrypted;
          if (this.documentData.length < result.sceneCardNumber) {

            this.documentData.push(scene1);
          } else if (this.documentData.length >= result.sceneCardNumber) {
            this.documentData.splice(result.sceneCardNumber - 1, 0, scene1)
          }

          console.log("Pirnting result popup cloeing", this.documentData)
          // return;
          await this.save();
        } else if (popupType == 'edit') {
          //   this.documentData[indexValue].scene_heading.content.en = result.sceneHeading;
          //  var finalHtmlContent =  await this.sceneContentUpdate(this.documentData[indexValue].htmlcontent, result.sceneHeading);
          //  this.documentData[indexValue].htmlcontent = this.encrypted.set(environment.wpsEncryptKey, finalHtmlContent);
          //  console.log("having a final html content",finalHtmlContent)
          // return;
          // return
          if (editContentScene['scene_synopsis']) {
            // Edit already synoosis is their
            this.documentData[indexValue].scene_synopsis.content.en = this.encrypted.set(environment.wpsEncryptKey, result.sceneSynopsis);
            this.documentData[indexValue].scene_heading.content.en = result.sceneHeading;
            // this.sceneContentUpdate(this.documentData[indexValue].htmlcontent)
            this.documentData[indexValue].htmlcontent = await this.encrypted.set(environment.wpsEncryptKey, await this.sceneContentUpdate(this.documentData[indexValue].htmlcontent, result.sceneHeading, result.sceneSynopsis))
            //  console.log("printing edited Data",edited_data)
          }
          else if(!editContentScene['scene_synopsis']){
            // New synopsis old scene 
            var htmlSynopsisContent = this.sluglineSynopsisContent(result.sceneSynopsis);
            var addSynopsisFinalContent = "";
            var decryptElement = this.encrypted.get(environment.wpsEncryptKey,this.documentData[indexValue].htmlcontent)
            var e4 = document.createElement('div');
            e4.innerHTML = decryptElement;
            e4.querySelectorAll('div').forEach(function (item, index) {
              if(item.className == "divblottype_6"){
                addSynopsisFinalContent += item.outerHTML;
                addSynopsisFinalContent += htmlSynopsisContent;

              }else{
                addSynopsisFinalContent += item.outerHTML;
              }
            });
            this.documentData[indexValue].scene_synopsis = await this.synopsisContent;
            this.documentData[indexValue].htmlcontent = this.encrypted.set(environment.wpsEncryptKey, addSynopsisFinalContent);
          }
          await this.save();
        }
      }
    })


  }

  // Scene Content edit function

  sceneContentUpdate(sceneHtmlContent, sceneHeading, sceneSynopsis) {

    var tempHtml = document.createElement('div');
    tempHtml.innerHTML = this.encrypted.get(environment.wpsEncryptKey, sceneHtmlContent);
    var editHtmlScene = '';
    tempHtml.querySelectorAll('div').forEach((item, index) => {
      // console.log("getting element query",item.className)
      if (item.className == "divblottype_6") {
        item.innerHTML = sceneHeading
      }
      if (item.className == "divblottype_11") {
        item.innerHTML = sceneSynopsis
      }
      editHtmlScene += item.outerHTML;
    });
    return editHtmlScene;
  }
  synopsisContent: any;

  // New synopsis add function
  sluglineSynopsisContent(synopsis) {
    this.synopsisContent = {};
    var chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    var idArray = [8, 4, 4, 4, 12]
    var randomResult3 = ''
    idArray.forEach(element => {
      for (var i = 0; i < element; i++) {
        randomResult3 += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      if (element != 12) {
        randomResult3 += '-'
      }
    });

    var sluglineEncryptedTemp = '<div class="divblottype_11" id="' + randomResult3 + '" data-block="sc-synopsis">' + synopsis + '</div>';
    var encryptContent = this.encrypted.set(environment.wpsEncryptKey, synopsis)
    this.synopsisContent = {
      charset: "utf8",
      class_name: "divblottype_11",
      content: {
        en: encryptContent
      },
      dir: "ltr",
      div_id: randomResult3,
      lang: "en",
      locked: false,
      offset_height: 48,
      omitted: false,
      revision: "",
      type: "sc-synopsis"
    }

    return sluglineEncryptedTemp;
  }








  divsEncryptedConted = "";

  sluglineFormetContent(slugContent) {
    this.synopsisContent = '';
    var finalSceneBody = [];
    this.divsEncryptedConted = ""
    console.log("Prining content", slugContent)
    slugContent.category.map(divs => {
      console.log("Printing technology", divs)
      var type_name = divs.categoryName.toLowerCase(), cls_name
      var chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
      var idArray = [8, 4, 4, 4, 12]
      var randomResult3 = ''
      idArray.forEach(element => {
        for (var i = 0; i < element; i++) {
          randomResult3 += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        if (element != 12) {
          randomResult3 += '-'
        }
      });
      var encryptContent = this.encrypted.set(environment.wpsEncryptKey, divs.content)
      var sluglineEncryptedTemp = '';
      if (type_name == "action") {
        cls_name = 'divblottype_1';
        sluglineEncryptedTemp = '<div class="divblottype_1" id="' + randomResult3 + '" data-block="action">' + divs.content + '</div>';
      } else if (type_name == "character") {
        cls_name = 'divblottype_2';
        sluglineEncryptedTemp = '<div class="divblottype_2" id="' + randomResult3 + '" data-block="character">' + divs.content + '</div>';
      } else if (type_name == "dialogue") {
        cls_name = 'divblottype_4';
        sluglineEncryptedTemp = '<div class="divblottype_4" id="' + randomResult3 + '" data-block="dialogue">' + divs.content + '</div>';
      } else if (type_name == "notes") {
        cls_name = 'divblottype_7';
        sluglineEncryptedTemp = '<div class="divblottype_7" id="' + randomResult3 + '" data-block="note">' + divs.content + '</div>';
      } else if (type_name == "synopsis") {
        cls_name = 'divblottype_8';
        sluglineEncryptedTemp = '<div class="divblottype_8" id="' + randomResult3 + '" data-block="synopsis">' + divs.content + '</div>';

        this.synopsisContent = {
          charset: "utf8",
          class_name: "divblottype_8",
          content: {
            en: encryptContent
          },
          dir: "ltr",
          div_id: randomResult3,
          lang: "en",
          locked: false,
          offset_height: 48,
          omitted: false,
          revision: "",
          type: "synopsis"
        }
      }


      var slugBodyObj = {
        div_id: randomResult3,
        class_name: cls_name,
        offset_height: 48,
        type: divs.categoryName.toLowerCase(),
        lang: "en",
        charset: "utf8",
        dir: "ltr",
        omitted: false,
        locked: false,
        revision: "",
        content: {
          en: encryptContent
        }
      }
      this.divsEncryptedConted += sluglineEncryptedTemp;
      finalSceneBody.push(slugBodyObj);

    })
    return finalSceneBody;

  }

  openEdit() {
    // alert(1)
  }

  onRightClick(event) {
    // alert(2)
    console.log("getting value", event)
    event.preventDefault()
  }

  // SCENE EDIT SYNOPSIS


  editContentScene(cardData) {
    console.log("Getting a nsming statement", cardData)
  }



  editSceneContent(editcontet) {
    console.log("printing scene editing content", editcontet)
    const modelReferenceEdit = this.ngModel.open(AddIndexingSceneComponent, {
      ariaLabelledBy: "modal-basic-title",
      size: "lg",
    })
    modelReferenceEdit.componentInstance.editContentScene = editcontet;
    modelReferenceEdit.componentInstance.popupType = "edit";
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
