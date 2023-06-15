// import { Component, OnInit } from '@angular/core';

// @Component({
//   selector: 'app-breakdown-history',
//   templateUrl: './breakdown-history.component.html',
//   styleUrls: ['./breakdown-history.component.scss']
// })
// export class BreakdownHistoryComponent implements OnInit {

//   constructor() { }

//   ngOnInit(): void {
//   }

// }


import { OnInit, ChangeDetectionStrategy, TemplateRef, Input } from '@angular/core';
import { Component, ViewEncapsulation, ViewChild, Injectable, NgModule } from '@angular/core';
import { DocumentEditorComponent, PrintService } from '@syncfusion/ej2-angular-documenteditor';
import { NgbModal, NgbModalRef, ModalDismissReasons, NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ShareService } from '@app/shared/services/share.service';
import { AuthService } from '@app/shared/services/auth.service';
import { BreakdownService } from '@app/shared/services/breakdown.service';
import { CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { DomSanitizer } from '@angular/platform-browser';
// import { ElementPopupComponent } from './element-popup/element-popup.component';
import { ToastrService } from 'ngx-toastr';
import { EncrDecrService } from '@app/shared/services/encrypt.service';
import { Router, ActivatedRoute } from '@angular/router';
import { environment } from '../../../../environments/environment';
import { ShootingModalComponent } from '../shootingModal/shooting-modal.component';
import { AssignLocationComponent } from '../assign-location/assign-location.component';
import { ProjectService } from '@app/shared/services/project.service';
// import { BreakdownHistoryComponent } from '../breakdown-history/breakdown-history.component';
// import { AssignlocationService } from '@app/shared/services/assignlocation.service';
// import { ExcelServicesService } from './services/excel-services.service';  
import { HttpClient } from '@angular/common/http';  
import { Observable } from 'rxjs';  


import * as uuid from 'uuid';
declare var angular: any;
declare var $: any;
import {
  NavigationService,
  IMenuItem,
  IChildItem
} from '@app/shared/services/navigation.service';
import { MatLineSetter } from '@angular/material/core';
import { ShootingScheduleService } from '@app/shared/services/shooting-schedule.service';
import { textAlign } from 'html2canvas/dist/types/css/property-descriptors/text-align';
import { connectableObservableDescriptor } from 'rxjs/internal/observable/ConnectableObservable';

// @Component({
//   selector: 'app-breakdown',
//   templateUrl: './breakdown.component.html',
//   styleUrls: ['./breakdown.component.scss'],
//   encapsulation: ViewEncapsulation.None,

// })

@Component({
  selector: 'app-breakdown-history',
  templateUrl: './breakdown-history.component.html',
  styleUrls: ['./breakdown-history.component.scss']
})

//ok

@Injectable({
  providedIn: 'root'
})


export class BreakdownHistoryComponent implements OnInit {
  @Input() sluglineData : any;


  modalRef: NgbModalRef;
  show: boolean = false;
  @ViewChild('document_editor')
  public documentEditor: DocumentEditorComponent;
  masterShootLocations: any;
  constructor(private modalService: NgbModal,
    private share: ShareService,
    private authService: AuthService,
    private BreakdownService: BreakdownService,
    private sanitized: DomSanitizer,
    private toastr: ToastrService,
    private router: Router,
    private navigationService: NavigationService,
    private Activatedroute: ActivatedRoute,
    private modal : NgbActiveModal,
    private EncryptService: EncrDecrService,
    protected shootingScheduleService: ShootingScheduleService,
    private projectService: ProjectService,
  ) {

  }

  location: string = "";
  assignedlocation: string = "";
  content0: string = "";
  selectedText: string = '';
  choosenSlugLine: any;
  project_id: string = "";
  document_id: string = "";
  document_name: string = "";
  project_name: string = "";
  allScenesList: any = [];
  selectedSceneId: any;
  selectedSceneDetails: any;
  selectedSceneList: any;
  sluglinesList: any;
  AllSluglineCharacters: any;
  selectedSlugline: any;
  slugline: any;
  selectedSluglineBody: any = [];
  testindex: 0;
  
  AllSceneCount: any = [];
  selectedSluglineIndex: number;
  selectedSluglineBreakdownReset: any = "N";
  selectedSluglineContent: any = "";
  selectedSluglineSynopsis: any = "";
  selectedSluglineCharacters: any;
  selectedSluglineElementsDisp: any;
  selectedSluglineElements: any;
  selectedSluglineElementsData: any;
  moduleInnerLoading: boolean = true;
  selectedTagCategory: any;
  selectedSceneBody: any = [];
  tagAllCheckbox: boolean = false;
  popupSubmitDisableButton: boolean = true;
  removedHeaderHtml: string = "";
  taggingClass = '.sceneTaggingSelector';
  withTagging = true;
  canEdit = true;
  sceneWrapper: any;
  linelength: number;
  // lines: any =[];
  lineno: any[] = []
  lines: number;
  height: any;
  rounding_value: number;
  roundval: number;
  linescountroundvalue: number;
  linessum: number;
  linedena: number;
  slCurrIndex: number;
  totalSluglines: number;
  _serviceData: any[];
  loading = false;
  scenelistarr: any;
  projectSharedType : any;
  projectMenuType
  popupOpened: boolean = false;

  scenesList: any=[];
  charactersarr: any=[];
  Finalcharacter: any=[];
  characterslist: any=[];
  Finalcharacters: any=[];
  documentType : any;
  isCharacterLoaded: boolean = true;

  excel=[];

  // Scenes: any = [];
  page:any;
  ngOnInit() {
    console.log("priting after content data",this.sluglineData);
    this.documentType = localStorage.getItem("documentType");
    this.projectSharedType = localStorage.getItem('projectType')
    if(this.projectSharedType == 'SharedProject' ){
      
      var submenu = JSON.parse(localStorage.getItem('projectStatus'))
      this.projectMenuType = submenu[1].submenuArray[0].subMenuStatus

    }


    this.project_id = localStorage.getItem('projectId');
    this.document_id = localStorage.getItem('documentId');
    setTimeout(x => { 
      this.document_name = localStorage.getItem('documentName');
      this.project_name = localStorage.getItem('projectName'); 
    },100);
    //   this.Activatedroute.paramMap.subscribe(params => { 
    //     this.project_id = params.get('project_id'); 
    //     this.document_id = params.get('document_id'); 
    // })
    //this.BreakdownService.FetchSceneNameList("5f70c1a22712e3252e8190be", "5f90df22e208ec2826f14df0", '5f65f1dbd07bec2f09f10ac3')
    this.Activatedroute.paramMap.subscribe(subs=>{
      this.page = subs.get('data'); 

    });
    console.log("Printing Schedule data",this.page)
    // this.GetBreakdownData();
    // this.fetchCharacters();
    // this.check();
    // this.fetchscene();
    // this.enableClickForTaggedElements();
    // this.navigationService.publishNavigationChange(this.project_id, this.document_id);
    this.changeContentDiv();


  }

  changeContentDiv(){
    
    this.sluglineData.map( d => {
      var checkingContent;
      checkingContent = this.removeHeaderDiv(d.slugline_breakdown_htmlcontent);
      checkingContent = this.sanitized.bypassSecurityTrustHtml(checkingContent);
      d.decrypted_content = checkingContent;

      console.log("priinting after changed content",checkingContent)
    })
  }




  check() {
    if (this.project_id == null && this.document_id == null) {
      this.router.navigate(['/projects/'])
    } else if (this.document_id == null) {
      this.router.navigate(['/projects/', this.project_id, 'documents']);
      this.toastr.error("Please Select a Document", '', { timeOut: 3000, closeButton: true, progressBar: true });
    }
  }



  calculateNumberOfLines() {
    var count = 0;
    this.linelength = this.lineno.length;
    this.lines = 0;
    console.log("Printing How many lines in this slugline from script name",this.lineno)

    for (var j = 0; j < this.linelength; j++) {
      //  console.log(document.getElementById(this.lineno[j].id).offsetHeight);
      console.log("Printing How many lines in this slugline",this.lines)
      if(document.getElementById(this.lineno[j].id) !== null)
      {
        var c = document.getElementById(this.lineno[j].id).offsetHeight;

        console.log("Printing How many lines in this slugline count of line numbers",document.getElementById(this.lineno[j].id).offsetHeight)
        // console.log("Printing How many lines in this slugline count of line numbers",this.lineno[j])
        this.lineno[j].lengths = c;
        this.lines = this.lines + c;
        // console.log("Printing How many lines in this slugline",this.lines)

        if (document.getElementById(this.lineno[j].id).className === "divblottype_2") {
          this.lines = this.lines + 16;
        }

        if (document.getElementById(this.lineno[j].id).className === "divblottype_7") {
          this.lines = this.lines + 16;
        }

        if (document.getElementById(this.lineno[j].id).className === "divblottype_8") {
          this.lines = this.lines + 16;
        }
      }
    }
    this.lines = this.lines / 16;
    console.log("Printing How many lines in this slugline final lins",this.lines)
    // console.log(this.lines);    
    var value = 0;
    value = this.lines / 7;
    // console.log("rounding"+ Math.ceil(value));
    this.rounding_value = Math.ceil(value);
    this.roundval = 0;

    this.roundval = this.rounding_value / 8;
    // console.log("roundval:- "+ Math.round(this.roundval));
    this.linescountroundvalue = Math.round(this.roundval);
    this.linessum = 0;
    const sum = this.linescountroundvalue * 8;
    this.linessum = this.rounding_value - sum;
    this.linedena = 8;

    // if((this.rounding_value /8) >= 1 ){

    //   this.roundval ++;
    //   this.rounding_value = this.roundval;

    // }

    // console.log(this.roundval);
    // console.log(value);
    // console.log(this.rounding_value);


  }


  onload() {
    
    var h = document.getElementById('div_content').offsetHeight;
  }

  // FETCH ALL CHARACTERS IN THE DOCUMENT
  bd_cato:any;
  fetchCharacters() {
    this.projectService.fetchDocumentsbyid(this.document_id)
      .subscribe(
        data => {
          console.log("Printing fetching charecters",data);
          this.moduleInnerLoading = false;
          this.scenesList = data.response.scenesList;
          this.bd_cato=data.response.breakdown_categories;
          let allCharacters = [];
          let allCharArry = [];

          for(let eachScChar of this.scenesList) {
            allCharacters.push(eachScChar.characters);
          }

          for(let c=0; c<allCharacters.length; c++) {
            for(let d=0; d<allCharacters[c].length; d++) {
              allCharArry.push(allCharacters[c][d]);
            }
          }
          
          this.Finalcharacter = allCharArry;

          const AllSlugChar = [];

          this.scenesList.forEach(SceneData => {
            var SceneBody = SceneData.scene_body;
            SceneBody.forEach(SluglineData => {
              SluglineData.slugline_characters.forEach(SlugChars => {
                var CharacterFound = AllSlugChar.find((x) => x === SlugChars);
                if(!CharacterFound)
                  AllSlugChar.push(SlugChars);
              });
            });
          });
          // console.log("Printing AllSlugChar: ", AllSlugChar);
          this.AllSluglineCharacters = AllSlugChar;
          // console.log("Printing All Breakdown ScenesLIst: ", this.scenesList);

        })

  }


  GetBreakdownData() {
    const user = this.authService.userValue;
    let businessId = user.id; 
    console.log(businessId);
    this.BreakdownService.FetchSceneNameList(this.project_id, this.document_id)
      .subscribe(
        data => {
          console.log('GetBreakdownData', data);
          if (data.success == true) {
            let count = data.scenesList.length;
            if (count > 0) {
              let dbScenesObject = data.scenesList[count - 1];
              var allScenesList;
              try {
                allScenesList = JSON.parse(dbScenesObject.scenesNameList);
              } catch (e) {
                allScenesList = dbScenesObject.scenesNameList;
              }

              this.AllSceneCount = allScenesList;

              // console.log('Printing all Scenes: ', allScenesList);

              for (let [key, sceneObject] of Object.entries(allScenesList)) {
                this.allScenesList.push({ value: sceneObject['sceneId'], viewValue: sceneObject['sceneName'] });
                if (!this.selectedSceneId) {
                  this.selectedSceneId = sceneObject['sceneId'];
                  //To-do: call API to get scene details
                  this.GetSceneInfo(0);
                }
              }
            }

          }
        }
      );
  }

  GetSceneInfo(index) {
    const user = this.authService.userValue;
    let scene_id = this.selectedSceneId;
    this.selectedSluglineSynopsis = '';
    let allSlugChars = [];
    // if (index != 0) {
    //   this.testindex = index;
    // }
    this.testindex = index;
    this.BreakdownService.FetchSceneInfobySceneId(this.project_id, this.document_id, scene_id)
      //this.BreakdownService.FetchSceletneInfobySceneId("5f70c1a22712e3252e8190be", "5f90df22e208ec2826f14df0", scene_id)
      .subscribe(
        data => {
          console.log('GetSceneInfo', data);
          if (data.success == true) {
            let count = data.scenesList.length;
            if (count > 0) {
              let dbScenesObject = data.scenesList[count - 1];
              this.selectedSceneDetails = dbScenesObject;
              this.selectedSceneList = dbScenesObject.scenesList;
              console.log('Printing selectedSceneDetails:', this.selectedSceneList);
              this.sluglinesList = dbScenesObject.scenesList.scene_body;
              if(this.sluglinesList.length > 5)
                this.show = true; 

              if (this.testindex) {
                this.selectedSluglineIndex = this.testindex;
              }
              else{
                this.selectedSluglineIndex = 0;
              } 
              console.log("getting a slugline listing dates",this.sluglinesList)
              this.selectedSlugline = this.sluglinesList[this.selectedSluglineIndex];//Assign first slugline
              console.log("this is locations adding",this.selectedSlugline)
              this.slCurrIndex = this.selectedSluglineIndex;
              this.totalSluglines = this.sluglinesList.length;

              console.log("Printing all Sluglines list:", this.sluglinesList);
              console.log("Printing only selectedSlugline :", this.selectedSlugline);

              // console.log('Printing Slugline:', this.selectedSlugline);
              //Removing Header div from html content   
              this.selectedSluglineContent = this.removeHeaderDiv(this.selectedSlugline['slugline_breakdown_htmlcontent']);

              if(this.selectedSlugline['slugline_synopsis']) {
                if(this.selectedSlugline['slugline_synopsis'].content) {
                  if(this.selectedSlugline['slugline_synopsis'].content.en) {
                    this.selectedSluglineSynopsis = this.removeHeaderDiv(this.selectedSlugline['slugline_synopsis'].content.en);
                  }
                }
              } 
      

              let SluglineCount = this.sluglinesList.length;
              let Sluglines = this.sluglinesList;
              
              for(var sc = 1; sc <= this.AllSceneCount.length; sc++) {
                // let SceneNumber = this.AllSceneCount[sc].scene_heading.numbering;
                for(var sy = 0; sy < SluglineCount; sy++) {
                  if(Sluglines[sy]['slugline_synopsis']) {
                    if(Sluglines[sy]['slugline_synopsis'].content) {
                      if(Sluglines[sy]['slugline_synopsis'].content.en) {
                        this.sluglinesList[sy].SluglineSynopsis = this.removeHeaderDiv( Sluglines[sy]['slugline_synopsis'].content.en);
                      }
                    }
                  }
                  this.sluglinesList[sy].SceneNumber = sc;
                }
              }
              console.log("Printing Final List with Synopsis:",this.sluglinesList);


              //Removing Header div from html content
              this.selectedSluglineContent = this.sanitized.bypassSecurityTrustHtml(this.selectedSluglineContent);
              this.selectedSluglineBreakdownReset = this.selectedSlugline['breakdown_reset'];
              let SluglineCharacters = this.selectedSlugline['slugline_characters'];
              this.selectedSluglineCharacters = this.selectedSlugline['slugline_characters'];
              this.selectedSluglineElementsDisp = this.selectedSlugline['slugline_elements_disp'];
              this.selectedSluglineElements = this.selectedSlugline['slugline_elements'];
              this.selectedSluglineElementsData = this.selectedSlugline['slugline_elements_data'];
              // this.selectedSceneBody = this.selectedSceneBody['slugline_body']
              this.selectedSluglineBody = this.selectedSlugline['slugline_body']
              this.lineno = [];  // emptying ines array
              for (var k = 0; k < this.selectedSluglineBody.length; k++) {

                let Divid = this.selectedSluglineBody[k].div_id;
                this.lineno.push({ id: Divid, content: this.selectedSluglineBody[k].content.en });
                // console.log(this.lineno[k])
              }
              // this.getLinesCount();
              
              console.log("Getting Statement",this.selectedSluglineElements )
              setTimeout(() => {
                console.log("Printing scenes list under loop: ",this.selectedSceneList)
                // this.scenesList.forEach(allScnChars => {
                  SluglineCharacters.forEach(SlugChar => {
                    var characterDataFound = this.Finalcharacter.find(e => e.character === SlugChar);
                    // var characterDataFound = this.selectedSceneList.characters.find(e => e.character === SlugChar);
                    if(characterDataFound) {
                      allSlugChars.push({
                        character: SlugChar,
                        isBreakdownCharacter: characterDataFound.isBreakdownCharacter
                      });
                    }
                  });

                  // console.log("Printing Special scenesList: ", allScnChars.characters);
                  // console.log("Printing Special SlugChar: ", SlugChar);                
                // });
                this.isCharacterLoaded = false;
                this.selectedSluglineCharacters = allSlugChars;


                this.calculateNumberOfLines();
              }, 500);
            }

            this.moduleInnerLoading = false;
          }
        }
      );
  }

  prevSlugline() {
    this.slCurrIndex--;
    this.GetSceneInfo(this.slCurrIndex);
  }

  nextSlugline() {
    this.slCurrIndex++;
    this.GetSceneInfo(this.slCurrIndex);
  }

  // CONFIRM DIALOG BOX TO DELETE CHARACTER
  openDeleteDialog(deleteCharacterTemplate: TemplateRef<any>) {
    this.modalRef = this.modalService.open(deleteCharacterTemplate, {size: 'md'});
  }

  // DECLINE DELETE CHARACTER
  declineDelete() {
    this.modal.close();
  }

  // DELETE CHARACTER FROM ELEMENTS
  deleteCharacter(SelectedChar) {
    // CODE TO REMOVE BOTH CHARACTER AND UPDATE CONTENT OF THE CHARACTER
    let SelectedSlugElmnt = this.selectedSluglineElementsData.filter((SlugElmnt)=>(SlugElmnt.elementName.toLowerCase() == SelectedChar));
    this.selectedTagCategory = SelectedSlugElmnt[0].selectedCategory;
    var position = SelectedSlugElmnt[0].position;
    var range = this.getRangeFromPosition(position);

    // UPDATE BREAKDOWN ELEMENT HTML CONTENT  
    this.onReloadTagElement(null, { range: range, item: SelectedSlugElmnt[0], type: 'Remove', cancel: false });

    this.modalRef.close();

    // REMOVES ELEMENT FROM SCENES LIST IN DOCUMENT
    this.updateSceneLevelElementJson({ range: null, item: SelectedSlugElmnt[0], type: 'Remove' });
  }
  
  // DELETE PROP FROM ELEMENTS
  deleteElements(SelectedElement, SelectedProp, indxKey) {
    console.log("tag List",SelectedElement)
    console.log("TAged text",SelectedProp)
    console.log("index key",indxKey)
    // console.log("printing Elements 123",this.selectedSluglineElementsData)
    // CODE TO REMOVE BOTH ELEMENT AND UPDATE CONTENT OF THE ELEMENT
    let SelectedSlugElmnt = this.selectedSluglineElementsData.filter((SlugElmnt)=>(SlugElmnt.elementName.toLowerCase() == SelectedProp.toLowerCase()));
    // console.log("printing Elements",SelectedSlugElmnt)

    // var  SelectedSlugElmnt1;
    // var deleted_Ar = [];
    // console.log("Printing values ==>",this.selectedSluglineElements)
    // // return false;
    // this.selectedSluglineElements.forEach(element => {
    //   for (let [key, sceneObject] of Object.entries(element)) {

    //     if(key == SelectedElement.key){

    //         for(var i=0;i<Object.keys(sceneObject).length;i++){
              
    //           if(sceneObject[i] != SelectedProp ){
    //             deleted_Ar.push(sceneObject[i]);
    //           }
    //         }
    //         console.log('Evenet1',deleted_Ar)
    //         sceneObject = deleted_Ar;
    //         console.log('Evenet2',sceneObject)
    //     }
    //   }
      
    // });
    
    //       // if(Object.keys(sceneObject).length > 0){

    //       //   console.log("Printig objects",sceneObject)
    //       //   console.log("Printig objects 123",SelectedProp)
    //       //   SelectedSlugElmnt1 = Object.keys(sceneObject).filter((SlugElmnt)=>(
    //       //     SlugElmnt.toLowerCase() == SelectedProp.toLowerCase()
    //       //     ));
    //       //     console.log("Printing Values",SelectedSlugElmnt1)
    //       // }
    // console.log("Printing With lowercase",this.selectedSluglineElements)
    // // return false;
    // this.selectedSluglineElements
    // // this.CategoryList = this.DocCrewList.filter((Crew)=>(Crew.Department == Dept));
    // console.log("Printing statement",SelectedSlugElmnt)
    // console.log("Printing statement",SelectedSlugElmnt1)
    // // return false;
    if(SelectedSlugElmnt.length > 0){
      this.selectedTagCategory = SelectedSlugElmnt[0].selectedCategory;
      var position = SelectedSlugElmnt[0].position;
      var range = this.getRangeFromPosition(position);
      // UPDATE BREAKDOWN ELEMENT HTML CONTENT  
      this.onReloadTagElement(null, { range: range, item: SelectedSlugElmnt[0], type: 'Remove', cancel: false });
  
      // REMOVES ELEMENT FROM SCENES LIST IN DOCUMENT
      this.updateSceneLevelElementJson({ range: null, item: SelectedSlugElmnt[0], type: 'Remove' });
    }else if(SelectedSlugElmnt.length == 0){
      var slugelement;
      console.log("Printing MEsages",SelectedProp)
      var elemet_length=this.selectedSluglineElements.length

      for(var i=0;i<elemet_length;i++){
        var obj_length = this.selectedSluglineElements[i][SelectedElement.key];
        if(this.selectedSluglineElements[i][SelectedElement.key]){
            if(Object.keys(obj_length).length > 0){
              var checkElementTextExist =  this.selectedSluglineElements[i][SelectedElement.key].includes(SelectedProp);
                if (checkElementTextExist) {
                  const index = this.selectedSluglineElements[i][SelectedElement.key].indexOf(SelectedProp);
                  if (index > -1) {
                    this.selectedSluglineElements[i][SelectedElement.key].splice(index, 1);
                  }
                }
            }
          }
        }
        console.log("Printing MEsages",this.selectedSluglineElements)
        var sluglineLevelElements=this.selectedSlugline['slugline_elements'];
        console.log("This is final outpu of the dicition",sluglineLevelElements)

        var SluglineId =this.selectedSlugline['slugline_id'];

        var sceneElements = this.selectedSceneList['elements']

        var SceneId =this.selectedSceneList['scene_id'];

        console.log("Printing Scene Level elements",sceneElements)
        var sceneElementLen  = sceneElements.length;
        // return false;
        for(var j=0;j<sceneElementLen;j++){
          var sceneObj=sceneElements[j][SelectedElement.key]
          if(sceneElements[j][SelectedElement.key]){
            if(Object.keys(sceneObj).length > 0){
              var checkSceneElementTextExist =  sceneElements[j][SelectedElement.key].includes(SelectedProp);
              if(checkSceneElementTextExist){
                const SceneIndex=sceneElements[j][SelectedElement.key].indexOf(SelectedProp);
                if(SceneIndex > -1){
                  sceneElements[j][SelectedElement.key].splice(SceneIndex,1);
                }
              } 
            }
          }
        }
        // console.log("Printing Slugline id",this.selectedSlugline['slugline_id']);
        console.log("Printing Scene List",this.selectedSceneList['elements']);
        var sceneLevelElemennts = this.selectedSceneList['elements'];
        
        // return false;
        this.BreakdownService.updateBreakdown(this.document_id,SceneId,SluglineId,sceneLevelElemennts,sluglineLevelElements)
        .subscribe(
          data =>{
            console.log("Priniting statements",data.message);
          },
          err =>{
            console.log("Printing Err",err)
          }
        )

    }
    this.modalRef.close();


    
    // Below code is not used since it removes only the data from mongo db. It should also modify the breakdown element content

    // CODE TO REMOVE ELEMENT FROM SCENES LIST FROM MONGO DB [DOCUMENT COLLECTION]
    /* 
    let Selectedkey = SelectedElement.key;
    const index = this.selectedSluglineElements[indxKey][Selectedkey].indexOf(SelectedProp);
    if (index > -1) {
      this.selectedSluglineElements[indxKey][Selectedkey].splice(index, 1);
    }
    
    console.log("Print Final Array: ", this.selectedSluglineElements); 
    let scene_id = this.selectedSceneId;
    let slugline_id = this.selectedSlugline.slugline_id;
    

    this.projectService.updateSluglineElements(this.project_id, this.document_id, this.selectedSluglineElements,this.selectedSceneId,slugline_id)
    .subscribe(
      data => {
        console.log('Printing Ret Data:', data);
      }
    ); */

    
    /* this.BreakdownService.DeletePropElement(this.project_id, this.document_id, prop)
    .subscribe(
      data => {
        console.log('Printing Ret Data:', data);
      }
    ); */
  }

  removeHeaderDiv(slugline_breakdown_htmlcontent) {
    var parentObject = this;
    //Removing Header div from html content
    var el = document.createElement('div');
    el.innerHTML = this.EncryptService.get(environment.wpsEncryptKey, slugline_breakdown_htmlcontent);
    el.querySelectorAll('div').forEach(function (item, index) {
      if (item.className == "divblottype_0" || item.className == "divblottype_9") {
        parentObject.removedHeaderHtml = item.outerHTML;
        item.parentNode.removeChild(item);
      } else if (item.className == "divblottype_7") {
        parentObject.removedHeaderHtml = item.outerHTML;
        item.parentNode.removeChild(item);
      } else if (item.className == "divblottype_8") {
        parentObject.removedHeaderHtml = item.outerHTML;
        item.parentNode.removeChild(item);
      }
    });
    //console.log(parentObject.removedHeaderHtml);
    return el.innerHTML;
    //Removing Header div from html content
  }

  updateBreakDownNotes(selectedSceneList,selectedSlugline) {
    this.BreakdownService.updateBreakdownNotes(this.document_id, selectedSceneList.scene_id, selectedSlugline.slugline_id, selectedSlugline.slugline_breakdown_notes)
      .subscribe(
        resData => {
          console.log("Printing Updated Breakdown Notes: ", resData);
          this.toastr.success(resData.message, 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
        }
      );
  }

  public onFileOpenClick(): void {

    document.getElementById('open_sfdt').click();
  }

  // openFormModal(sluglineid) {
  //   this.modalService.open(BreakdownComponent, { ariaLabelledBy: 'modal-basic-title' })
  //   .result.then((result) => {
  //     if(result != 'close') {
  //       //this.getAllProjects();
  //       console.log(result[0].loc_name , sluglineid); 
  //       sluglineid.shootloctaion = result[0].loc_name;
  //       // console.log(sluglineid);
  //       // console.log(this._serviceData);
  //       // var locData = this._serviceData[0].dayunassigned;
  //       var locData = this._serviceData;
  //       this.shootingScheduleService.updateshootingscheduleById('5fd319f45a6a5c12f9ed41c3', locData)
  //       .subscribe(
  //         data => {
  //         //console.log(data);
  //         if(data.success == true) {
  //             this.toastr.success(data.msg, 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
  //             // this.loaddata();
  //         }
  //         this.loading = false;
  //     },
  //     error => {
  //         //this.toastr.error('Something went wrong. Try again later', 'Error!', { timeOut: 3000, closeButton: true, progressBar: true });
  //         this.loading = false;
  //     });
  //     }
  //   }, (reason) => {
  //     console.log('Err!', reason);
  //   });
  // }

  public selectSlugLine(slugline_id: any) {
    // alert("Settings",slugline_id)
    console.log("Printing slugline",slugline_id)
    this.choosenSlugLine = slugline_id;
    var index = 0;
    let allSlugChars = [];
    this.selectedSluglineSynopsis = '';
    for (let [key, slugline] of Object.entries(this.sluglinesList)) {
      if (slugline['slugline_id'] == slugline_id) {
        this.selectedSluglineIndex = index;
        this.selectedSlugline = slugline;
        console.log('Printing SeclectedSlugline: ', this.selectedSlugline);
        //Removing Header div from html content
        this.selectedSluglineContent = this.removeHeaderDiv(this.selectedSlugline['slugline_breakdown_htmlcontent']);
        
        if(this.selectedSlugline['slugline_synopsis']) {
          if(this.selectedSlugline['slugline_synopsis'].content) {
            if(this.selectedSlugline['slugline_synopsis'].content.en) {
              this.selectedSluglineSynopsis = this.removeHeaderDiv(this.selectedSlugline['slugline_synopsis'].content.en);
            }
          } 
        } 

        //Removing Header div from html content
        console.log(this.selectedSluglineContent);
        this.selectedSluglineContent = this.sanitized.bypassSecurityTrustHtml(this.selectedSluglineContent);
        this.selectedSluglineBreakdownReset = this.selectedSlugline['breakdown_reset'];
        let SluglineCharacters = this.selectedSlugline['slugline_characters'];
        this.selectedSluglineCharacters = this.selectedSlugline['slugline_characters'];
        this.selectedSluglineElementsDisp = this.selectedSlugline['slugline_elements_disp'];
        this.selectedSluglineElements = this.selectedSlugline['slugline_elements'];
        this.selectedSluglineElementsData = this.selectedSlugline['slugline_elements_data'];
        this.moduleInnerLoading = false;
        //this.enableClickForTaggedElements();
        console.log("Printing Objects",this.selectedSluglineElements)
        // this.scenesList.forEach(allScnChars => {
          SluglineCharacters.forEach(SlugChar => {
            var characterDataFound = this.Finalcharacter.find(e => e.character === SlugChar);
            // var characterDataFound = this.selectedSceneList.characters.find(e => e.character === SlugChar);
            if(characterDataFound) {
              allSlugChars.push({
                character: SlugChar,
                isBreakdownCharacter: characterDataFound.isBreakdownCharacter
              });
            }
          });

          // console.log("Printing Special scenesList: ", allScnChars.characters);
          // console.log("Printing Special SlugChar: ", SlugChar);
          
        // });

        this.selectedSluglineCharacters = allSlugChars;
      }
      index++;
    };
    var slugindex = this.sluglinesList.findIndex(x => x.slugline_id === slugline_id);
    this.slCurrIndex = slugindex;

    this.selectedSluglineBody = this.selectedSlugline['slugline_body'];  // to selectsluglinebody newly seleced sluglinebody
    this.lineno = [];             // emptying ines array 
    for (var k = 0; k < this.selectedSluglineBody.length; k++) {  // addng selected slugline lines into lines array 
      let Divid = this.selectedSluglineBody[k].div_id;
      this.lineno.push({ id: Divid, content: this.selectedSluglineBody[k].content.en });
      console.log(this.lineno[k])
    }
    setTimeout(() => {
      this.calculateNumberOfLines();   // calling fnction to calculate height 
    }, 500);
    // this.findAssignLocation();
  }


  public sceneChange(selectedSceneId: any) {
    console.log("Scene changed==>", selectedSceneId);
    this.selectedSceneId = selectedSceneId;
    this.moduleInnerLoading = true;
    //To-do: call API to get scene details
    this.GetSceneInfo(0);
  }

  public updateSceneLevelElementJson(selectedJson: any) {
    // console.log("Enter sceen");
    this.moduleInnerLoading = true;
    
    //foo.results.find(item => item.id === 2)
    var selectedSceneList = this.selectedSceneList;
    var selectedCategoryName = this.selectedTagCategory.name.split(" ").join("").toLowerCase();
    var selectedCategoryId = this.selectedTagCategory.id;
    var selectedText = selectedJson.item.name;
    var selectedElementText = selectedJson.item.elementName.toLowerCase();
    var selectedItem = selectedJson.item;
    var selectedActionType = selectedJson.type;
    var sluglineDivId = selectedItem.position.divId;
    
    
    var selectedItemPrevCount = selectedItem.prevcount;
    var selectedElementPrevDispText = selectedElementText + ' (' + selectedItemPrevCount + ')';
    var selectedElementDispText = selectedElementText + ' (' + selectedItem.count + ')';
    //console.log("elements length==>" + selectedSceneList["elements"].length);
    //console.log("sceneList", selectedSceneList);

    /************To update Elements in selected slugline level *****************************/
    //alert(selectedCategoryName);
    var selectedSluglineList = this.selectedSlugline;
    var elements_data = { "count": selectedItem.count, "category_id": selectedCategoryId, "category": selectedCategoryName, "name": selectedItem.name, "elementName": selectedItem.elementName, "position": selectedItem.position, "id": selectedItem.id, "selectedCategory": this.selectedTagCategory };
    var tempObject = { [selectedCategoryName]: [selectedElementText] };
    var tempDispObject = { [selectedCategoryName]: [selectedElementDispText] };
    var previousElementData = { "count": "", "category_id": selectedCategoryId, "category": "", "name": "", "elementName": "", "position": {}, "id": "", "selectedCategory": { id: "", color: "", name: "" } };

    if (!selectedSluglineList.hasOwnProperty("slugline_elements_data")) {
      if (selectedActionType == "Create" || selectedActionType == "Edit") {
        selectedSluglineList["slugline_elements_data"] = [];
        selectedSluglineList["slugline_elements_data"].push(elements_data);
      }
    } else {
      const elementDataIndex = selectedSluglineList["slugline_elements_data"].findIndex(elementsData => elementsData['id'] === elements_data.id);
      //console.log(elementDataIndex);
      if (elementDataIndex === -1 && selectedActionType == "Create") {
        selectedSluglineList["slugline_elements_data"].push(elements_data);
      } else if (elementDataIndex >= 0 && selectedActionType == "Edit") {
        //Replace object
        previousElementData = selectedSluglineList["slugline_elements_data"][elementDataIndex];
        selectedSluglineList["slugline_elements_data"][elementDataIndex] = elements_data;
      } else if (elementDataIndex >= 0 && selectedActionType == "Remove") {
        //Remove object
        selectedSluglineList["slugline_elements_data"].splice(elementDataIndex, 1);
      }
    }
    //For characters, push in "slugline_characters" key
    if(selectedCategoryName == "character")
    {
      if (!selectedSluglineList.hasOwnProperty("slugline_characters")) {
        if (selectedActionType == "Create" || selectedActionType == "Edit") {
          selectedSluglineList["slugline_characters"] = [];
          selectedSluglineList["slugline_characters"].push(selectedElementText);
        }
      }

      if (selectedSluglineList.hasOwnProperty("slugline_characters")) {
        var checkElementTextExist = selectedSluglineList["slugline_characters"].includes(selectedElementText);
        if (!checkElementTextExist) {
          if (selectedActionType == "Create" || selectedActionType == "Edit") {
            selectedSluglineList["slugline_characters"].push(selectedElementText);
          }
        } else {
          if (selectedActionType == "Remove") {
            const index = selectedSluglineList["slugline_characters"].indexOf(selectedElementText);
            if (index > -1) {
              selectedSluglineList["slugline_characters"].splice(index, 1);
            }
          }
        }
      }
      

    }
    else
    {
      if (!selectedSluglineList.hasOwnProperty("slugline_elements")) {
        if (selectedActionType == "Create" || selectedActionType == "Edit") {
          selectedSluglineList["slugline_elements"] = [];
          selectedSluglineList["slugline_elements"].push(tempObject);
          selectedSluglineList["slugline_elements_disp"] = [];
          selectedSluglineList["slugline_elements_disp"].push(tempDispObject);
        }
      }
  
      var elementLength = selectedSluglineList["slugline_elements"].length;
      if (elementLength == 0) {
        if (selectedActionType == "Create" || selectedActionType == "Edit") {
          selectedSluglineList["slugline_elements"].push(tempObject);
          selectedSluglineList["slugline_elements_disp"].push(tempDispObject);
        }
      } else {
        var checkElementExist = false;
        var checkDispElementExist = false;
        for (var i = 0; i < elementLength; i++) {
          console.log("Printing Disp",selectedSluglineList["slugline_elements_disp"])
          console.log("Printing Disp selected name",selectedCategoryName)
          if(selectedSluglineList["slugline_elements_disp"].length > i){
            if (selectedSluglineList["slugline_elements_disp"][i].hasOwnProperty(selectedCategoryName)) {
              checkDispElementExist = true;
              var checkDispElementTextExist = selectedSluglineList["slugline_elements_disp"][i][selectedCategoryName].includes(selectedElementText);
              if (!checkDispElementTextExist) {
                if (selectedActionType == "Create" || selectedActionType == "Edit") {
                  const index = selectedSluglineList["slugline_elements_disp"][i][selectedCategoryName].indexOf(selectedElementPrevDispText);
                  if (index > -1) {
                    // selectedSluglineList["slugline_elements"][i][selectedCategoryName].splice(index, 1);
                    selectedSluglineList["slugline_elements_disp"][i][selectedCategoryName].splice(index, 1);
                  }

                  // selectedSluglineList["slugline_elements"][i][selectedCategoryName].push(selectedElementText);
                  selectedSluglineList["slugline_elements_disp"][i][selectedCategoryName].push(selectedElementDispText);
                }
              } else {
                if (selectedActionType == "Remove") {
                  const index = selectedSluglineList["slugline_elements_disp"][i][selectedCategoryName].indexOf(selectedElementText);
                  if (index > -1) {
                    // selectedSluglineList["slugline_elements"][i][selectedCategoryName].splice(index, 1);
                    selectedSluglineList["slugline_elements_disp"][i][selectedCategoryName].splice(index, 1);
                  }
                }
              }
            }
          }
          if (selectedSluglineList["slugline_elements"][i].hasOwnProperty(selectedCategoryName)) {
            checkElementExist = true;
            var checkElementTextExist = selectedSluglineList["slugline_elements"][i][selectedCategoryName].includes(selectedElementText);
            if (!checkElementTextExist) {
              if (selectedActionType == "Create" || selectedActionType == "Edit") {
                selectedSluglineList["slugline_elements"][i][selectedCategoryName].push(selectedElementText);
                // selectedSluglineList["slugline_elements_disp"][i][selectedCategoryName].push(selectedElementDispText);
              }
            } else {
              if (selectedActionType == "Remove") {
                const index = selectedSluglineList["slugline_elements"][i][selectedCategoryName].indexOf(selectedElementText);
                if (index > -1) {
                  selectedSluglineList["slugline_elements"][i][selectedCategoryName].splice(index, 1);
                  // selectedSluglineList["slugline_elements_disp"][i][selectedCategoryName].splice(index, 1);
                }
              }
            }
          }
        }
        if (!checkElementExist) {
          if (selectedActionType == "Create" || selectedActionType == "Edit") {
            selectedSluglineList["slugline_elements"].push(tempObject);
            // selectedSluglineList["slugline_elements_disp"].push(tempDispObject);
          }
        }
        if (!checkDispElementExist) {
          if (selectedActionType == "Create" || selectedActionType == "Edit") {
            // selectedSluglineList["slugline_elements"].push(tempObject);
            selectedSluglineList["slugline_elements_disp"].push(tempDispObject);
          }
        }
        selectedSluglineList["breakdown_reset"] = "N";
       
        //if user changes category in edit mode, selected text will be pushed to new categoryname, remove text from previous category
        if (selectedActionType == "Edit") {
          if (previousElementData.selectedCategory.id !== elements_data.selectedCategory.id) {
            console.log("User changed category==>", previousElementData.selectedCategory.id, elements_data.selectedCategory.id);
            var prevCategoryName = previousElementData.selectedCategory.name.split(" ").join("").toLowerCase();
            if(prevCategoryName == "character")
            {
              const index = selectedSluglineList["slugline_characters"].indexOf(selectedElementText);
              if (index > -1) {
                selectedSluglineList["slugline_characters"].splice(index, 1);
              }
            }
            else {
              var elementNewLength = selectedSluglineList["slugline_elements"].length;
              for (var i = 0; i < elementNewLength; i++) {
                if (selectedSluglineList["slugline_elements"][i].hasOwnProperty(prevCategoryName)) {
                  const index = selectedSluglineList["slugline_elements"][i][prevCategoryName].indexOf(selectedElementText);
                  if (index > -1) {
                    selectedSluglineList["slugline_elements"][i][prevCategoryName].splice(index, 1);
                    selectedSluglineList["slugline_elements_disp"][i][prevCategoryName].splice(index, 1);
                  }
                }
              }
            }
          }
        }
      }
    }
    
    if(selectedSluglineList["slugline_breakdown_content_changed"]){
      selectedSluglineList["slugline_breakdown_content_changed"] = false;
    }
    /************To update Elements in selected slugline level *****************************/

    /************To update Elements in scene level *****************************/
    if(selectedCategoryName == "character")
    {
      debugger
      // var checkElementTextExist = selectedSceneList["characters"].includes(selectedElementText);
      var checkCharacterExist = this.Finalcharacter.some(scene => scene.character === selectedElementText);
      // var checkElementTextExist = selectedSceneList["characters"].some(scene => scene.character === selectedElementText);
      if (!checkCharacterExist) {
        if (selectedActionType == "Create") {
          let DescendingArry = this.Finalcharacter.sort((a, b) => b.castId - a.castId);
          let LastCastId ;
          if(DescendingArry[0]){
            LastCastId = DescendingArry[0].castId + 1;
          }else if(!DescendingArry[0]){
            LastCastId =  1;
          }
          selectedSceneList["characters"].push(
            {
              "castId": LastCastId, 
              "isBreakdownCharacter": true, 
              "character":selectedElementText
            }
          );
        }
        if(selectedActionType == "Edit") {
          selectedSceneList["characters"].push({"character":selectedElementText});
        }
      } else {
        if (selectedActionType == "Remove") {
          var CharFound = this.AllSluglineCharacters.find((x) => x === selectedElementText);
          if(!CharFound) {
            const FoundIndx = selectedSceneList["characters"].findIndex(x => x.character === selectedElementText);
            // const index = selectedSceneList["characters"].indexOf(selectedElementText);
            if (FoundIndx > -1) {
              selectedSceneList["characters"].splice(FoundIndx, 1);
            }
          }
        }
      }
    }
    else 
    {
      var elementLength = selectedSceneList["elements"].length;
      var arrwithsluglineId = [];

      console.log("printing slugline id",this.selectedSlugline)
      var objwithsluglineId = {
        sluglineId : this.selectedSlugline.slugline_id,
        content : selectedElementText
      };
      // return;
      arrwithsluglineId.push(objwithsluglineId)
      if (elementLength == 0) {
        //console.log("selectedJson", selectedJson);
        //console.log("selectedTagCategory", this.selectedTagCategory);
        var tempObject = { [selectedCategoryName]: arrwithsluglineId };
        selectedSceneList["elements"].push(tempObject);
      } else {
        //console.log(selectedCategoryName);
        var checkElementExist = false;
        for (var i = 0; i < elementLength; i++) {
          if (selectedSceneList["elements"][i].hasOwnProperty(selectedCategoryName)) {
            checkElementExist = true;
            //console.log("same element");
            var checkElementTextExist = selectedSceneList["elements"][i][selectedCategoryName].includes(selectedElementText);
            if (!checkElementTextExist) {
              selectedSceneList["elements"][i][selectedCategoryName].push(objwithsluglineId);
            }
          }
        }
        if (!checkElementExist) {
          var tempObject = { [selectedCategoryName]: arrwithsluglineId };
          selectedSceneList["elements"].push(tempObject);
        }
      }
    }
    
    /************To update Elements in scene level *****************************/

    selectedSluglineList["slugline_breakdown_htmlcontent"] = this.EncryptService.set(environment.wpsEncryptKey, this.removedHeaderHtml + $(".sceneTaggingSelector").html());

    selectedSceneList["htmlcontent"] = this.selectedSceneList.htmlcontent;
    /*var sceneHTML = this.replaceSceneHtmlContent(this.selectedSceneList.htmlcontent, sluglineDivId, $("#" + sluglineDivId).html());

    this.selectedSceneList.htmlcontent = sceneHTML;*/

    console.log("updatedLocalSceneList update content", selectedSceneList);
    console.log("html" + selectedSceneList["htmlcontent"]);
    this.selectedSceneList = selectedSceneList;
    //To-do: Update scene level json to DB - Call API

    this.BreakdownService.updateBreakdownChanges(this.document_id, selectedSceneList.scene_id, selectedSceneList)
      .subscribe(
        data => {
          this.moduleInnerLoading = false;
          console.log('UpdateBreakdownData', data);
          if (data.success == true) {
            //this.userChanged = false;
            this.toastr.success(data.message, 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
            this.fetchCharacters();
            this.GetSceneInfo(this.slCurrIndex);
          }
        }
      );
  }

  replaceSceneHtmlContent(htmlcontent, replaceHtmlDivId, replaceHtml) {
    var parentObject = this;
    //Removing Header div from html content
    var el = document.createElement('div');
    el.innerHTML = htmlcontent;
    el.querySelectorAll('div').forEach(function (item, index) {
      if (item.id == replaceHtmlDivId) {
        item.innerHTML = replaceHtml;
      }
    });
    //console.log(parentObject.removedHeaderHtml);
    return el.innerHTML;
    //Removing Header div from html content
  }

  clearSelection(selection) {
    if (!selection) {
      return;
    }
    if (typeof selection.empty === 'function') {
      selection.empty();
    }
    else if (typeof selection.removeAllRanges === 'function') {
      selection.removeAllRanges();
    }
  }

  getRangeContent(range) {
    var clonedSelection = range.cloneContents();
    var div = document.createElement('div');
    div.appendChild(clonedSelection);
    return div.innerHTML;
  }

  hasDivs(range) {
    var content = this.getRangeContent(range);
    if (content.indexOf('</div>') !== -1 || content.indexOf('<div ') !== -1) {
      return true;
    }
    /*else if (content.indexOf('</tagging-selector>') !== -1 || content.indexOf('<tagging-selector ') !== -1) {
        return true;
    }*/
    return false;
  }

  getOffsetWithinParent(el, range) {
    var preCaretRange = range.cloneRange();
    preCaretRange.selectNodeContents(el);
    preCaretRange.setEnd(range.endContainer, range.endOffset);
    var length = preCaretRange.toString().length;
    preCaretRange.detach();
    return length;
  }

  getPosition(r, text) {
    var length = text.length;
    var range = r.cloneRange();
    range.startContainer.parentNode.normalize();
    var el = range.startContainer;
    var divPar = null, tagName = 'div';
    if (el.tagName && el.tagName.toLowerCase() === tagName && el.id) {
      divPar = el;
    }
    else {
      var parentNode = getParent(el);
      while (parentNode) {
        if (parentNode.tagName && parentNode.tagName.toLowerCase() === tagName) {
          divPar = parentNode;
          break;
        }
        parentNode = getParent(parentNode);
      }
    }

    // Find first ancestor of el with tagName = div
    function getParent(el) {
      return el ? el.parentNode : null;
    }

    var endOffset = this.getOffsetWithinParent(divPar, range);
    range.detach();
    var divId = $(divPar).attr('id');
    try {
      divId = divId ? divId : '0';
    } catch (e) {
    }

    return {
      length: length,
      divId: divId ? divId : null,
      offset: endOffset !== undefined ? (endOffset - length) : 0,
      variant: text
    };
  }

  addTaggingSelector(text, range, sceneElement, content) {
    var parentObject = this;
    var id = sceneElement ? (sceneElement.id) : null;
    //console.log('addTaggingSelector:' + text, id, sceneElement);
    if (id && $('.scene-wrapper').find('#' + id).length > 0) {
      return;
    }
    var hasd = content ? false : this.hasDivs(range);
    //console.log(hasd);
    if (text !== "" && !hasd) {
      var span = document.createElement("span"),
        rangec = range.extractContents();
      $(span).html(content ? content : rangec);

      if (sceneElement) {
        span.setAttribute("class", "with-highlight");
        span.setAttribute("id", id);
        var c = this.selectedTagCategory;
        if (c) {
          var color = c.color;
          span.style.color = color;
          span.setAttribute('data-color', color);
        } else {
          //console.log('category:' + sceneElement.categoryId);
        }

        var $spanPar = $(span);
        //console.log("sceneElement", sceneElement);
        if (this.canEdit && this.withTagging) {
          $spanPar.css('cursor', 'pointer');
          //    $spanPar.unbind('click');
          $spanPar.on('click', {
            range: range,
            text: text,
            sceneElement: sceneElement
          }, function (e) {
            console.log('tagged element click');
            var target = $(e.target);
            //console.log(target);
            /*if (target.parents('.sceneTaggingSelector').length !== 0) {
                return;
            }*/
            var data = e.data, span = target;
            //console.log(data);
            if (data.sceneElement && !span.hasClass('active')) {
              span.addClass('active');
              data.sceneElement.isNew = false;
              data.sceneElement.name = data.text;
              //get previous selected category for the elements added currently in this page load
              var selectedSluglineList = parentObject.selectedSlugline;
              var elementSelectedCategory;
              const elementDataIndex = selectedSluglineList["slugline_elements_data"].findIndex(elementsData => elementsData['id'] === id);
              if (elementDataIndex >= 0) {
                elementSelectedCategory = selectedSluglineList["slugline_elements_data"][elementDataIndex].selectedCategory;
                data.sceneElement.selectedCategory = elementSelectedCategory;
                data.sceneElement.elementName = selectedSluglineList["slugline_elements_data"][elementDataIndex].elementName;
              }
            }
            //console.log(data);
            parentObject.createTaggingSelector(data.range, data.sceneElement, id, 'Edit');
          });
        }
        range.insertNode(span);
      }
      else {
        id = 'tag_' + uuid.v4();
        //console.log(id);
        span.setAttribute("class", 'new-highlight');
        span.setAttribute("id", id);
        //console.log(range);
        range.insertNode(span);
        //console.log(range);
        var position = this.getPosition(range, text);
        //console.log(position);
        this.createTaggingSelector(range, {
          isNew: true,
          count: 1,
          allScenes: this.tagAllCheckbox,
          position: position,
          name: text,
          elementName: text
        }, id, 'Create');
      }
    }

  }

  createTaggingSelector(range, sceneElement, id, type) {


    // alert()
    if(this.projectSharedType == 'SharedProject' && (this.projectMenuType == 'Read' || this.projectMenuType == 'No' )){
      // alert(123)
      return;
    }
    console.log(range, sceneElement, id, type);
    sceneElement.id = id;
    if (this.popupOpened) {
      return;
    }
    // return false;
    this.popupOpened = true;
    const modalRef = this.modalService.open("ElementPopupComponent", { ariaLabelledBy: 'modal-basic-title', size: 'sm' });
    modalRef.componentInstance.selectedText = sceneElement.name;
    modalRef.componentInstance.selectedElementText = sceneElement.elementName.trim();
    modalRef.componentInstance.textType = type;
    modalRef.componentInstance.document_id = this.document_id;    
    modalRef.componentInstance.selectedSluglineCharacters = this.selectedSluglineCharacters;    

    if (type == "Edit") {
      modalRef.componentInstance.prev_item_count = sceneElement.count.trim();
      modalRef.componentInstance.item_count = sceneElement.count.trim();
      modalRef.componentInstance.popupSubmitDisableButton = false;
    }
    modalRef.componentInstance.sceneElement = sceneElement;
    if (sceneElement.selectedCategory) {
      modalRef.componentInstance.selectedTagCategory = sceneElement.selectedCategory;
    }
    modalRef.result.then((result) => {
      console.log('Result Printing Second Line',result);
      // return false;
      this.popupOpened = false;
      this.selectedTagCategory = result.selectedTagCategory;
      this.tagAllCheckbox = result.tagAllCheckbox;
      sceneElement.count = result.count;
      sceneElement.prevcount = result.prevcount;
      sceneElement.elementName = result.selectedElementText;
      
      if (result.action == "add") {
        console.log("Printing screen");
        // return false;
        this.onReloadTagElement(null, { range: range, item: sceneElement, type: 'Create', cancel: false, popupAnchor: id });
        this.updateSceneLevelElementJson({ range: range, item: sceneElement, type: 'Create' });
      } else if (result.action == "update") {
        this.onReloadTagElement(null, { range: range, item: sceneElement, type: 'Edit', cancel: false });
        this.updateSceneLevelElementJson({ range: range, item: sceneElement, type: 'Edit' });
      } else if (result.action == "remove") {
        this.onReloadTagElement(null, { range: range, item: sceneElement, type: 'Remove', cancel: false });
        this.updateSceneLevelElementJson({ range: range, item: sceneElement, type: 'Remove' });
      }

    }, (reason) => {
      this.popupOpened = false;
      //console.log('Err!', reason);
      if (type == "Edit") {
        this.onReloadTagElement(null, { range: range, item: sceneElement, type: 'Edit', cancel: true });
      } else {
        this.onReloadTagElement(null, { range: range, item: sceneElement, type: 'Create', cancel: true, popupAnchor: id });
      }
    });

  }

  initTree(divNodes) {
    // the array containing our textNodes
    var textNodeList = [];
    //console.log(divNodes);
    // var treeWalker = document.createTreeWalker(divNodes, NodeFilter.SHOW_TEXT, null, false);
    var treeWalker = document.createTreeWalker(divNodes, NodeFilter.SHOW_TEXT, null);
    while (treeWalker.nextNode()) {
      textNodeList.push(treeWalker.currentNode);
    }
    //console.log(textNodeList);
    return textNodeList;
  }

  getRangeFromPosition(position) {
    //console.log(position);
    if (!position) {
      return null;
    }

    var divId = position.divId, start = position.offset, end = start + position.length - 1;
    //console.log(start, end, divId);
    if (start > end || start < 0) {
      return null;
    }
    var par = $('.scene-wrapper').find("#" + divId);
    //console.log($('.scene-wrapper'), par);
    if (par.length === 0) {
      return null;
    }
    //console.log(par[0]);
    var textNodeList = this.initTree(par[0]);
    if (!textNodeList || textNodeList.length === 0) {
      return null;
    }
    var length = 0, startNode, endNode, current = 0, startPos, endPos;

    while (length <= end) {
      // we'been too far ? return
      if (current >= textNodeList.length) {
        return null;
      }
      // add the length of current node to our total length
      length += textNodeList[current].textContent.length;
      // start is less than the actual total length ?
      if (start < length && !startNode) {
        // then our startNode is here
        startPos = start - (length - textNodeList[current].textContent.length);
        startNode = textNodeList[current];
      }
      // same for the end
      if (end < length && !endNode) {
        endPos = end - (length - textNodeList[current].textContent.length) + 1;
        endNode = textNodeList[current];
      }

      current++;
    }

    var range = document.createRange();
    range.setStart(startNode, startPos);
    range.setEnd(endNode, endPos);

    /*    var selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    return selection;*/

    var variant = position.variant ? position.variant.toLowerCase() : null;
    if (variant) {
      var content = this.getRangeContent(range);
      return content && content.toLowerCase() === variant ? range : null;
    }

    return range;
  }

  searchValueinObject(propKey, value, myArray) {
    const elementDataIndex = myArray.findIndex(elementsData => elementsData[propKey] === value);
    if (elementDataIndex >= 0) {
      return myArray[elementDataIndex];
    }
  }

  enableClickForTaggedElements() {
    //console.log("enableClickForTaggedElements called");

    console.log("Printing This: ",this);
    var parentObject = this;
    $(document).on("click", ".with-highlight", function () {
      
      var currentElementId = $(this).attr('id');
      
      var selectedSluglineList = parentObject.selectedSlugline;
      //console.log(selectedSluglineList);
      if (selectedSluglineList.hasOwnProperty("slugline_elements_data")) {
        var getCurrentElementData = parentObject.searchValueinObject("id", currentElementId, selectedSluglineList['slugline_elements_data']);
        //console.log(getCurrentElementData);
        
        if (getCurrentElementData) {
          var position = getCurrentElementData.position;
          if (position && position.length > 0) {
            if (getCurrentElementData.name == undefined) {
              getCurrentElementData.name = position.variant;
            }
            if (getCurrentElementData.elementName == undefined) {
              getCurrentElementData.elementName = getCurrentElementData.name;
            }
            var range = parentObject.getRangeFromPosition(position);
            //console.log(getCurrentElementData.name, range, getCurrentElementData);
            if (range) {
              getCurrentElementData.isNew = false;
              console.log('dynamic tagged element click');
              parentObject.createTaggingSelector(range, getCurrentElementData, currentElementId, 'Edit');
            }
          }
        }
      }
    });
  }
  
  
  ClickTaggedElements(taggedText) {
    //console.log("enableClickForTaggedElements called");

    // console.log("Printing This: ",this);
    var parentObject = this;
    console.log('Printing taggedText: ',taggedText);
    console.log('Printing Current Element Data: ',this.selectedSluglineElementsData);
    var elementDataFound = this.selectedSluglineElementsData.find(e => e.elementName.toLowerCase() === taggedText);
    
    // setTimeout(() => {

    if(elementDataFound)
      var currentElementId = elementDataFound.id;
      
      var selectedSluglineList = parentObject.selectedSlugline;
      //console.log(selectedSluglineList);
      if (selectedSluglineList.hasOwnProperty("slugline_elements_data")) {
        var getCurrentElementData = parentObject.searchValueinObject("id", currentElementId, selectedSluglineList['slugline_elements_data']);
        //console.log(getCurrentElementData);
        
        if (getCurrentElementData) {
          var position = getCurrentElementData.position;
          if (position && position.length > 0) {
            if (getCurrentElementData.name == undefined) {
              getCurrentElementData.name = position.variant;
            }
            if (getCurrentElementData.elementName == undefined) {
              getCurrentElementData.elementName = getCurrentElementData.name;
            }
            var range = parentObject.getRangeFromPosition(position);
            //console.log(getCurrentElementData.name, range, getCurrentElementData);
            if (range) {
              getCurrentElementData.isNew = false;
              console.log('dynamic tagged element click');
              parentObject.createTaggingSelector(range, getCurrentElementData, currentElementId, 'Edit');
            }
          }
        }
      }
      
    // },100);
  }

  addTaggingSelectorForElement(sceneEl) {
    //console.log('addTaggingSelectorForElement', sceneEl);
    if (!sceneEl) {
      return;
    }
    var el = sceneEl;
    if (!el) {
      return;
    }
    var position = sceneEl.position;
    if (position && position.length > 0) {
      var range = this.getRangeFromPosition(position);
      //console.log(el.name, range, sceneEl);
      if (range) {
        this.addTaggingSelector(el.name, range, sceneEl, "");
      }
    }
  }

  onReloadTagElement(e, data) {
    //console.log('RELOAD_TAG_ELEMENT');
    var sceneEl = data.item, range = data.range, type = data.type, cancel = data.cancel;
    //console.log(sceneEl);
    if (sceneEl && sceneEl.position && !range) {
      range = this.getRangeFromPosition(sceneEl.position);
    }
    if (!range) {
      return;
    }

    //console.log('RELOAD_TAG_ELEMENT: ' + type + '; isCancel:' + (cancel === true));

    if (type === 'Remove') {
      this.removeTag(type, data, sceneEl);
    }
    else {
      if (cancel) {
        if (type === 'Edit') {
          this.removeTagSelector(type, data, sceneEl);
        }
        else if (type === 'Create') {
          this.removeTag(type, data, sceneEl);
        }
      } else { // if create or edit succeeded remove tag and tagging-selector and reload tag
        this.removeTag(type, data, sceneEl);
        this.addTaggingSelectorForElement(sceneEl);
      }
    }
  }

  removeTag(type, data, sceneEl) {
    var el = this.removeTagSelector(type, data, sceneEl);
    //console.log(el);
    if (el) {
      el.off('click');
      el.after(el.html()); // add text content after el
      el.detach(); //remove el
    }
  }

  removeTagSelector(type, data, sceneEl) {

    var id = type === 'Create' ? (data.popupAnchor ? ("#" + data.popupAnchor) : null) : (sceneEl ? ("#" + sceneEl.id) : null);
    //console.log(type, data, sceneEl, id);
    if (id) {
      //var el = $('.scene-wrapper').find("#el" + sceneEl._id);
      var el = $('.scene-wrapper').find(id);
      if (el && el.length > 0) {
        el.removeClass('active');
      }

      return el;
    }
    return null;
  }

  showBreakdown(event: MouseEvent) {

    var elem = [];
    var scenelem = [];

    const modalRef = this.modalService.open("ElementPopupComponent", { ariaLabelledBy: 'modal-basic-title', size: 'sm' });
    modalRef.componentInstance.document_id = this.document_id;
    modalRef.componentInstance.selectedSluglineCharacters = this.selectedSluglineCharacters;  
    modalRef.result.then((result) => {
      console.log('Result Confirmation',result);

      // return false;
      this.popupOpened = false;
      this.selectedTagCategory = result.selectedTagCategory;
      this.tagAllCheckbox = result.tagAllCheckbox;
      // sceneElement.count = result.count;
      // sceneElement.elementName = result.selectedElementText;//id and name

      // console.log(result);
      

      var SceneId = this.selectedSceneDetails.scenesList.scene_id;
      var slugline_id = this.selectedSlugline.slugline_id;

      if (result.action == "add") {
        var test;
        var sctest;
        var res = 0;
        var scres = 0;


        if(result.selectedTagCategory.name == "Character") {
          this.selectedSlugline["slugline_characters"].push(result.selectedElementText.toLowerCase());
          this.selectedSceneList["characters"].push({character:result.selectedElementText.toLowerCase()});
        } else {

          elem = this.selectedSlugline.slugline_elements;
          scenelem = this.selectedSceneList.elements;
          var selcat = result.selectedTagCategory.name.split(" ").join("").toLowerCase();

          elem.forEach(element => {
            var key = Object.keys(element);
            if (key == selcat) {
              // element.push(result.selectedElementText);
              let txt = '' + Object.keys(element);
              element[txt].push(result.selectedElementText.toLowerCase());
              res = 1;
            }
          });
          if (res != 1) {
            test = {
              [selcat]: [
                result.selectedElementText.toLowerCase()
              ]
            };
            elem.push(test);
          }

        
          scenelem.forEach(scnelement => {
            var sckey = Object.keys(scnelement);
            if (sckey == selcat) {
              // element.push(result.selectedElementText);
              
                let sctxt = '' + Object.keys(scnelement);
                scnelement[sctxt].push(result.selectedElementText.toLowerCase());
                scres = 1;
              
            }
          });
          if (scres != 1) {
            sctest = {
              [selcat]: [
                result.selectedElementText.toLowerCase()
              ]
            };
            scenelem.push(sctest);
          }
        }
        console.log("Printing selectedSlugline", this.selectedSlugline);
        console.log(elem);

        // return false;
        this.BreakdownService.updateBreakdownChanges(this.document_id, SceneId, this.selectedSceneList)
          .subscribe(
            data => {
              console.log('UpdateBreakdownData ss', data);
              if (data.success == true) {
                //this.userChanged = false;
                this.toastr.success(data.message, 'SuccessMsg!', { timeOut: 1000, closeButton: true, progressBar: true });
                this.fetchCharacters();
                this.GetSceneInfo(this.slCurrIndex);
              }
            }
          );
        

      }

    }, (reason) => {
      this.popupOpened = false;
    });

  }

  showSelectedText(event: MouseEvent) {
    // return;
    if(this.projectSharedType == 'SharedProject' && (this.projectMenuType == 'Read' || this.projectMenuType == 'No' )){
      // alert(123)
      return;
    }
    var text = "";
    if (event.detail > 1) {
      event.preventDefault();
    }

    //console.log(event);

    var target = $(".ql-editor");
    var currentTarget = $(event.target);
    var taggingClass = '.sceneTaggingSelector';
    this.sceneWrapper = target.find('.scene-wrapper');
    //if is click inside an tagging-selector popover or on a span that is already element return
    if (target.parents(taggingClass).length === 0 && !currentTarget.hasClass('with-highlight')) {
      var text = "", selection, range;
      selection = window.getSelection();
      if (selection) {
        console.log("Window Selection==>", selection);
        if (selection.rangeCount > 0) {
          console.log("Range Count exist", selection.rangeCount);
          range = selection.getRangeAt(0);
          console.log("Window Selection Before==>", range);
          var regex = /\b/g, changedLeft, changedRight;
          if (range && !range.collapsed) {
            while (range.startOffset > 0 && range.toString && range.toString().length > 0 && range.toString()[0].match(regex)) {
              range.setStart(range.startContainer, range.startOffset - 1);
              changedLeft = true;
            }
            if (changedLeft) {
              range.setStart(range.startContainer, range.startOffset + 1);
            }
            while (range.endOffset < range.endContainer.length && range.toString && range.toString().length > 0 && range.toString()[range.toString().length - 1].match(regex)) {
              range.setEnd(range.endContainer, range.endOffset + 1);
              changedRight = true;
            }
            if (changedRight) {
              range.setEnd(range.endContainer, range.endOffset - 1);
            }
          }
          text = range.toString();
        }
        console.log("Window Selection After==>", range);
      } else {
        selection = document.getSelection();
        console.log("Document Selection==>", selection);
        if (selection && selection.type === "Text") {
          range = selection.createRange();
          console.log("Document Selection Before==>", range);
          // expand range to enclose any word partially enclosed in it
          range.expand("word");
          text = range.text;

          console.log("Document Selection After==>", range);
        }
      }
      console.log('text:' + text);
      if (text && text !== '') {
        this.addTaggingSelector(text, range, null, "");
        //console.log("add tagging");
      }
      //console.log(range);
      this.clearSelection(selection);
      //console.log("clear tagging");
    } else {
      //console.log('already with-highlight');
    }
  }

  slideup(show) {
    if(show == true){
      this.show = false;
    }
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

  sortOrders: string[] = ["Year", "Title", "Author"];
  selectedSortOrder: string = "Sort by...";

  ChangeSortOrder(newSortOrder: string) {
    this.selectedSortOrder = newSortOrder;
    alert(this.selectedSortOrder);
  }

  fetchscene(){
    this.projectService.fetchScenes(this.project_id, this.document_id)
    .subscribe(
      data => {
        console.log(data);
        if (data.success == true) {
          this.scenelistarr = data.scenesList[0].scenesList;
        }
      }
    );
  }

  /*
  <!-- DOWNLOAD EXCEL OPTION -- WORKING CODE [MOVED TO BREAKDOWN SUMMARY] --> 
  // DOWNLOAD EXCEL FILE
  exportAsXLSX():void {  
    var ExcelData = [
      {
        color: "red",
        value: "#f00"
      },
      {
        color: "green",
        value: "#0f0"
      },
      {
        color: "blue",
        value: "#00f"
      },
      {
        color: "cyan",
        value: "#0ff"
      },
      {
        color: "magenta",
        value: "#f0f"
      },
      {
        color: "yellow",
        value: "#ff0"
      },
      {
        color: "black",
        value: "#000"
      }
    ];
    this.BreakdownService.exportAsExcelFile(ExcelData, 'sample');  
  } */

  openFormModal(sceneId, sluglineId) {
    console.log("ENyer the data")
    if(this.projectSharedType == 'SharedProject' && (this.projectMenuType == 'Read' || this.projectMenuType == 'No' )){
      // alert(123)
      return;
    }
    // console.log(this.scenelistarr);
     var index = [];
     var preLoc =  this.selectedSlugline.slugline_locations;
     const modalRef = this.modalService.open(AssignLocationComponent, { ariaLabelledBy: 'modal-basic-title' });
    //  const modalRef = this.modalService.open(ShootingModalComponent, { ariaLabelledBy: 'modal-basic-title' });
     modalRef.componentInstance.ShootLocation = preLoc;
     modalRef.componentInstance.SceneId = sceneId;
     modalRef.componentInstance.SluglineData = sluglineId;
     modalRef.result.then((result) => {
      this.GetSceneInfo(this.slCurrIndex);
      this.toastr.success("Shoot Location Added.", 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
      //  console.log("Printing Results: ",result);
       /* if(result != 'close') {
 
         this.scenelistarr.forEach(element => {
           element.scene_body.forEach(element_1 => {
             //element_1.filter(obj => {
               const diffresults = element_1.slugline_id === sluglineid.slugline_id;
               if (diffresults == true) {
                 Object.assign(element_1, {slugline_locations: result[0]});
               }     
           //});
           });
         });
 
         //console.log(this.scenelistarr);
         index.push(this.selectedSluglineIndex);
 
         this.projectService.updateScripts(this.project_id, this.document_id, this.scenelistarr)
         .subscribe(
           data => {
                 if(data.success == true) {
                     this.toastr.success(data.msg, 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
                     var testtime = this; 
                     setTimeout(function () {
                       testtime.GetSceneInfo(index[0]);
                     //  this.loadscene(sluglineid.slugline_id, index[0]);
                     }, 500);
                     this.selectSlugLine(sluglineid.slugline_id);
                 }
                 this.loading = false;
             },
             error => {
                 this.toastr.error('Something went wrong. Try again later', 'Error!', { timeOut: 3000, closeButton: true, progressBar: true });
                 this.loading = false;
             });
             
       } */
       
     }, (reason) => {
      //  console.log('Err!', reason);
      this.GetSceneInfo(this.slCurrIndex);
     });
    }
    openHistory_breakdown(selectedline){
      // alert();
        const historycomponent = this.modalService.open(BreakdownHistoryComponent, { ariaLabelledBy: 'modal-basic-title', size: 'xl' });
        historycomponent.componentInstance.sluglineData = selectedline

        console.log("the details in the selectedline",selectedline)
        }
  }

export class NgbdModalBasic {

  closeResult = '';

  constructor(private modalService: NgbModal) { }

  open(sharewindow) {

    this.modalService.open(sharewindow, { ariaLabelledBy: 'modal-basic-title' }).result.then((result) => {

      this.closeResult = `Closed with: ${result}`;
    },

      (reason) => {

        this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;

      });
  }



  private getDismissReason(reason: any): string {

    if (reason === ModalDismissReasons.ESC) {

      return 'by pressing ESC';
    }
    else if (reason === ModalDismissReasons.BACKDROP_CLICK) {

      return 'by clicking on a backdrop';
    }
    else {

      return `with: ${reason}`;
    }
  }


  

}
