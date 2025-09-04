import { Component, OnInit, ViewChild, AfterViewChecked, ElementRef } from '@angular/core';

import { ProjectService } from '@app/shared/services/project.service';

import { AuthService } from '@app/shared//services/auth.service';

import { ToastrService } from 'ngx-toastr';

import { EncrDecrService } from '@app/shared/services/encrypt.service';
import { Router, ActivatedRoute } from '@angular/router';
import { environment } from '../../../../environments/environment';
import { DatePipe } from '@angular/common';

import { ComponentCanDeactivate } from '@app/shared/helpers/pending-changes.guard';
import { HostListener } from '@angular/core';
import { Observable } from 'rxjs/Observable';
import { interval } from 'rxjs';

import { RevisionModalComponent } from './revision-modal/revision-modal.component';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { StoryeditorComponent } from './storyeditor.component';
import { config, exit } from 'process';
import * as $ from 'jquery';
import * as uuid from 'uuid';
// import * as jspdf from 'jspdf';
// import html2canvas from 'html2canvas'; 
import { ShotDivisonService } from '@app/shared/services/shotdivision.service';


import { saveAs } from 'file-saver';
import { HttpClient } from '@angular/common/http';
import { isNgContent } from '@angular/compiler';
import { jsPDF, TableConfig } from 'jspdf';

declare var $: any;

@Component({
  templateUrl: './editor.component.html',
  styleUrls: ['./editor.component.css']
})
export class EditorComponent implements OnInit, AfterViewChecked {

  @ViewChild(StoryeditorComponent, { static: false }) editorComponentInstance: StoryeditorComponent;

  title = 'story-writing';
  dbScenesObject: any;
  scenesList: any;
  project_id: string = "";
  document_id: string = "";
  document_name: string = "";
  project_name: string = "";
  script_created_at: string = "";
  loadEditor: boolean = false;
  userChanged: boolean = false;
  editorContent: string = "";
  moduleInnerLoading: boolean = false;
  popupOpened: boolean = false;
  compscenes: any;
  BindImport: string = "";
  firstFileImport: boolean = true;

  documentData: any = [];
  documentLockStatus: any = "";

  characterList: any = [];
  alllocationArry = [];
  constructor(
    private datePipe: DatePipe,
    private projectService: ProjectService,
    private authService: AuthService,
    private toastr: ToastrService,
    private router: Router,
    private modalService: NgbModal,
    private Activatedroute: ActivatedRoute,
    private EncryptService: EncrDecrService,
    private shotdivisionsService: ShotDivisonService,
    private http: HttpClient,
    
    // private mySubscription: Subscription
  ) {

  }

  ngOnInit() {
    this.Activatedroute.paramMap.subscribe(params => {
      this.project_id = params.get('project_id');
      this.document_id = params.get('document_id');


      this.fetchDocumentById();

      // setTimeout(x => { 
      // this.document_name = localStorage.getItem('documentName');
      // this.project_name = localStorage.getItem('projectName'); 
      // },1000);

      this.fetchScenes();


    });

    var proId = localStorage.getItem('projectId');
    var docId = localStorage.getItem('documentId');
    // alert(proId)
    // this.mySubscription = Observable.interval(10000)
    // .subscribe((val) => { this.everyseconds(); });

    // CODE TO CALL A FUNCTION EVERY 120 SECONDS ( 2 MINUTES )
    interval(120000).subscribe(x => {
      // TEMPORARILY DISABLED THE FUNCTION CALL TO AVOID HINDERENCES WHILE THE APP IN DEVELOPMENT MODE
      // this.everyTwoMinute();   
    });

  }

  everyTwoMinute() {
    setTimeout(() => {
      if (this.documentLockStatus == "locked") {
        // this.moduleInnerLoading = true;
        return false;       /* Returns Nothing */
      } else if (this.documentLockStatus == "default") {
        this.saveScenes(this.scenesList);
      }
    }, 1000);

  }

  // @HostListener allows us to also guard against browser refresh, close, etc.
  //@HostListener('window:beforeunload', ['$event'])
  beforeUnloadHandler(event) {
    if (this.userChanged) {
      return false;
    } else {
      return true;
    }
  }
  //function called in windoe unload - check component html file
  doBeforeUnload() {
    if (this.userChanged) {
      return false;
    } else {
      return true;
    }
  }

  canDeactivate(): Observable<boolean> | Promise<boolean> | boolean {
    // insert logic to check if there are pending changes here;
    // returning true will navigate without confirmation
    // returning false will show a confirm dialog before navigating away
    //console.log("canDeactivate called==>", this.userChanged);
    if (this.userChanged) {
      return false;
    } else {
      return true;
    }
  }


  fetchDocumentById() {
    this.projectService.fetchDocumentsbyid(this.document_id)
      .subscribe(
        data => {
          // alert();
          this.documentData = data.response;
          console.log("this is slugline list", this.documentData)
          this.documentLockStatus = data.response.lockstatus;
          console.log(this.documentData);
          let documentName = data.response.documentname;
          localStorage.setItem('documentName', documentName);
          //console.log("Printing Document Data: ",data.response);

          this.document_name = localStorage.getItem('documentName');
          this.project_name = localStorage.getItem('projectName');


        },
        error => {
        }
      );
  }

  lastSavedDat = '';
  fetchScenes() {
    this.moduleInnerLoading = true;
    const user = this.authService.userValue;
    let businessId = user.id;
    this.projectService.fetchScenes(this.project_id, this.document_id)
      .subscribe(
        data => {
          console.log("test:", data);
          if (data.success == true) {
            let count = data.scenesList.length;
            this.compscenes = data.scenesList;
            if (count > 0) {
              let dbScenesObject = data.scenesList[count - 1];
              let scenesList;
              this.script_created_at = dbScenesObject.script_created_at;//document table - script_created_at column
              try {
                scenesList = JSON.parse(dbScenesObject.scenesList);
                console.log('this is scenes list', scenesList)
              } catch (e) {
                scenesList = dbScenesObject.scenesList;
              }
              this.dbScenesObject = dbScenesObject;
              this.scenesList = scenesList;
              this.compscenes = scenesList;
              // console.log('scene list',scenesList);
              // console.log('dbScenesObject list',dbScenesObject);
              // console.log('dbScenesObject list',this.script_created_at);
              //// console.log(scenesList);
              console.log('this is scenes list', scenesList)
              const isSameDate = (date1: Date, date2: Date): boolean => {
                return date1.getDate() === date2.getDate() &&
                       date1.getMonth() === date2.getMonth() &&
                       date1.getFullYear() === date2.getFullYear();
              };
              var savedAt = new Date(data.scenesList[0].updated_at);
              var tdy = new Date();
              if(isSameDate(savedAt,tdy)){
                this.lastSavedDat = "Today "
                this.lastSavedDat += this.datePipe.transform(data.scenesList[0].updated_at, "hh:mm:ss a");
              }else{
                const yesterday = new Date();
                yesterday.setDate(tdy.getDate() - 1); // Subtract one day to get yesterday
              
                // Check if the saved date is yesterday
                if (isSameDate(savedAt, yesterday)) {
                  this.lastSavedDat = "Yesterday "
                  this.lastSavedDat += this.datePipe.transform(data.scenesList[0].updated_at, "hh:mm:ss a");
                } else {
                  this.lastSavedDat = this.datePipe.transform(data.scenesList[0].updated_at, "dd-MM-yyyy hh:mm:ss a");
                  // console.log('The saved date is neither today nor yesterday.');
                }
              }
              this.editorContent = "";
              if (this.scenesList != undefined) {
                if (this.scenesList.length > 0) {
                  for (let [key, sceneObject] of Object.entries(scenesList)) {
                    if (sceneObject['htmlcontent'] != undefined) {
                      //// console.log("encrypted==>", sceneObject['encrypted']);
                      if (sceneObject['encrypted'] != undefined) {
                        this.editorContent += this.EncryptService.get(environment.wpsEncryptKey, sceneObject['htmlcontent']);
                      } else {
                        this.editorContent += sceneObject['htmlcontent'];
                      }
                      //  // console.log(this.editorContent);
                      //  this.editorContent = '<div class="divblottype_6" data-block="scenetitle" id="1b35f666-aecc-41a0-aad6-e72ea4986547e" data-scenetitle="1">Bigg Boss Season 4 - Week 1</div><div class="divblottype_0" data-block="slugline" id="1b35f666-aecc-41a0-aad6-e72ea487614e" data-slugline="1">INT. VIJAY TV SET - DAY</div><div class="divblottype_1" data-block="action" data-revision="Y" id="4ba7d2fe-311b-415c-8b08-815f43209b52">Introduction of all celebrities participating in the show <span class="with-highlight" id="el5f85bab008c336472a7e88da" data-color="#007ACC" style="color: rgb(0, 122, 204); cursor: pointer;">empty chairs</span></div><div class="divblottype_2" data-block="character" id="6f430772-25a8-4b05-a947-f01022b88439">KAMAL HAASAN</div><div class="divblottype_4" data-block="dialogue" id="a7d88723-44c3-4ae5-94f2-616a2b6eef0a">Welcome back to Bigg Boss - Season 4</div><div class="divblottype_1" data-block="action" id="9189b4ea-9257-4d82-b5c7-c9f6b9df5a81"><br></div><div class="divblottype_0" data-block="slugline" id="4ef6e268-a919-4272-9326-d1c3b435bb63" data-slugline="2">INT. VIJAY TV SET - AFTERNOON</div><div class="divblottype_1" data-block="action" id="4ba7d2fe-311b-415c-8b08-8fdghjjh52">2nd SL Introduction of all celebrities participating in the show</div><div class="divblottype_6" data-block="scenetitle" id="1bdfgr66-aecc-41a0-aad6-e72ea4986547e" data-scenetitle="2">Bigg Boss Season 4 - Week 2</div><div class="divblottype_0" data-block="slugline" id="1b387996-aecc-41a0-aad6-e72ea487614e" data-slugline="3">INT. VIJAY TV SET - NIGHT</div><div class="divblottype_1" data-block="action" id="4ba7d2fe-311b-415c-8b08-815f423efr552">Dance program of all celebrities participating in the show</div>';
                      //// console.log("Fetch scenes Editor Content==>", '0');
                    }
                  }
                } else {
                  var divID = uuid.v4();
                  //// console.log("Fetch scenes Editor Content==>", '1');

                  this.editorContent = '<div class="divblottype_6" id="' + divID + '" data-block="scenetitle" data-scenetitle="1"><br></div>';
                }

              } else {
                var divID = uuid.v4();
                //// console.log("Fetch scenes Editor Content==>", '2');

                this.editorContent = '<div class="divblottype_6" id="' + divID + '" data-block="scenetitle" data-scenetitle="1"><br></div>';
              }
              // // console.log("Fetch scenes Editor Content==>", this.editorContent);
              //// console.log(this.editorContent);
            } else {
              var divID = uuid.v4();
              //// console.log("Fetch scenes Editor Content==>", '3');

              this.editorContent = '<div class="divblottype_6" id="' + divID + '" data-block="scenetitle" data-scenetitle="1"><br></div>';
            }
          }
          //sample content to load and test
          //this.editorContent = '<div class="divblottype_6" data-block="scenetitle" id="1b35f666-aecc-41a0-aad6-e72ea4986547e" data-scenetitle="1">Bigg Boss Season 4 - Week 1</div><div class="divblottype_0" data-block="slugline" id="1b35f666-aecc-41a0-aad6-e72ea487614e" data-slugline="1">INT. VIJAY TV SET - DAY</div><div class="divblottype_1" data-block="action" data-revision="Y" id="4ba7d2fe-311b-415c-8b08-815f43209b52">Introduction of all celebrities participating in the show <span class="with-highlight" id="el5f85bab008c336472a7e88da" data-color="#007ACC" style="color: rgb(0, 122, 204); cursor: pointer;">empty chairs</span></div><div class="divblottype_2" data-block="character" id="6f430772-25a8-4b05-a947-f01022b88439">KAMAL HAASAN</div><div class="divblottype_4" data-block="dialogue" id="a7d88723-44c3-4ae5-94f2-616a2b6eef0a">Welcome back to Bigg Boss - Season 4</div><div class="divblottype_1" data-block="action" id="9189b4ea-9257-4d82-b5c7-c9f6b9df5a81"><br></div><div class="divblottype_0" data-block="slugline" id="4ef6e268-a919-4272-9326-d1c3b435bb63" data-slugline="2">INT. VIJAY TV SET - AFTERNOON</div><div class="divblottype_1" data-block="action" id="4ba7d2fe-311b-415c-8b08-8fdghjjh52">2nd SL Introduction of all celebrities participating in the show</div><div class="divblottype_6" data-block="scenetitle" id="1bdfgr66-aecc-41a0-aad6-e72ea4986547e" data-scenetitle="2">Bigg Boss Season 4 - Week 2</div><div class="divblottype_0" data-block="slugline" id="1b387996-aecc-41a0-aad6-e72ea487614e" data-slugline="3">INT. VIJAY TV SET - NIGHT</div><div class="divblottype_1" data-block="action" id="4ba7d2fe-311b-415c-8b08-815f423efr552">Dance program of all celebrities participating in the show</div>';
          this.loadEditor = true;
          this.moduleInnerLoading = false;


          let allCharacters = [];
          let allCharArry = [];

          for (let eachScChar of this.scenesList) {
            allCharacters.push(eachScChar.characters);
          }


          var TotalCharacters = [];
          for (let c = 0; c < allCharacters.length; c++) {
            for (let d = 0; d < allCharacters[c].length; d++) {
              var characterDataFound = TotalCharacters.find(e => e.character === allCharacters[c][d].character);
              if (!characterDataFound) {
                allCharArry.push(allCharacters[c][d]);
                TotalCharacters.push(allCharacters[c][d]);
              }
            }
          }

          this.charcter = allCharArry.sort((a, b) => a.castId - b.castId);    // SORTED CHARACTERS



          for (let eachScLocation of this.scenesList) {
            for (let element of eachScLocation.locations) {
              this.alllocationArry.push(element);
            }
          }

          this.sluglinelocations = this.alllocationArry.filter((v, i, a) => a.indexOf(v) === i);

          this.fdx_export_formatting();
        }
      );
    setTimeout(() => {

      console.log('editer content', this.editorContent);
    }, 1000);
  }
  updateUserChanged(userChangedContent: boolean) {
    //// console.log("updateUserChanged called");
    this.userChanged = userChangedContent;
  }

  saveScenes(scenesObject: any) {
    //// console.log("saveScenes function in editor comp");
    //// console.log(this.compscenes, scenesObject);

    this.compscenes.forEach((element, index) => {
      //// console.log("scenesList :", element.scene_body);
      //// console.log("scenesObject :", scenesObject[index].scene_body);

      element.scene_body.forEach((element_1, index_1) => {

        //// console.log(element_1.slugline_id,"=============",scenesObject[index].scene_body[index_1].slugline_id)
        if (element_1.slugline_id == scenesObject[index]?.scene_body[index_1]?.slugline_id) {
          Object.assign(scenesObject[index].scene_body[index_1], { slugline_locations: element_1.slugline_locations });
        }
        else {
          //// console.log("SLid doesnt match");
        }
      });

      //// console.log(scenesObject);

    });

    //   this.scenesList = scenesObject;
    const user = this.authService.userValue;
    let projectId = this.project_id;
    let documentId = this.document_id;
    let script_created_at = this.script_created_at;
    let businessId = user.id;
    var date = new Date();
    let createdDate = this.datePipe.transform(date, "yyyy-MM-dd");
    this.moduleInnerLoading = true;

    if (script_created_at == "" || script_created_at == undefined) {
      this.projectService.insertScripts(projectId, documentId, createdDate, scenesObject)
        .subscribe(
          data => {
            //// console.log(data);
            if (data.success == true) {
              this.userChanged = false;
              this.script_created_at = data.createdDate;//Assign document script created date
              this.toastr.success(data.message, 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
            }
            this.moduleInnerLoading = false;
            this.fetchScenes();
          }
        );
    } else {
      this.projectService.updateScripts(projectId, documentId, scenesObject)
        .subscribe(
          data => {
            //// console.log(data);
            if (data.success == true) {
              this.userChanged = false;
              this.toastr.success(data.message, 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
            }
            this.moduleInnerLoading = false;
            this.fetchScenes();
          }
        );
    }
    this.scenesList = scenesObject;//After saving assign the object to the variable - breakdown reset issue
  }

  openrevision(contentId: any, sluglineId: any, sceneId: any, currentElementHTML: string) {
    const selection = this.editorComponentInstance.editorInstance.quillEditor.getSelection();

    //// console.log("openrevision popup in editor component===>" + contentId);
    let projectId = this.project_id;
    let documentId = this.document_id;
    let screenplayId = this.script_created_at;
    let selectedRevisionId;
    if (this.popupOpened) {
      return;
    }
    this.popupOpened = true;
    if (this.scenesList != undefined) {
      for (let [key, sceneObject] of Object.entries(this.scenesList)) {
        if (sceneObject['scene_id'] == sceneId) {
          //// console.log("rev scene id matched");
          for (let [keySlugline, sluglineObject] of Object.entries(sceneObject['scene_body'])) {
            if (sluglineObject['slugline_id'] == sluglineId) {
              //// console.log("rev slugline id matched");
              for (let [keyDiv, sluglineBodyObject] of Object.entries(sluglineObject['slugline_body'])) {
                if (sluglineBodyObject['div_id'] == contentId) {
                  //// console.log("rev div id matched");
                  selectedRevisionId = sluglineBodyObject['revision'];
                  break;
                }
              }
              break;
            }
          }
          break;
        }
      }
    }
    //// console.log("divId==>", contentId, "<==parentSluglineId==>", sluglineId, "<==parentSceneId==>", sceneId, currentElementHTML, "<==selectedRevisionId==>", selectedRevisionId);
    const revmodal = this.modalService.open(RevisionModalComponent, { ariaLabelledBy: 'modal-basic-title', centered: true });
    revmodal.componentInstance.divId = contentId;
    revmodal.componentInstance.sluglineId = sluglineId;
    revmodal.componentInstance.projectId = projectId;
    revmodal.componentInstance.documentId = documentId;
    revmodal.componentInstance.screenplayId = screenplayId;
    revmodal.componentInstance.currentElementHTML = currentElementHTML;
    revmodal.componentInstance.selectedRevisionId = selectedRevisionId;
    revmodal.componentInstance.cursorSelection = selection;
    revmodal.result.then((result) => {
      // StoryeditorComponent.setCursorPosition(this.editorComponentInstance.editorInstance.quillEditor, selection);
      // document.querySelector('#'+contentId).scrollIntoView();



      //// console.log(result, result.divId, result.selectedContent);
      //result.selectedRevision
      selection.index += result.selectedContent.length - currentElementHTML.length; // update the selection index if the content is changed
      this.popupOpened = false;

      //// console.log("before updating revision content in json - while close popup", this.scenesList, sceneId, sluglineId, contentId);
      //To get latest content editor - when closing popup
      this.editorComponentInstance.generateJsonObject(this.editorComponentInstance.editorInstance.quillEditor, this.EncryptService);

      //// console.log("before generating==>", this.scenesList);
      //To get latest content editor - when closing popup
      this.scenesList = this.editorComponentInstance.generatedSceneJsonObject;
      //// console.log("after generating==>", this.scenesList);


      if (this.scenesList != undefined) {
        for (let [key, sceneObject] of Object.entries(this.scenesList)) {
          if (sceneObject['scene_id'] == sceneId) {
            //// console.log("scene id matched");
            if (sceneObject['encrypted'] != undefined) {
              sceneObject['encrypted'] = "Y";
              sceneObject['htmlcontent'] = this.EncryptService.set(environment.wpsEncryptKey, this.replaceSceneHtmlContent(this.EncryptService.get(environment.wpsEncryptKey, sceneObject['htmlcontent']), result.divId, result.selectedContent, result.action));
            } else {
              sceneObject['htmlcontent'] = this.replaceSceneHtmlContent(sceneObject['htmlcontent'], result.divId, result.selectedContent, result.action);
            }
            for (let [keySlugline, sluglineObject] of Object.entries(sceneObject['scene_body'])) {
              if (sluglineObject['slugline_id'] == sluglineId) {
                //// console.log("slugline id matched");
                if (sceneObject['encrypted'] != undefined) {
                  sceneObject['encrypted'] = "Y";
                  sluglineObject['slugline_htmlcontent'] = this.EncryptService.set(environment.wpsEncryptKey, this.replaceSceneHtmlContent(this.EncryptService.get(environment.wpsEncryptKey, sluglineObject['slugline_htmlcontent']), result.divId, result.selectedContent, result.action));
                } else {
                  sluglineObject['slugline_htmlcontent'] = this.replaceSceneHtmlContent(sluglineObject['slugline_htmlcontent'], result.divId, result.selectedContent, result.action);
                }
                sluglineObject["slugline_breakdown_htmlcontent"] = sluglineObject['slugline_htmlcontent'];
                sluglineObject["slugline_shotdivisions_htmlcontent"] = sluglineObject['slugline_htmlcontent'];
                this.updateScriptToNonscript(this.project_id, this.document_id, sceneId, sluglineObject["slugline_id"]);
                sluglineObject["shotdivisions_reset"] = "Y";
                if (sluglineObject["slugline_elements"].length > 0 || sluglineObject["slugline_elements_data"].length > 0) {
                  sluglineObject["breakdown_reset"] = "Y";
                  sluglineObject["slugline_elements"] = [];
                  sluglineObject["slugline_elements_data"] = [];
                }
                for (let [keyDiv, sluglineBodyObject] of Object.entries(sluglineObject['slugline_body'])) {
                  if (sluglineBodyObject['div_id'] == contentId) {
                    //// console.log("div id matched");
                    sluglineBodyObject['revision'] = result.selectedRevisionId;
                    sluglineBodyObject['content']['en'] = result.selectedContent;
                    break;
                  }
                }
                break;
              }
            }
            break;
          }
        }
      }

      //// console.log("After updating revision content in json", this.scenesList);

      //// console.log("Content", this.editorContent);

      var editorFullHTML = "";
      for (let [key, sceneObject] of Object.entries(this.scenesList)) {
        if (sceneObject['htmlcontent'] != undefined) {
          //// console.log("encrypted==>", sceneObject['encrypted']);
          if (sceneObject['encrypted'] != undefined) {
            editorFullHTML += this.EncryptService.get(environment.wpsEncryptKey, sceneObject['htmlcontent']);
          } else {
            editorFullHTML += sceneObject['htmlcontent'];
          }
        }
      }

      //this.editorContent = editorFullHTML;
      //this.editorComponentInstance.editorInstance.quillEditor.setContents([]);
      //this.editorComponentInstance.editorInstance.quillEditor.clipboard.dangerouslyPasteHTML(0, editorFullHTML);
      // return false;
      //To update revised content in editor
      this.editorComponentInstance.editorInstance.quillEditor.container.firstChild.innerHTML = editorFullHTML;

      // SET CURSOR POSITION TO CURRENT SELECTION & SCROLL TO CURRENT ID      
      this.setCursorPosition(selection, contentId);


      //this.editorComponentInstance.editorContent = editorFullHTML;
      //// console.log("After replace revision content", editorFullHTML);
      //this.userChanged = true;
      this.saveScenes(this.scenesList);//save changed content to DB

    }, (reason) => {
      this.popupOpened = false;
      this.setCursorPosition(selection, contentId);
      //// console.log('Err!', reason);
    });
  }

  setCursorPosition(selection, contentId) {
    setTimeout(x => {
      this.editorComponentInstance.editorInstance.quillEditor.setSelection(selection);
      $("#" + contentId)[0].scrollIntoView({
        behavior: "instant", // or "auto" or "instant"
        block: "center" // or "end"
      });
    }, 100);
  }
  replaceSceneHtmlContent(htmlcontent, replaceHtmlDivId, replaceHtml, addRevision) {
    var parentObject = this;
    // return false;
    var el = document.createElement('div');
    el.innerHTML = htmlcontent;
    el.querySelectorAll('div').forEach(function (item, index) {
      if (item.id == replaceHtmlDivId) {
        if (addRevision == "updateRevision") {
          item.setAttribute("data-revision", "Y");//to insert data-attribute for new revision
        }
        item.innerHTML = replaceHtml;
      }
    });
    return el.innerHTML;
  }


  /** Updating the shotdivisions script to non-script while editing the script */
  updateScriptToNonscript(project_id, document_id, scene_id, slugline_id) {
    this.shotdivisionsService.updateScriptToNonscript(project_id, document_id, scene_id, slugline_id)
      .subscribe(data => {
        // console.log("updateScriptToNonscript: ", data);
      });
  }

  ngAfterViewInit() {
    //// console.log("ngAfterViewInit called");
    var parentObject = this;
    $(document).on("click.revisionevent", '#screenPlayEditorDiv div.divblottype_1, #screenPlayEditorDiv div.divblottype_4', function () {
      var currentElementId = $(this).attr('id');
      var currentElementHTML = $(this).html();
      var parentSluglineId = $(this).prevAll(".divblottype_0").first().attr('id');
      var parentSceneId = $(this).prevAll(".divblottype_6").first().attr('id');
      //// console.log("divId==>", currentElementId, "<==parentSluglineId==>", parentSluglineId, "<==parentSceneId==>", parentSceneId, currentElementHTML);
      parentObject.openrevision(currentElementId, parentSluglineId, parentSceneId, currentElementHTML);
    });
    // // console.log("Printing parent linking event")
  }

  ngAfterViewChecked() {
    if (!this.firstFileImport) {
      // // console.log("firstFileImport", this.firstFileImport);
      StoryeditorComponent.checkScriptFormat(this.editorComponentInstance.editorInstance.quillEditor, 'onSelectionChange', true);
      this.firstFileImport = true;
    }
  }
  ngOnDestroy() {
    //// console.log("ngOnDestroy called");
    $(document).off('click.revisionevent', '#screenPlayEditorDiv div.divblottype_1, #screenPlayEditorDiv div.divblottype_4');
  }

  fileImportSelected(anyObject: any,type : boolean) {
    this.moduleInnerLoading = true;
  }
  checkKeyPresenceInArray(arrData, key) {
    return arrData.some(obj => Object.keys(obj).includes(key));
  }

  isNullOrUndefined(value) {
    return (value == null || value == undefined || value == "");
  }
  getSluglineImportText(element) {
    let sluglineImportText = "";
    if (typeof element.Text[0] == "string") {
      return element.Text[0];
    }
    else if (typeof element.Text[0] == "object" && Object.keys(element.Text).length > 0) { //revisionID processing
      element.Text.filter((item) => {
        if (!this.isNullOrUndefined(item?._))
          return sluglineImportText += item?._;
      });
      return sluglineImportText;
    }
    else {
      return element.Text[0];
    }
  }
  stopLoding = async ()=> {
    this.moduleInnerLoading = false;
  }
  BindImportData = async (GetImportData, type) => {
    console.log("Printig test", ".heroin entry".slice(1))
    // return
    // .fdx upload 
    if (type == "0") {
      this.moduleInnerLoading = true;

      console.log('document import sample', GetImportData);
      var importData = GetImportData.FinalDraft.Content[0].Paragraph;
      this.BindImport = ''
      var withScene = true;
      var elementNumbering = 1;
      importData.forEach((element, index) => {
        var data = [];
        data.push(element);
        // console.log("Printing element via uplod document",data)
        var divID = uuid.v4();
        // let checkKeyPresenceInArray = key => arrrdata.some(obj => Object.keys(obj).includes(key));
        // var isKeyPresent = this.checkKeyPresenceInArray(data, 'Text');
        if (Object.keys(data[0]).includes("Text")) {
          let curText = this.getSluglineImportText(element);
          if (elementNumbering == 1 && withScene == true && element.$.Type != "Scene Group") {
            // alert(element.$.Type);
            this.BindImport += '<div class="divblottype_6" data-block="scenetitle" id="ST_' + uuid.v4() + '" data-scenetitle="1">Scene Heading 1</div>'
            withScene = false;
          }
          if (element.$.Type == "Scene Heading") {
            this.BindImport += '<div class="divblottype_0" data-block="slugline" id="SL_' + index + '_' + divID + '" data-sceneslugnumber="1.' + element.$.Number + '" data-slugline="' + element.$.Number + '">' + curText + '</div>';
          } else if (element.$.Type == "Scene Group") {
            this.BindImport += '<div class="divblottype_6" id="SC_' + divID + '" data-block="scenetitle" data-scenetitle="' + element.$.Number + '">' + curText + '<br></div>'
          }
          else if (element.$.Type == "Action") {
            this.BindImport += '<div class="divblottype_1" data-block="action" id="A_' + index + '_' + divID + '">' + curText + '</div>';
          }
          else if (element.$.Type == "Character") {
            this.BindImport += '<div class="divblottype_2" data-block="character" id="C_' + index + '_' + divID + '">' + curText + '</div>';
          }
          else if (element.$.Type == "Dialogue") {
            this.BindImport += '<div class="divblottype_4" data-block="dialogue" id="D_' + index + '_' + divID + '">' + curText + '</div>';
          }
          else if (element.$.Type == "Synopsis") {
            this.BindImport += '<div class="divblottype_8" data-block="synopsis" id="D_' + index + '_' + divID + '">' + curText + '</div>';
          }
          else if (element.$.Type == "Note") {
            this.BindImport += '<div class="divblottype_7" data-block="note" id="D_' + index + '_' + divID + '">' + curText + '</div>';
          }
          else if (element.$.Type == "Parenthetical") {
            // this.BindImport += '<div class="divblottype_7" data-block="note" id="D_' + index + '_' + divID + '">' + curText + '</div>';
            this.BindImport += '<div class="divblottype_3" id="P_' + index + '_' + divID + '" data-block="Parenthetical">' + curText + '</div>';
          }
          else if (element.$.Type == "Transition") {
            // this.BindImport += '<div class="divblottype_7" data-block="note" id="D_' + index + '_' + divID + '">' + curText + '</div>';
            this.BindImport += '<div class="divblottype_5" id="T_' + index + '_' + divID + '" data-block="transition">' + curText + '</div>';
          }
        }
        elementNumbering = elementNumbering + 1;
      });
      this.editorContent = this.BindImport;
      setTimeout(() => { //to display the slugline numbers from the imported file     
        this.firstFileImport = false;
        this.moduleInnerLoading = false;
      }, 100);
    }
    // .txt file upload
    else if (type == "1") {
      console.log('document import sample', GetImportData);
      this.BindImport = '';
      var settingContrent = [];
      var previous_type;
      var startPoint_global = false;
      for (var i = 0; i < GetImportData.length; i++) {
        let startPoint_ = GetImportData[i].match("\r");
        let startPoint = GetImportData[i].startsWith("INT");
        if(!startPoint_global && (GetImportData[i].startsWith("INT") || GetImportData[i].startsWith("EXT") || GetImportData[i].startsWith("EST") || GetImportData[i].startsWith("INT./EXT") || GetImportData[i].startsWith("INT/EXT") || GetImportData[i].startsWith("I/E")) && GetImportData[i] != ""){
          startPoint_global = true;
        }
        var obj = {
          content: "",
          type: ""
        }
        var charecter_count = await this.numberOfTabs(GetImportData[i]);
        if (!startPoint_ && startPoint_global) {
          if ((GetImportData[i].startsWith("INT") || GetImportData[i].startsWith("EXT") || GetImportData[i].startsWith("EST") || GetImportData[i].startsWith("INT./EXT") || GetImportData[i].startsWith("INT/EXT") || GetImportData[i].startsWith("I/E")) && GetImportData[i] != "") {
            //* Dot removel place in fountain format
            if (GetImportData[i].startsWith(".")) {
              GetImportData[i] = GetImportData[i].substring(1);
            }
            // return
            // var charecter_count = await this.numberOfTabs(GetImportData[i]);
            // console.log("Counting the name",charecter_count)
            // if (charecter_count == 16) {
            //   obj.content = GetImportData[i];
            //   obj.type = "Character";
            //   previous_type = "Character";

            //   settingContrent.push(obj)
            // }else if(GetImportData[i].includes("CUT TO:")){
            //   obj.content = GetImportData[i];
            //   obj.type = "Transition";
            //   settingContrent.push(obj)
            // }
            // else {
            // }
            obj.content = GetImportData[i];
            obj.type = "Scene";
            previous_type = "Scene";
            settingContrent.push(obj)
            // console.log("Priting charecter", GetImportData[i])
          } else if (charecter_count == 16) {
            obj.content = GetImportData[i];
            obj.type = "Character";
            previous_type = "Character";

            settingContrent.push(obj)
          } else if (GetImportData[i].includes("CUT TO:")) {
            obj.content = GetImportData[i];
            obj.type = "Transition";
            settingContrent.push(obj)
          } else if (GetImportData[i].trim().startsWith("(")) {
            console.log("Pinning data",GetImportData[i])
            obj.content = GetImportData[i];
            obj.type = "Parenthetical";
            settingContrent.push(obj)
          } else if ((previous_type == "Character" || previous_type == "Dialogue" || previous_type == "Parenthetical") && GetImportData[i] != "" && charecter_count == 4) {
            obj.content = GetImportData[i];
            obj.type = "Dialogue";
            previous_type = "Dialogue";
            settingContrent.push(obj)
            // console.log("Priniting charecter", charecter_count)
            // console.log("Priniting charecter", GetImportData[i])
          } else if (GetImportData[i] != "") {
            obj.content = GetImportData[i];
            obj.type = "Action";
            previous_type = "Action";
            settingContrent.push(obj)

          }
        }

      }
      console.log("final content", settingContrent)
      var sceneHEading = true;
      settingContrent.map((data, index) => {
        var divID = uuid.v4();
        if (sceneHEading) {
          this.BindImport += '<div class="divblottype_6" id="SC_' + divID + '" data-block="scenetitle" data-scenetitle="">' + "Scene Heading" + '<br></div>';
          sceneHEading = false;

        }
        if (data.type == "Scene") {
          this.BindImport += '<div class="divblottype_0" data-block="slugline" id="SL_' + index + '_' + divID + '" data-sceneslugnumber="" data-slugline="">' + data.content + '</div>';
        }
        else if (data.type == "Action") {
          this.BindImport += '<div class="divblottype_1" data-block="action" id="A_' + index + '_' + divID + '">' + data.content + '</div>';
        }
        else if (data.type == "Character") {
          this.BindImport += '<div class="divblottype_2" data-block="character" id="C_' + index + '_' + divID + '">' + data.content + '</div>';
        }
        else if (data.type == "Dialogue") {
          this.BindImport += '<div class="divblottype_4" data-block="dialogue" id="D_' + index + '_' + divID + '">' + data.content + '</div>';
        } 
        else if (data.type == "Transition") {
          // this.BindImport += '<div class="divblottype_4" data-block="dialogue" id="D_' + index + '_' + divID + '">' + data.content + '</div>';
          this.BindImport += '<div class="divblottype_5" id="T_' + index + '_' + divID + '" data-block="transition">' + data.content + '</div>';

        }
        else if (data.type == "Parenthetical") {
          // this.BindImport += '<div class="divblottype_4" data-block="dialogue" id="D_' + index + '_' + divID + '">' + data.content + '</div>';
          this.BindImport += '<div class="divblottype_3" id="P_' + index + '_' + divID + '" data-block="Parenthetical">' + data.content + '</div>';

        }
      })
      this.editorContent = this.BindImport;
      setTimeout(() => { //to display the slugline numbers from the imported file     
        this.firstFileImport = false;
        this.moduleInnerLoading = false;
      }, 100);
    }
  }
  numberOfTabs(text) {
    var count = 0;
    var checkSpaceCharacter = true;
    for (let i = 0; i < text.length; i++) {
      const el = text[i];
      if (el === ' ' && checkSpaceCharacter) {
        count++;
        continue;
      }
      checkSpaceCharacter = false
    };
    return count;
  }
  /* 
  downloadPdf() {
    var data = document.getElementById('contentToConvert');  
    html2canvas(data).then(canvas => {  
      // Few necessary setting options  
      var imgWidth = 208;   
      var pageHeight = 295;    
      var imgHeight = canvas.height * imgWidth / canvas.width;  
      var heightLeft = imgHeight;  
  
      const contentDataURL = canvas.toDataURL('image/png')  
      let pdf = new jspdf('p', 'mm', 'a4'); // A4 size page of PDF  
      var position = 0;  
      pdf.addImage(contentDataURL, 'PNG', 0, position, imgWidth, imgHeight)  
      pdf.save('MYPdf.pdf'); // Generated PDF   
    });  
  } */


  removeHeaderDiv(slugline_breakdown_htmlcontent) {
    var parentObject = this;
    // // console.log("Printing slugine",parentObject)
    // return false;
    //Removing Header div from html content
    var el = document.createElement('div');
    el.innerHTML = slugline_breakdown_htmlcontent
    // console.log("Priting el element",el)
    // // console.log("Printing Print Script",el.querySelectorAll('div'))
    var removedHeaderHtml = '';
    // return false;
    // el.innerHTML = this.EncryptService.get(environment.wpsEncryptKey, slugline_breakdown_htmlcontent);
    var html = '<div _ngcontent-ucs-c365="" class="view-page-break hidden-xs with-long-margin ng-star-inserted"><p _ngcontent-ucs-c365="" style="page-break-after: always;"></p></div>'
    el.querySelectorAll('div').forEach(function (item, index) {
      if (item.className == "divblottype_0" || item.className == "divblottype_9") {
        // console.log("Printing item",item.outerHTML)
        item.style.pageBreakAfter = 'auto';
        removedHeaderHtml += item.outerHTML;
        removedHeaderHtml += html;
        // item.parentNode.removeChild(item);
      } else {
        removedHeaderHtml += item.outerHTML;
        removedHeaderHtml += html;
      }
      // } else if (item.className == "divblottype_7") {
      //   parentObject.removedHeaderHtml = item.outerHTML;
      //   item.parentNode.removeChild(item);
      // } else if (item.className == "divblottype_8") {
      //   parentObject.removedHeaderHtml = item.outerHTML;
      //   item.parentNode.removeChild(item);
      // }
    });

    // for(var i=0; i<el.querySelectorAll('div').length-1; i++){
    //   // console.log("Printing forLoop",el.querySelectorAll('div')[i])
    // }
    //// console.log(parentObject.removedHeaderHtml);
    // console.log("Printing final output",removedHeaderHtml)
    return el.innerHTML;
    //Removing Header div from html content
  }

  // @ViewChild('ql-editor') content : ElementRef;

  // PRINTING SCRIPT
  // tableConfig:TableConfig[] = [
  //   {css}
  // ]

  printToPdf(name) {

    StoryeditorComponent.pdf();
  }

  printToCart(printSectionId: string, projectName) {
    // window.print();
    // // console.log("Printing element reference",this.content)
    // return false;
    /* let innerContents = document.getElementById(printSectionId).innerHTML;
    var str = "Name, Price\nApple, 2\nOrange, 3";
    var uri = 'data:text/pdf;charset=utf-8,' + innerContents;

    var downloadLink = document.createElement("a");
    downloadLink.href = uri;
    downloadLink.download = "scriptDownloaded.pdf";

    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink); */

    // var contents1 = document.getElementsByClassName('ql-editor')[0];
    // var contents = document.getElementById('pdfTesting');
    // // console.log("Printing contents",contents1)
    // StoryeditorComponent.pdf();
    // var contentsFinal = '<div class="ql-editor">'+contents+'</div>';
    // const pdf = new jsPDF();
    // // pdf.table()
    // // // console.log("Printig test",contentsFinal)
    // // pdf.setCharSpace(1)
    // pdf.html(contents1,{
    //   callback:(pdf) =>{
    //     // console.log("Pritning pdf",pdf)
    //     pdf.save("Demo.pdf");
    //   }
    // }  )
    // window.print();
    // return false;
    // // console.log("Printing id",document.getElementsByClassName('ql-editor')[0].innerHTML)
    let innerContents1 = document.getElementsByClassName('ql-editor')[0].innerHTML;
    var innerContents = '<div class="ql-editor">' + innerContents1 + '</div>';
    // console.log("Printing testing value",document.getElementsByClassName('ql-editor')[0])
    // console.log("Printing html value",innerContents1)


    // let innerContents = document.getElementById(printSectionId).innerHTML;
    // // console.log("Without testing",innerContents)
    // return false;

    // this.removeHeaderDiv(innerContents1)


    // popupWinindow = window.open('', '_blank', 'width=600,height=700,scrollbars=no,menubar=no,toolbar=no,location=no,status=no,titlebar=no');

    // var tab = document.getElementById(printSectionId);
    // var win = window.open('', '', 'height=700,width=700');
    // win.document.write(tab.outerHTML);
    // win.document.close();
    // win.print();
    // return false;

    // window.print();
    // return false;
    let popupWindow
    // alert();
    // popupWindow = window.open('','https://www.google.cm', 'height=700,width=900');

    // return false;
    popupWindow = window.open('', '_blank', 'height=700,width=900');

    // popupWindow.top.document.title('arabictitle.pdf');
    // popupWindow.document.title('sanceShow.pdf');
    // alert(innerContents)
    // console.log("Printing statement",innerContents)
    popupWindow.document.open();



    popupWindow.document.write('<!DOCTYPE html><html><head><title class="title_color">' + projectName + '</title><link rel="stylesheet" href="node_modules/bootstrap/dist/css/bootstrap.css"><link rel="stylesheet" type="text/css" href="src/assets/css/print.css" /></head><body onload="window.print()">' + innerContents + '</html>');

    popupWindow.document.write(`<style>
      .screenplayDiv {
        background-color: #f7f7f7;
      }
      .title_color{
        font-size: 15px;
        float: right;
      }
      body{
        padding : 10px;
      }
      .screenplayContentDiv {
        padding-top: 48px !important;
        padding-bottom: 96px !important;
        width:823px;
        background-color: #FFFFFF;
        position: relative;
      }
      .editorDiv {
        width: 100%; margin-left: 96px
      }
      .ql-editor {
        min-height: 820px;
        overflow: initial!important;
        font-size: 12.5pt;
        line-height: 1.8;
        margin-left: auto;
        margin-right: auto;
       
        width: 85%;
      }
      #toolbar {
        /* left: 171px; */
        position: fixed;
        /* z-index: 1; */
        z-index: 87;
        border: none !important;
        /* width: 61%; */
        width: 55%;
        background-color: #ffffff;
        /* padding: 10px 18px 0px 18px; */
        /* top: 90px; */
        top: 148px;
        box-shadow: 0px 0px 5px #DDD;
      }
      
      .ql-container.ql-snow {
        border-color: #eee;
        background: #FFFFFF;
        border: 0px;
        width: 596px;
      }
      .ql-editor .divblottype_0::after {
        left: 100%;
        top: 0;
        text-align: left;
      }
      .ql-editor .divblottype_0::before {
        right: 100%;
        text-align: left;
      }
      .ql-editor .divblottype_0::before, .ql-editor .divblottype_0::after {
        width: calc(16px*2.5);
        content: attr(data-sceneslugnumber);
        position: absolute;
        font-size: 16px;

      }
      .ql-editor .divblottype_0, .ql-editor .divblottype_1, .ql-editor .divblottype_2, .ql-editor .divblottype_6, .ql-editor .divblottype_7, .ql-editor .divblottype_8, .ql-editor .divblottype_9, .ql-editor .divblottype_10 {
        margin-top: 16px;
      }
      .ql-editor .divblottype_0, .ql-editor .divblottype_6 {
        margin-top: 32px;
      }
      .ql-editor .divblottype_0, .ql-editor .divblottype_2, .ql-editor .divblottype_5, .ql-editor .divblottype_6 {
        text-transform: uppercase;
      }
      .ql-editor .divblottype_0, .ql-editor .divblottype_1, .ql-editor .divblottype_2, .ql-editor .divblottype_3, .ql-editor .divblottype_4, .ql-editor .divblottype_5 .ql-editor .divblottype_6, .ql-editor .divblottype_7, .ql-editor .divblottype_8, .ql-editor .divblottype_9, .ql-editor .divblottype_10 {
        white-space: pre-wrap;
      }
      .ql-editor .divblottype_0 {
        font-weight: 600;
      }
      .ql-editor .divblottype_6::after {
        left: 100%;
        top: 0;
        text-align: left;
      }
      .ql-editor .divblottype_6::before {
        right: 100%;
        text-align: left;
      }
      .ql-editor .divblottype_6::before, .ql-editor .divblottype_6::after {
        width: calc(16px*4);
        content: "SC " attr(data-scenetitle);
        position: absolute;
      }
      .ql-editor .divblottype_6 {
        font-weight: 600;
        text-transform: uppercase;
      }
      .ql-editor .divblottype_7 {
        font-style: italic;
        margin-top: 32px;
        margin-bottom: 16px;
      }
      .ql-editor .divblottype_8 {
        margin-top: 32px;
        margin-bottom: 16px;
      }
      .ql-editor .divblottype_8::after {
        left: 100%;
        top: 0;
        text-align: left;
      }
      .ql-editor .divblottype_8::before {
        right: 100%;
        text-align: left;
      }
      .ql-editor .divblottype_8::before, .ql-editor .divblottype_8::after {
        width: calc(16px*4);
        content: "SY";
        position: absolute;
      }
      .ql-editor .divblottype_2 {
        max-width: 67.23%;
        margin-left: 31.05%;
      }
      .ql-editor .divblottype_3 {
        max-width: 42.66%;
        margin-left: 22.86%;
      }
      .ql-editor .divblottype_4 {
        max-width: 59.04%;
        margin-left: 14.67%;
      }
      .ql-editor .divblottype_3:before {
        content: '(';
      }
      .ql-editor .divblottype_3:after {
        content: ')';
      }
      .ql-editor .divblottype_5 {
        text-align: right;
      }
      .ql-editor>div {
        padding-left: 5px;
        padding-right: 5px;
        border-radius: 4px;
        font-family: Courier, monospace;
        word-wrap: break-word;
        word-break: break-word;
        color: #000;
        line-height: 1;
        -webkit-user-select: text;
        position: relative;
      }
      
      .lightDotClass{
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background-color: #d4d4d4;
        box-shadow: 15px 0px 0px #d4d4d4, 30px 0px 0px 0px #d4d4d4;
      }
      
      .darkDotClass{
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background-color: #8e8e8e;
        box-shadow: 15px 0px 0px #8e8e8e, 30px 0px 0px 0px #8e8e8e;
      }
      
      /*.ql-editor .divblottype_1, .ql-editor .divblottype_4 {
        pointer-events:none;
      }*/
      .ql-editor .with-highlight {
        cursor: pointer;
        font-weight: bold;
      }
      #screenPlayEditorDiv .ql-editor .divblottype_1, #screenPlayEditorDiv .ql-editor .divblottype_4 {
        pointer-events:none;
      }
      #screenPlayEditorDiv .ql-editor .divblottype_1::after, #screenPlayEditorDiv .ql-editor .divblottype_4::after {
        content: ' ';
        background-image: url("../assets/images/dots-gray.png");
        position: absolute;
        margin: -10px 20px 0px 10px;
        padding: 5px 10px 4px 20px;
        /*opacity: 0.1;*/
        cursor: pointer;
        pointer-events:auto;
      }
      #screenPlayEditorDiv .ql-editor .divblottype_1:hover::after, #screenPlayEditorDiv .ql-editor .divblottype_4:hover::after {
        content: ' ';
        background-image: url("../assets/images/dots-black.png");
        position: absolute;
        margin: -10px 20px 0px 10px;
        padding: 5px 10px 4px 20px;
        /*opacity: 0.1;*/
        cursor: pointer;
        pointer-events:auto;
      }
      #screenPlayEditorDiv .ql-editor .divblottype_1[data-revision="Y"]::after, #screenPlayEditorDiv .ql-editor .divblottype_4[data-revision="Y"]::after {
        content: ' ';
        background-image: url("../assets/images/dots-light-green.png");
        position: absolute;
        margin: -10px 20px 0px 10px;
        padding: 5px 10px 4px 20px;
        /*opacity: 0.5;*/
        cursor: pointer;
        pointer-events:auto;
      }
      #screenPlayEditorDiv .ql-editor .divblottype_1[data-revision="Y"]:hover::after, #screenPlayEditorDiv .ql-editor .divblottype_4[data-revision="Y"]:hover::after {
        content: ' ';
        background-image: url("../assets/images/dots-green.png");
        position: absolute;
        margin: -10px 20px 0px 10px;
        padding: 5px 10px 4px 20px;
        /*opacity: 0.5;*/
        cursor: pointer;
        pointer-events:auto;
      }

      
      @page {
        size: auto;
        margin-top: 105px;
        margin-bottom: 97px;

        
    }

  //   @print {
  //     @page :footer {
  //         display: none
  //     }
   
  //     @page :header {
  //         display: none
  //     }
  // }
    </style>`);

    popupWindow.document.write(`<script>addEventListener('beforeprint', (event) => { 
      //alert('Enter at the beforeprint');
      // console.log("Printing Event output",event);
    });</script>`)
    // addEventListener('afterprint', (event) => { });


    popupWindow.document.close();
  }


  //downloading script

  lineno: any[] = [];
  linelength: number;
  lines: number;
  rounding_value: number;
  roundval: number;
  linescountroundvalue: number;
  linessum: number;
  linedena: number;
  charcter: any[] = [];
  sluglinelocations: any[] = [];
  sluglineTimesOfDay: any[] = [];
  fdx_format: any;

  calculateNumberOfLines(obj) {
    this.lineno = [];  // emptying ines array
    for (var k = 0; k < obj.length; k++) {

      let Divid = obj[k].div_id;
      this.lineno.push({ id: Divid, content: obj[k].content.en });
      // // console.log(this.lineno[k])
    }

    //var count = 0;
    this.linelength = this.lineno.length;
    this.lines = 0;

    for (var j = 0; j < this.linelength; j++) {
      //  // console.log(document.getElementById(this.lineno[j].id).offsetHeight);
      if (document.getElementById(this.lineno[j].id) !== null) {
        var c = document.getElementById(this.lineno[j].id).offsetHeight;

        this.lineno[j].lengths = c;
        this.lines = this.lines + c;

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
    // // console.log(this.lines);    
    var value = 0;
    value = this.lines / 7;
    // // console.log("rounding"+ Math.ceil(value));
    this.rounding_value = Math.ceil(value);
    this.roundval = 0;

    this.roundval = this.rounding_value / 8;
    // // console.log("roundval:- "+ Math.round(this.roundval));
    this.linescountroundvalue = Math.round(this.roundval);
    this.linessum = 0;
    const sum = this.linescountroundvalue * 8;
    this.linessum = this.rounding_value - sum;
    this.linedena = 8;

    return (this.linessum + '/' + this.linedena);
    // console.log('line numbering using line no',this.linescountroundvalue +'-'+this.linessum+'/'+this.linedena);
    // console.log('testing');
  }


  findSluglineCharcter(obj) {
    for (var k = 0; k < obj.length; k++) {
      this.charcter.push(obj[k]);
    }
    this.charcter = this.charcter.filter((v, i, a) => a.indexOf(v) === i);
    //// console.log(this.charcter);
  }


  findSluglineLocations(obj) {
    for (var k = 0; k < obj.length; k++) {
      this.sluglinelocations.push(obj[k]);
    }
    this.sluglinelocations = this.sluglinelocations.filter((v, i, a) => a.indexOf(v) === i);
    //// console.log(this.sluglinelocations);
  }


  fdx_export_formatting() {

    let scenelist = this.compscenes;
    let count = scenelist.length;

    var data = '<?xml version="1.0" encoding="UTF-8"?><FinalDraft DocumentType="Script" Template="No" Version="1">\n';
    data += '<Content>\n';

    for (let [key, sceneObject] of Object.entries(scenelist)) {

      // console.log("Printing sceneObjects",sceneObject)

      data += '<Paragraph Type="Scene Group" Number="' + sceneObject['scene_heading']['numbering'] + '">\n';
      data += '<SceneProperties Length="48" Page="1" Title=""/>\n';
      data += '<Text>' + sceneObject['scene_heading']['content']['en'] + '</Text>\n';
      data += '</Paragraph>\n';



      for (let [keyDiv, sluglineHeadObject] of Object.entries(sceneObject['scene_body'])) {
        // console.log("printing slugline contents",sluglineHeadObject)
        if (sluglineHeadObject['slugline_id'] == '') {
          sceneObject['scene_body'] = [];
          return;
        }

        let slugline_length = this.calculateNumberOfLines(sluglineHeadObject['slugline_body']);

        let slugline_numbering = sluglineHeadObject['slugline_heading']['numbering'];

        // // console.log('tseting',sluglineHeadObject['slugline_characters']);

        // let slugline_charcter= this.findSluglineCharcter(sluglineHeadObject['slugline_characters']);

        //let slugline_location= this.findSluglineLocations(sluglineHeadObject['slugline_locations']);
        // // console.log("prinhug data via slugs",sluglineHeadObject['slugline_heading']['content']['en'])

        data += '<Paragraph Type="Scene Heading" Number="' + slugline_numbering + '">\n';
        data += '<SceneProperties Length="' + slugline_length + '" Page="1" Title=""/>\n';
        data += '<Text>' + sluglineHeadObject['slugline_heading']['content']['en'] + '</Text>\n';
        data += '</Paragraph>\n';

        this.sluglineTimesOfDay.push(sluglineHeadObject['slugline_heading']['sequence']['en'].toUpperCase());

        for (let [keyDiv, sluglineBodyObject] of Object.entries(sluglineHeadObject['slugline_body'])) {
          let type: string;
          if (sluglineBodyObject['type'] != undefined) {
            type = sluglineBodyObject['type'];
            type = type[0].toUpperCase() + type.slice(1);
          } else {
            type = "";
          }

          data += ' <Paragraph Type="' + type + '">';

          let slugline_content = this.EncryptService.get(environment.wpsEncryptKey, sluglineBodyObject['content']['en']);
          // if(type == "Parenthetical"){
          //   slugline_content = slugline_content.replace(/[()]/g, "");
          // }
          if (sluglineBodyObject['content'] != undefined && slugline_content != '<br>') {
            data += ' <Text>' + slugline_content + '</Text>';
            // // console.log("printing dates",slugline_content)
          } else {
            data += ' <Text></Text>';
          }

          data += '</Paragraph>';

        }
      }
    }
    data += '</Content>\n';
    // console.log("haridatas");

    data += ' <HeaderAndFooter FooterFirstPage="Yes" FooterVisible="No" HeaderFirstPage="No" HeaderVisible="Yes" StartingPage="1"> <Header> <Paragraph Alignment="Right" FirstIndent="0.00" Leading="Regular" LeftIndent="1.25" RightIndent="-1.00" SpaceBefore="0" Spacing="1" StartsNewPage="No"> <Text AdornmentStyle="0" Background="#FFFFFFFFFFFF" Color="#000000000000" Font="Courier Final Draft" RevisionID="0" Size="12" Style=""/> <DynamicLabel Type="Last Revised"/> <Text AdornmentStyle="0" Background="#FFFFFFFFFFFF" Color="#000000000000" Font="Courier Final Draft" RevisionID="0" Size="12" Style=""/> <DynamicLabel Type="Page #"/> <Text AdornmentStyle="0" Background="#FFFFFFFFFFFF" Color="#000000000000" Font="Courier Final Draft" RevisionID="0" Size="12" Style="">.</Text> <Tabstops> <Tabstop Position="4.50" Type="Center"/> <Tabstop Position="7.25" Type="Right"/> </Tabstops> </Paragraph> </Header> <Footer> <Paragraph Alignment="Right" FirstIndent="0.00" Leading="Regular" LeftIndent="1.25" RightIndent="-1.25" SpaceBefore="0" Spacing="1" StartsNewPage="No"> <Text AdornmentStyle="0" Background="#FFFFFFFFFFFF" Color="#000000000000" Font="Courier Final Draft" RevisionID="0" Size="12" Style=""/> </Paragraph> </Footer> </HeaderAndFooter>\n';

    data += '<SpellCheckIgnoreLists><IgnoredRanges/><IgnoredWords/></SpellCheckIgnoreLists>\n';

    data += ' <PageLayout BackgroundColor="#FFFFFFFFFFFF" DocumentLeading="Normal" FooterMargin="36" ForegroundColor="#000000000000" HeaderMargin="36" InvisiblesColor="#808080808080" TopMargin="90" BottomMargin="62" BreakDialogueAndActionAtSentences="True" UsesSmartQuotes="No"> <AutoCastList AddParentheses="Yes" AutomaticallyGenerate="No" CastListElement="Cast List"/>\n</PageLayout>\n';

    data += '<ElementSettings Type="General"> <FontSpec AdornmentStyle="0" Background="#FFFFFFFFFFFF" Color="#000000000000" RevisionID="0" Font="Courier Final Draft" Size="12" Style=""/> <ParagraphSpec FirstIndent="0.00" Leading="Regular" Alignment="Left" LeftIndent="1.25" RightIndent="7.25" SpaceBefore="0" Spacing="1.0" StartsNewPage="No"/> <Behavior PaginateAs="General" ReturnKey="General" Shortcut="0"/> </ElementSettings>\n';

    data += '<ElementSettings Type="Scene Heading"> <FontSpec AdornmentStyle="0" Background="#FFFFFFFFFFFF" Color="#000000000000" RevisionID="0" Font="Courier Final Draft" Size="12" Style="Bold+AllCaps"/> <ParagraphSpec FirstIndent="0.00" Leading="Regular" Alignment="Left" LeftIndent="1.25" RightIndent="7.25" SpaceBefore="24" Spacing="1.0" StartsNewPage="No"/> <Behavior PaginateAs="Scene Heading" ReturnKey="Action" Shortcut="1"/> </ElementSettings>\n';

    data += '<ElementSettings Type="Action"> <FontSpec AdornmentStyle="0" Background="#FFFFFFFFFFFF" Color="#000000000000" RevisionID="0" Font="Courier Final Draft" Size="12" Style=""/> <ParagraphSpec FirstIndent="0.00" Leading="Regular" Alignment="Left" LeftIndent="1.25" RightIndent="7.25" SpaceBefore="12" Spacing="1.0" StartsNewPage="No"/> <Behavior PaginateAs="Action" ReturnKey="Action" Shortcut="2"/> </ElementSettings>\n';

    data += ' <ElementSettings Type="Dialogue"><FontSpec AdornmentStyle="0" Background="#FFFFFFFFFFFF" Color="#000000000000" RevisionID="0" Font="Courier Final Draft" Size="12" Style=""/><ParagraphSpec FirstIndent="0.00" Leading="Regular" Alignment="Left" LeftIndent="2.55" RightIndent="6.25" SpaceBefore="0" Spacing="1.0" StartsNewPage="No"/><Behavior PaginateAs="Dialogue" ReturnKey="Action" Shortcut="5"/></ElementSettings>'

    data += '<ElementSettings Type="Character"> <FontSpec AdornmentStyle="0" Background="#FFFFFFFFFFFF" Color="#000000000000" RevisionID="0" Font="Courier Final Draft" Size="12" Style="AllCaps"/> <ParagraphSpec FirstIndent="0.00" Leading="Regular" Alignment="Left" LeftIndent="3.75" RightIndent="7.25" SpaceBefore="12" Spacing="1.0" StartsNewPage="No"/> <Behavior PaginateAs="Character" ReturnKey="Dialogue" Shortcut="3"/> </ElementSettings>\n';

    data += ' <ElementSettings Type="Parenthetical"> <FontSpec AdornmentStyle="0" Background="#FFFFFFFFFFFF" Color="#000000000000" RevisionID="0" Font="Courier Final Draft" Size="12" Style=""/> <ParagraphSpec FirstIndent="-0.10" Leading="Regular" Alignment="Left" LeftIndent="3.25" RightIndent="5.25" SpaceBefore="0" Spacing="1.0" StartsNewPage="No"/> <Behavior PaginateAs="Parenthetical" ReturnKey="Dialogue" Shortcut="4"/> </ElementSettings>\n';

    data += '<TitlePage>\n';
    data += ' <HeaderAndFooter FooterFirstPage="Yes" FooterVisible="No" HeaderFirstPage="No" HeaderVisible="Yes" StartingPage="1"> <Header> <Paragraph Alignment="Right" FirstIndent="0.00" Leading="Regular" LeftIndent="1.25" RightIndent="-1.25" SpaceBefore="0" Spacing="1" StartsNewPage="No"> <DynamicLabel Type="Page #"/> <Text AdornmentStyle="0" Background="#FFFFFFFFFFFF" Color="#000000000000" Font="Courier Final Draft" RevisionID="0" Size="12" Style="">.</Text> </Paragraph> </Header> <Footer> <Paragraph Alignment="Right" FirstIndent="0.00" Leading="Regular" LeftIndent="1.25" RightIndent="-1.25" SpaceBefore="0" Spacing="1" StartsNewPage="No"> <Text AdornmentStyle="0" Background="#FFFFFFFFFFFF" Color="#000000000000" Font="Courier Final Draft" RevisionID="0" Size="12" Style=""/> </Paragraph> </Footer> </HeaderAndFooter>\n';

    data += '<Content>\n';
    data += ' <Paragraph Type="General" Alignment="Left" LeftIndent="1.25" RightIndent="7.25" SpaceBefore="0" Spacing="1.0" StartsNewPage="No"/>\n<Paragraph Type="General" Alignment="Left" LeftIndent="1.25" RightIndent="7.25" SpaceBefore="0" Spacing="1.0" StartsNewPage="No"/>\n<Paragraph Type="General" Alignment="Left" LeftIndent="1.25" RightIndent="7.25" SpaceBefore="0" Spacing="1.0" StartsNewPage="No"/>\n<Paragraph Type="General" Alignment="Left" LeftIndent="1.25" RightIndent="7.25" SpaceBefore="0" Spacing="1.0" StartsNewPage="No"/>\n<Paragraph Type="General" Alignment="Left" LeftIndent="1.25" RightIndent="7.25" SpaceBefore="0" Spacing="1.0" StartsNewPage="No"/>\n<Paragraph Type="General" Alignment="Left" LeftIndent="1.25" RightIndent="7.25" SpaceBefore="0" Spacing="1.0" StartsNewPage="No"/>\n<Paragraph Type="General" Alignment="Left" LeftIndent="1.25" RightIndent="7.25" SpaceBefore="0" Spacing="1.0" StartsNewPage="No"/> <Paragraph Type="General" Alignment="Left" LeftIndent="1.25" RightIndent="7.25" SpaceBefore="0" Spacing="1.0" StartsNewPage="No"/>\n<Paragraph Type="General" Alignment="Left" LeftIndent="1.25" RightIndent="7.25" SpaceBefore="0" Spacing="1.0" StartsNewPage="No"/>\n<Paragraph Type="General" Alignment="Left" LeftIndent="1.25" RightIndent="7.25" SpaceBefore="0" Spacing="1.0" StartsNewPage="No"/>\n<Paragraph Type="General" Alignment="Left" LeftIndent="1.25" RightIndent="7.25" SpaceBefore="0" Spacing="1.0" StartsNewPage="No"/>\n<Paragraph Type="General" Alignment="Left" LeftIndent="1.25" RightIndent="7.25" SpaceBefore="0" Spacing="1.0" StartsNewPage="No"/>\n<Paragraph Type="General" Alignment="Left" LeftIndent="1.25" RightIndent="7.25" SpaceBefore="0" Spacing="1.0" StartsNewPage="No"/>\n<Paragraph Type="General" Alignment="Left" LeftIndent="1.25" RightIndent="7.25" SpaceBefore="0" Spacing="1.0" StartsNewPage="No"/>\n <Paragraph Type="General" Alignment="Left" LeftIndent="1.25" RightIndent="7.25" SpaceBefore="0" Spacing="1.0" StartsNewPage="No"/>\n<Paragraph Type="General" Alignment="Left" LeftIndent="1.25" RightIndent="7.25" SpaceBefore="0" Spacing="1.0" StartsNewPage="No"/>\n<Paragraph Type="General" LeftIndent="1.25" RightIndent="7.25" SpaceBefore="0" Spacing="1.0" StartsNewPage="No" Alignment="Center">';


    data += '<Text Style="Underline">TITLE</Text></Paragraph>\n';

    data += '<Paragraph Type="General" LeftIndent="1.25" RightIndent="7.25" SpaceBefore="0" Spacing="1.0" StartsNewPage="No" Alignment="Center"/>\n<Paragraph Type="General" LeftIndent="1.25" RightIndent="7.25" SpaceBefore="0" Spacing="1.0" StartsNewPage="No" Alignment="Center"/>\n<Paragraph Type="General" LeftIndent="1.25" RightIndent="7.25" SpaceBefore="0" Spacing="1.0" StartsNewPage="No" Alignment="Center"/>\n<Paragraph Type="General" LeftIndent="1.25" RightIndent="7.25" SpaceBefore="0" Spacing="1.0" StartsNewPage="No" Alignment="Center"> <Text>Written by</Text> </Paragraph>\n';

    data += "<Paragraph Type='General' LeftIndent='1.25' RightIndent='7.25' SpaceBefore='0' Spacing='1.0' StartsNewPage='No' Alignment='Center'/>\n<Paragraph Type='General' LeftIndent='1.25' RightIndent='7.25' SpaceBefore='0' Spacing='1.0' StartsNewPage='No' Alignment='Center'> <Text>Author's Name</Text> </Paragraph>\n";

    data += '<Paragraph Type="General" Alignment="Left" LeftIndent="1.25" RightIndent="7.25" SpaceBefore="0" Spacing="1.0" StartsNewPage="No"/> <Paragraph Type="General" Alignment="Left" LeftIndent="1.25" RightIndent="7.25" SpaceBefore="0" Spacing="1.0" StartsNewPage="No"/> <Paragraph Type="General" Alignment="Left" LeftIndent="1.25" RightIndent="7.25" SpaceBefore="0" Spacing="1.0" StartsNewPage="No"/> <Paragraph Type="General" Alignment="Left" LeftIndent="1.25" RightIndent="7.25" SpaceBefore="0" Spacing="1.0" StartsNewPage="No"/> <Paragraph Type="General" Alignment="Left" LeftIndent="1.25" RightIndent="7.25" SpaceBefore="0" Spacing="1.0" StartsNewPage="No"/> <Paragraph Type="General" Alignment="Left" LeftIndent="1.25" RightIndent="7.25" SpaceBefore="0" Spacing="1.0" StartsNewPage="No"/> <Paragraph Type="General" Alignment="Left" LeftIndent="1.25" RightIndent="7.25" SpaceBefore="0" Spacing="1.0" StartsNewPage="No"/> <Paragraph Type="General" Alignment="Left" LeftIndent="1.25" RightIndent="7.25" SpaceBefore="0" Spacing="1.0" StartsNewPage="No"/> <Paragraph Type="General" Alignment="Left" LeftIndent="1.25" RightIndent="7.25" SpaceBefore="0" Spacing="1.0" StartsNewPage="No"/> <Paragraph Type="General" Alignment="Left" LeftIndent="1.25" RightIndent="7.25" SpaceBefore="0" Spacing="1.0" StartsNewPage="No"/> <Paragraph Type="General" Alignment="Left" LeftIndent="1.25" RightIndent="7.25" SpaceBefore="0" Spacing="1.0" StartsNewPage="No"/> <Paragraph Type="General" Alignment="Left" LeftIndent="1.25" RightIndent="7.25" SpaceBefore="0" Spacing="1.0" StartsNewPage="No"/> <Paragraph Type="General" Alignment="Left" LeftIndent="1.25" RightIndent="7.25" SpaceBefore="0" Spacing="1.0" StartsNewPage="No"/> <Paragraph Type="General" Alignment="Left" LeftIndent="1.25" RightIndent="7.25" SpaceBefore="0" Spacing="1.0" StartsNewPage="No"/> <Paragraph Type="General" Alignment="Left" LeftIndent="1.25" RightIndent="7.25" SpaceBefore="0" Spacing="1.0" StartsNewPage="No"/> <Paragraph Type="General" Alignment="Left" LeftIndent="1.25" RightIndent="7.25" SpaceBefore="0" Spacing="1.0" StartsNewPage="No"/> <Paragraph Type="General" Alignment="Left" LeftIndent="1.25" RightIndent="7.25" SpaceBefore="0" Spacing="1.0" StartsNewPage="No"/> <Paragraph Type="General" Alignment="Left" LeftIndent="1.25" RightIndent="7.25" SpaceBefore="0" Spacing="1.0" StartsNewPage="No"/> <Paragraph Type="General" Alignment="Left" LeftIndent="1.25" RightIndent="7.25" SpaceBefore="0" Spacing="1.0" StartsNewPage="No"/> <Paragraph Type="General" Alignment="Left" LeftIndent="1.25" RightIndent="7.25" SpaceBefore="0" Spacing="1.0" StartsNewPage="No"/>';

    data += '<Paragraph Type="General" Alignment="Left" LeftIndent="1.25" RightIndent="7.25" SpaceBefore="0" Spacing="1.0" StartsNewPage="No"> <Text>Copyright (c) 2021</Text> </Paragraph>';

    data += ' <Paragraph Type="General" Alignment="Left" LeftIndent="1.25" RightIndent="7.25" SpaceBefore="0" Spacing="1.0" StartsNewPage="No"/> <Paragraph Type="General" Alignment="Left" LeftIndent="1.25" RightIndent="7.25" SpaceBefore="0" Spacing="1.0" StartsNewPage="No"> <Text>Draftinformation</Text> </Paragraph> <Paragraph Type="General" Alignment="Left" LeftIndent="1.25" RightIndent="7.25" SpaceBefore="0" Spacing="1.0" StartsNewPage="No"/> <Paragraph Type="General" Alignment="Left" LeftIndent="1.25" RightIndent="7.25" SpaceBefore="0" Spacing="1.0" StartsNewPage="No"> <Text>Contactinformation</Text> </Paragraph>';


    data += ' </Content> </TitlePage>';


    data += ' <ScriptNoteDefinitions Active="1"> <ScriptNoteDefinition Color="#000000000000" ID="1" Marker="!" Name="Important"/> <ScriptNoteDefinition Color="#000000000000" ID="2" Marker="?" Name="Information"/> <ScriptNoteDefinition Color="#000000000000" ID="3" Marker="*" Name="Suggestion"/> </ScriptNoteDefinitions>';




    data += '<SmartType><Characters>';

    this.charcter.forEach(element => {
      data += '<Character>' + element.character + '</Character>';
    });

    data += '</Characters>';


    data += ' <Extensions> <Extension>(V.O.)</Extension> <Extension>(O.S.)</Extension> <Extension>(O.C.)</Extension> <Extension>(SUBTITLE)</Extension> </Extensions>';

    data += ' <SceneIntros Separator=". ">';
    data += ' <SceneIntro>INT</SceneIntro>';
    data += ' <SceneIntro>EXT</SceneIntro>';
    data += ' <SceneIntro>INT./EXT</SceneIntro>';
    data += ' <SceneIntro>EXT./INT</SceneIntro>';
    data += ' </SceneIntros>';

    data += '<Locations>';

    // console.log(this.sluglinelocations);
    this.sluglinelocations.forEach(element => {
      data += '<Location>' + element + '</Location>';
    });

    data += '</Locations>';

    let TimesOfDay = this.sluglineTimesOfDay.filter(function (elem, index, self) {
      return index === self.indexOf(elem);
    })

    data += '<TimesOfDay Separator=" - ">';
    TimesOfDay.forEach(element => {
      data += '<TimeOfDay>' + element + '</TimeOfDay>';
    });

    data += ' </TimesOfDay>';


    data += ' <Transitions> <Transition>CUT TO:</Transition> <Transition>FADE IN:</Transition> <Transition>FADE OUT</Transition> <Transition>FADE TO:</Transition> <Transition>DISSOLVE TO:</Transition> <Transition>BACK TO:</Transition> <Transition>MATCH CUT TO:</Transition> <Transition>JUMP CUT TO:</Transition> <Transition>FADE TO BLACK</Transition> </Transitions>';


    data += '</SmartType>';



    //   /**hari please type here start*/


    data += '<MoresAndContinueds> <FontSpec AdornmentStyle="0" Background="#FFFFFFFFFFFF" Color="#000000000000" Font="Courier Final Draft" RevisionID="0" Size="12" Style=""/>';

    data += '<DialogueBreaks AutomaticCharacterContinueds="Yes" BottomOfPage="Yes" TopOfNext="Yes" DialogueBottom="(MORE)" DialogueTop="(cont\'d)"/>';

    data += "<SceneBreaks ContinuedNumber='No' SceneBottomOfPage='No' SceneTopOfNext='No' SceneBottom='(CONTINUED)' SceneTop='CONTINUED:'/> </MoresAndContinueds>";


    data += '<LockedPages/>';

    data += '<Revisions Location="7.75" ActiveSet="0" RevisionMode="No" RevisionsShown="All" ShowAllMarks="All" ShowAllSets="All"> <Revision Color="#00000000FFFF" ID="1" Mark="*" Name="Blue" PageColor="#B5B5E9E9FFFF" Style=""/> <Revision Color="#FFFF0000FFFF" ID="2" Mark="*" Name="Pink" PageColor="#FFFFC0C0CACA" Style=""/> <Revision Color="#A0A0A0A00000" ID="3" Mark="*" Name="Yellow" PageColor="#FFFFFFFF9999" Style=""/> <Revision Color="#000080800000" ID="4" Mark="*" Name="Green" PageColor="#C5C5FFFFC5C5" Style=""/> <Revision Color="#CCCC7F7F3232" ID="5" Mark="*" Name="Goldenrod" PageColor="#FFFFC1C12525" Style=""/> <Revision Color="#8E8E6B6B2323" ID="6" Mark="*" Name="Buff" PageColor="#FFFFE9E98A8A" Style=""/> <Revision Color="#A7A742424242" ID="7" Mark="*" Name="Salmon" PageColor="#FFFF9191A4A4" Style=""/> <Revision Color="#D5D523236B6B" ID="8" Mark="*" Name="Cherry" PageColor="#FFFFB6B6C9C9" Style=""/> <Revision Color="#DBDB93937070" ID="9" Mark="*" Name="Tan" PageColor="#FFFFEDEDBABA" Style=""/> </Revisions>';


    data += '<DeletedText/>';

    data += '<SplitState ActivePanel="1" SplitMode="None" SplitterPosition="637"> <ScriptPanel DisplayMode="Page"> <FontSpec AdornmentStyle="0" Background="#FFFFFFFFFFFF" Color="#000000000000" Font="Verdana" RevisionID="0" Size="9" Style=""/> </ScriptPanel> </SplitState>';

    data += '<Macros>';

    data += '<Macro Element="Scene Heading" Name="INT" Shortcut="Ctrl+Alt+1" Text="INT. " Transition="None"> <Alias Confirm="No" MatchCase="No" SmartReplace="Yes" Text="" WordOnly="No"> <ActivateIn Element="General"/> <ActivateIn Element="Scene Heading"/> <ActivateIn Element="Action"/> <ActivateIn Element="Character"/> <ActivateIn Element="Parenthetical"/> <ActivateIn Element="Dialogue"/> <ActivateIn Element="Transition"/> <ActivateIn Element="Shot"/> </Alias> </Macro>';

    data += ' <Macro Element="Scene Heading" Name="EXT" Shortcut="Ctrl+Alt+2" Text="EXT. " Transition="None"> <Alias Confirm="No" MatchCase="No" SmartReplace="Yes" Text="" WordOnly="No"> <ActivateIn Element="General"/> <ActivateIn Element="Scene Heading"/> <ActivateIn Element="Action"/> <ActivateIn Element="Character"/> <ActivateIn Element="Parenthetical"/> <ActivateIn Element="Dialogue"/> <ActivateIn Element="Transition"/> <ActivateIn Element="Shot"/> </Alias> </Macro>';

    data += ' <Macro Element="Scene Heading" Name="I/E" Shortcut="Ctrl+Alt+3" Text="I/E " Transition="None"> <Alias Confirm="No" MatchCase="No" SmartReplace="Yes" Text="" WordOnly="No"> <ActivateIn Element="General"/> <ActivateIn Element="Scene Heading"/> <ActivateIn Element="Action"/> <ActivateIn Element="Character"/> <ActivateIn Element="Parenthetical"/> <ActivateIn Element="Dialogue"/> <ActivateIn Element="Transition"/> <ActivateIn Element="Shot"/> </Alias> </Macro>';

    data += '<Macro Element="Scene Heading" Name="DAY" Shortcut="Ctrl+Alt+4" Text=" - DAY" Transition="Action"> <Alias Confirm="No" MatchCase="No" SmartReplace="Yes" Text="" WordOnly="No"> <ActivateIn Element="General"/> <ActivateIn Element="Scene Heading"/> <ActivateIn Element="Action"/> <ActivateIn Element="Character"/> <ActivateIn Element="Parenthetical"/> <ActivateIn Element="Dialogue"/> <ActivateIn Element="Transition"/> <ActivateIn Element="Shot"/> </Alias> </Macro>';

    data += ' <Macro Element="Scene Heading" Name="NIGHT" Shortcut="Ctrl+Alt+5" Text=" - NIGHT" Transition="Action"> <Alias Confirm="No" MatchCase="No" SmartReplace="Yes" Text="" WordOnly="No"> <ActivateIn Element="General"/> <ActivateIn Element="Scene Heading"/> <ActivateIn Element="Action"/> <ActivateIn Element="Character"/> <ActivateIn Element="Parenthetical"/> <ActivateIn Element="Dialogue"/> <ActivateIn Element="Transition"/> <ActivateIn Element="Shot"/> </Alias> </Macro>';

    data += '<Macro Element="Scene Heading" Name="SUNRISE" Shortcut="Ctrl+Alt+6" Text=" - SUNRISE" Transition="Action"> <Alias Confirm="No" MatchCase="No" SmartReplace="Yes" Text="" WordOnly="No"> <ActivateIn Element="General"/> <ActivateIn Element="Scene Heading"/> <ActivateIn Element="Action"/> <ActivateIn Element="Character"/> <ActivateIn Element="Parenthetical"/> <ActivateIn Element="Dialogue"/> <ActivateIn Element="Transition"/> <ActivateIn Element="Shot"/> </Alias> </Macro>';

    data += ' <Macro Element="Scene Heading" Name="MAGIC" Shortcut="Ctrl+Alt+7" Text=" - MAGIC" Transition="Action"> <Alias Confirm="No" MatchCase="No" SmartReplace="Yes" Text="" WordOnly="No"> <ActivateIn Element="General"/> <ActivateIn Element="Scene Heading"/> <ActivateIn Element="Action"/> <ActivateIn Element="Character"/> <ActivateIn Element="Parenthetical"/> <ActivateIn Element="Dialogue"/> <ActivateIn Element="Transition"/> <ActivateIn Element="Shot"/> </Alias> </Macro>';

    data += ' <Macro Element="Parenthetical" Name="CONT" Shortcut="Ctrl+Alt+8" Text="continuing" Transition="Dialogue"> <Alias Confirm="No" MatchCase="No" SmartReplace="Yes" Text="" WordOnly="No"> <ActivateIn Element="General"/> <ActivateIn Element="Scene Heading"/> <ActivateIn Element="Action"/> <ActivateIn Element="Character"/> <ActivateIn Element="Parenthetical"/> <ActivateIn Element="Dialogue"/> <ActivateIn Element="Transition"/> <ActivateIn Element="Shot"/> </Alias> </Macro>';

    data += ' <Macro Element="Parenthetical" Name="INTER" Shortcut="Ctrl+Alt+9" Text="interrupting" Transition="Dialogue"> <Alias Confirm="No" MatchCase="No" SmartReplace="Yes" Text="" WordOnly="No"> <ActivateIn Element="General"/> <ActivateIn Element="Scene Heading"/> <ActivateIn Element="Action"/> <ActivateIn Element="Character"/> <ActivateIn Element="Parenthetical"/> <ActivateIn Element="Dialogue"/> <ActivateIn Element="Transition"/> <ActivateIn Element="Shot"/> </Alias> </Macro>';

    data += ' <Macro Element="None" Name="" Shortcut="Ctrl+Alt+0" Text="" Transition="None"> <Alias Confirm="No" MatchCase="No" SmartReplace="Yes" Text="" WordOnly="No"> <ActivateIn Element="General"/> <ActivateIn Element="Scene Heading"/> <ActivateIn Element="Action"/> <ActivateIn Element="Character"/> <ActivateIn Element="Parenthetical"/> <ActivateIn Element="Dialogue"/> <ActivateIn Element="Transition"/> <ActivateIn Element="Shot"/> </Alias> </Macro>';

    data += '<Macro Element="Transition" Name="CUTTO" Shortcut="Ctrl+Shift+Alt+1" Text="CUT TO:" Transition="Scene Heading"> <Alias Confirm="No" MatchCase="No" SmartReplace="Yes" Text="" WordOnly="No"> <ActivateIn Element="General"/> <ActivateIn Element="Scene Heading"/> <ActivateIn Element="Action"/> <ActivateIn Element="Character"/> <ActivateIn Element="Parenthetical"/> <ActivateIn Element="Dialogue"/> <ActivateIn Element="Transition"/> <ActivateIn Element="Shot"/> </Alias> </Macro>';

    data += '<Macro Element="Action" Name="FADEIN" Shortcut="Ctrl+Shift+Alt+2" Text="FADE IN:" Transition="Scene Heading"> <Alias Confirm="No" MatchCase="No" SmartReplace="Yes" Text="" WordOnly="No"> <ActivateIn Element="General"/> <ActivateIn Element="Scene Heading"/> <ActivateIn Element="Action"/> <ActivateIn Element="Character"/> <ActivateIn Element="Parenthetical"/> <ActivateIn Element="Dialogue"/> <ActivateIn Element="Transition"/> <ActivateIn Element="Shot"/> </Alias> </Macro>';

    data += ' <Macro Element="Transition" Name="FADEOUT" Shortcut="Ctrl+Shift+Alt+3" Text="FADE OUT." Transition="Scene Heading"> <Alias Confirm="No" MatchCase="No" SmartReplace="Yes" Text="" WordOnly="No"> <ActivateIn Element="General"/> <ActivateIn Element="Scene Heading"/> <ActivateIn Element="Action"/> <ActivateIn Element="Character"/> <ActivateIn Element="Parenthetical"/> <ActivateIn Element="Dialogue"/> <ActivateIn Element="Transition"/> <ActivateIn Element="Shot"/> </Alias> </Macro>';

    data += ' <Macro Element="Transition" Name="FADETO" Shortcut="Ctrl+Shift+Alt+4" Text="FADE TO:" Transition="Scene Heading"> <Alias Confirm="No" MatchCase="No" SmartReplace="Yes" Text="" WordOnly="No"> <ActivateIn Element="General"/> <ActivateIn Element="Scene Heading"/> <ActivateIn Element="Action"/> <ActivateIn Element="Character"/> <ActivateIn Element="Parenthetical"/> <ActivateIn Element="Dialogue"/> <ActivateIn Element="Transition"/> <ActivateIn Element="Shot"/> </Alias> </Macro>';

    data += '<Macro Element="Transition" Name="DISSLV" Shortcut="Ctrl+Shift+Alt+5" Text="DISSOLVE TO:" Transition="Scene Heading"> <Alias Confirm="No" MatchCase="No" SmartReplace="Yes" Text="" WordOnly="No"> <ActivateIn Element="General"/> <ActivateIn Element="Scene Heading"/> <ActivateIn Element="Action"/> <ActivateIn Element="Character"/> <ActivateIn Element="Parenthetical"/> <ActivateIn Element="Dialogue"/> <ActivateIn Element="Transition"/> <ActivateIn Element="Shot"/> </Alias> </Macro>';

    data += ' <Macro Element="Transition" Name="BACKTO" Shortcut="Ctrl+Shift+Alt+6" Text="BACK TO:" Transition="Scene Heading"> <Alias Confirm="No" MatchCase="No" SmartReplace="Yes" Text="" WordOnly="No"> <ActivateIn Element="General"/> <ActivateIn Element="Scene Heading"/> <ActivateIn Element="Action"/> <ActivateIn Element="Character"/> <ActivateIn Element="Parenthetical"/> <ActivateIn Element="Dialogue"/> <ActivateIn Element="Transition"/> <ActivateIn Element="Shot"/> </Alias> </Macro>';

    data += '<Macro Element="Transition" Name="MATCHCUT" Shortcut="Ctrl+Shift+Alt+7" Text="MATCH CUT TO:" Transition="Scene Heading"> <Alias Confirm="No" MatchCase="No" SmartReplace="Yes" Text="" WordOnly="No"> <ActivateIn Element="General"/> <ActivateIn Element="Scene Heading"/> <ActivateIn Element="Action"/> <ActivateIn Element="Character"/> <ActivateIn Element="Parenthetical"/> <ActivateIn Element="Dialogue"/> <ActivateIn Element="Transition"/> <ActivateIn Element="Shot"/> </Alias> </Macro>';

    data += '<Macro Element="Transition" Name="JUMPCUT" Shortcut="Ctrl+Shift+Alt+8" Text="JUMP CUT TO:" Transition="Scene Heading"> <Alias Confirm="No" MatchCase="No" SmartReplace="Yes" Text="" WordOnly="No"> <ActivateIn Element="General"/> <ActivateIn Element="Scene Heading"/> <ActivateIn Element="Action"/> <ActivateIn Element="Character"/> <ActivateIn Element="Parenthetical"/> <ActivateIn Element="Dialogue"/> <ActivateIn Element="Transition"/> <ActivateIn Element="Shot"/> </Alias> </Macro>';

    data += ' <Macro Element="Transition" Name="FBLACK" Shortcut="Ctrl+Shift+Alt+9" Text="FADE TO BLACK." Transition="None"> <Alias Confirm="No" MatchCase="No" SmartReplace="Yes" Text="" WordOnly="No"> <ActivateIn Element="General"/> <ActivateIn Element="Scene Heading"/> <ActivateIn Element="Action"/> <ActivateIn Element="Character"/> <ActivateIn Element="Parenthetical"/> <ActivateIn Element="Dialogue"/> <ActivateIn Element="Transition"/> <ActivateIn Element="Shot"/> </Alias> </Macro>';

    data += '<Macro Element="None" Name="" Shortcut="E" Text="" Transition="None"> <Alias Confirm="No" MatchCase="No" SmartReplace="Yes" Text="" WordOnly="No"> <ActivateIn Element="General"/> <ActivateIn Element="Scene Heading"/> <ActivateIn Element="Action"/> <ActivateIn Element="Character"/> <ActivateIn Element="Parenthetical"/> <ActivateIn Element="Dialogue"/> <ActivateIn Element="Transition"/> <ActivateIn Element="Shot"/> </Alias> </Macro>';

    data += '</Macros>';

    data += ' <Actors>';
    data += '<Actor MacVoice="" Name="Man 1" Pitch="Normal" Speed="Medium" WinVoice=""/>';
    data += ' <Actor MacVoice="" Name="Man 2" Pitch="Normal" Speed="Medium" WinVoice=""/>';
    data += '  <Actor MacVoice="" Name="Woman 1" Pitch="Normal" Speed="Medium" WinVoice=""/>';
    data += ' <Actor MacVoice="" Name="Woman 2" Pitch="Normal" Speed="Medium" WinVoice=""/>';
    data += ' <Actor MacVoice="" Name="Boy 1" Pitch="Normal" Speed="Medium" WinVoice=""/>';
    data += ' <Actor MacVoice="" Name="Boy 2" Pitch="Normal" Speed="Medium" WinVoice=""/>';
    data += ' <Actor MacVoice="" Name="Girl 1" Pitch="Normal" Speed="Medium" WinVoice=""/>';
    data += ' <Actor MacVoice="" Name="Girl 2" Pitch="Normal" Speed="Medium" WinVoice=""/>';
    data += '<Actor MacVoice="" Name="Old Man" Pitch="Normal" Speed="Medium" WinVoice=""/>';
    data += ' <Actor MacVoice="" Name="Old Woman" Pitch="Normal" Speed="Medium" WinVoice=""/>';
    data += ' </Actors>';

    data += '<Cast>';
    data += '<Narrator Actor="Man 1">';
    data += ' <Element Type="Character"/>';
    data += '  <Element Type="Dialogue"/>';
    data += ' </Narrator>';

    this.charcter.forEach(element => {
      // // console.log(element);
      data += '<Member Actor="Man 1" Character="' + element.character + '"/>';
    });


    data += '</Cast>';

    data += '<SceneNumberOptions LeftLocation="0.75" RightLocation="7.38" ShowNumbersOnLeft="Yes" ShowNumbersOnRight="Yes"> <FontSpec AdornmentStyle="0" Background="#FFFFFFFFFFFF" Color="#000000000000" Font="Courier Final Draft" RevisionID="0" Size="12" Style=""/> </SceneNumberOptions>';

    data += '<TagData><TagCategories>';

    data += ' <TagCategory Color="#00000000FFFF" Id="01fc9642-84ff-4366-b37c-a3068dee57e8" Name="Cast" Number="1" Style="Bold"/>';
    data += '<TagCategory Color="#0000BFBFFFFF" Id="028a4e2b-b507-4d09-88ab-90e3edae9071" Name="Background Actors" Number="2" Style="Bold"/>';
    data += '<TagCategory Color="#FFFFA5A50000" Id="0377dbe6-77a3-41af-bda8-86eb2468fdbf" Name="Stunts" Number="3" Style="Bold"/>';
    data += '<TagCategory Color="#8B8B00000000" Id="04721a56-f54b-49c8-80ad-d53887d6b851" Name="Vehicles" Number="4" Style="Bold"/>';
    data += '<TagCategory Color="#FFFF00000000" Id="05c556eb-6bc1-4a3a-b09f-f8b5ba1b6afa" Name="Props" Number="5" Style="Bold"/>';
    data += '<TagCategory Color="#CCCCFFFF0000" Id="47b02ff1-5161-4137-b736-f36eebba7643" Name="Camera" Number="6" Style="Bold"/>';
    data += '<TagCategory Color="#1E1E9090FFFF" Id="069e18b8-2109-4f3d-94e7-d802027a60a8" Name="Special Effects" Number="7" Style="Bold"/>';
    data += '<TagCategory Color="#808000008080" Id="0726fa85-1e65-4ab8-87de-bf21d09b01f0" Name="Wardrobe" Number="8" Style="Bold"/>';
    data += ' <TagCategory Color="#93937070DBDB" Id="08ae1eef-32ce-415f-9a9b-0982d2453ec4" Name="Makeup/Hair" Number="9" Style="Bold"/>';
    data += '<TagCategory Color="#CDCD85853F3F" Id="09cb0d1c-ce01-4f22-bb64-b5f2e6c491c6" Name="Animals" Number="10" Style="Bold"/>';
    data += '<TagCategory Color="#8B8B45451313" Id="0ae40617-cc7c-48e6-ae2b-5aaecc09986f" Name="Animal Handler" Number="11" Style="Bold"/>';
    data += '<TagCategory Color="#2020B2B2AAAA" Id="0b0b44c9-aa4b-4c40-88b1-d94472ad7a26" Name="Music" Number="12" Style="Bold"/>';
    data += '<TagCategory Color="#000080808080" Id="0ce7d308-096d-4603-8fe8-349f72cd89ff" Name="Sound" Number="13" Style="Bold"/>';
    data += '<TagCategory Color="#BABA5555D3D3" Id="0debb71b-5743-4c53-80cc-e17e841ce645" Name="Set Dressing" Number="14" Style="Bold"/>';
    data += '<TagCategory Color="#000080800000" Id="0e7a8fc5-5441-4bad-a9bf-5ddd3fe51c69" Name="Greenery" Number="15" Style="Bold"/>';
    data += '<TagCategory Color="#BDBDB7B76B6B" Id="0ff5cda4-4d43-4cfe-940f-91380c46fdad" Name="Special Equipment" Number="16" Style="Bold"/>';
    data += '<TagCategory Color="#DADAA5A52020" Id="109d0eaa-0334-4823-ac0c-b44d3f209dc4" Name="Security" Number="17" Style="Bold"/>';
    data += '<TagCategory Color="#B8B886860B0B" Id="1179a4b1-70ee-4011-b4a2-809a0af09e92" Name="Additional Labor" Number="18" Style="Bold"/>';
    data += '<TagCategory Color="#3232CDCD3232" Id="12ab0932-e3b9-4b4a-bcd0-3da1b4e61d5e" Name="Visual Effects" Number="19" Style="Bold"/>';
    data += '<TagCategory Color="#B2B222222222" Id="135cc9d1-c4d5-4d00-83d9-571f584ea9cd" Name="Mechanical Effects" Number="20" Style="Bold"/>';
    data += '<TagCategory Color="#707080809090" Id="148267ae-50ae-4746-8202-659fb7447b55" Name="Miscellaneous" Number="21" Style="Bold"/>';
    data += '<TagCategory Color="#FFFFD7D70000" Id="15b6f4fd-4e74-4ad8-9971-b239d88c2997" Name="Notes" Number="22" Style="Bold"/>';

    data += ' </TagCategories><TagDefinitions/> <Tags/></TagData>';

    /**hari please type here end */

    data += '</FinalDraft>\n';

    //// console.log(data);

    this.fdx_format = data;
    // console.log("Printing fx format data",this.fdx_format)
    // return false;
  }

  exportDocument() {


    var filename = this.project_name + '-' + this.document_name + ".fdx";

    var a = document.createElement("a");
    document.body.appendChild(a);

    //setTimeout(() => {
    let blob = new Blob([this.fdx_format], { type: "octet/stream" }),
      url = window.URL.createObjectURL(blob);
    a.href = url;
    a.download = filename;
    a.click();
    window.URL.revokeObjectURL(url);
    // }, 500);

  }
}



