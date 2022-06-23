import { Component, OnInit, ViewChild, AfterViewChecked } from '@angular/core';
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
import { NgbModal,ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { exit } from 'process';
import * as $ from 'jquery';
import * as uuid from 'uuid';
// import * as jspdf from 'jspdf';
// import html2canvas from 'html2canvas'; 
import { ShotDivisonService } from '@app/shared/services/shotdivision.service';

import { saveAs } from 'file-saver';
import { HttpClient } from '@angular/common/http';
import { SluglineStoryeditorComponent } from './slugline-storyeditor.component';
import { SluglineRevisionModalComponent } from './slugline-revision-modal/slugline-revision-modal.component';
import { FormControl,Validators } from '@angular/forms';
import { NavigationService, IMenuItem, IChildItem } from '@app/shared/services/navigation.service';


declare var $: any;

@Component({
 // selector: 'app-slugline-editor',
  templateUrl: './slugline-editor.component.html',
  styleUrls: ['./slugline-editor.component.scss']
})


export class SluglineEditorComponent implements OnInit,AfterViewChecked {
  


  // variables =[
    // variables =[]
    //   "09.00": {
    //     "resource allocation": {
    //         "88": "0",
    //         "87": "0",
    //         "93": "0",
    //         "90": "0",
    //         "85": "12379392-CR"
    //     },
    //     "maxcapacity_count": 5,
    //     "CNR": "0",
    //     "CR": 1,
    //     "total": 1
    // },
    // "09.15": {
    //     "resource allocation": {
    //         "88": "0",
    //         "87": "0",
    //         "93": "0",
    //         "90": "0",
    //         "85": "12379392-CR"
    //     },
    //     "maxcapacity_count": 5,
    //     "CNR": "0",
    //     "CR": 1,
    //     "total": 1
    // },
    // "09.30": {
    //     "resource allocation": {
    //         "88": "12379393-SQ",
    //         "87": "12379394-SQ",
    //         "93": "12379395-SQ",
    //         "90": "0",
    //         "85": "12379392-CR"
    //     },
    //     "maxcapacity_count": 5,
    //     "CNR": 3,
    //     "CR": 1,
    //     "total": 4
    // },
    // "09.45": {
    //     "resource allocation": {
    //         "88": "12379393-SQ",
    //         "87": "12379394-SQ",
    //         "93": "12379395-SQ",
    //         "90": "0",
    //         "85": "12379392-CR"
    //     },
    //     "maxcapacity_count": 5,
    //     "CNR": 3,
    //     "CR": 1,
    //     "total": 4
    // },
    // "10.00": {
    //     "resource allocation": {
    //         "88": "12379393-SQ",
    //         "87": "12379394-SQ",
    //         "93": "12379395-SQ",
    //         "90": "0",
    //         "85": "0"
    //     },
    //     "maxcapacity_count": 5,
    //     "CNR": 3,
    //     "CR": "0",
    //     "total": 3
    // },
    // "10.15": {
    //     "resource allocation": {
    //         "88": "12379393-SQ",
    //         "87": "12379394-SQ",
    //         "93": "12379395-SQ",
    //         "90": "0",
    //         "85": "0"
    //     },
    //     "maxcapacity_count": 5,
    //     "CNR": 3,
    //     "CR": "0",
    //     "total": 3
    // },
    // "10.30": {
    //     "resource allocation": {
    //         "88": "0",
    //         "87": "0",
    //         "93": "0",
    //         "90": "0",
    //         "85": "0"
    //     },
    //     "maxcapacity_count": 5,
    //     "CNR": "0",
    //     "CR": "0",
    //     "total": "0"
    // },
    // "10.45": {
    //     "resource allocation": {
    //         "88": "0",
    //         "87": "0",
    //         "93": "0",
    //         "90": "0",
    //         "85": "0"
    //     },
    //     "maxcapacity_count": 5,
    //     "CNR": "0",
    //     "CR": "0",
    //     "total": "0"
    // },
    // "11.00": {
    //     "resource allocation": {
    //         "88": "0",
    //         "87": "0",
    //         "93": "0",
    //         "90": "0",
    //         "85": "0"
    //     },
    //     "maxcapacity_count": 5,
    //     "CNR": "0",
    //     "CR": "0",
    //     "total": "0"
    // },
    // }
  













  @ViewChild(SluglineStoryeditorComponent, { static: false }) editorComponentInstance: SluglineStoryeditorComponent;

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

  characterList: any=[];
  alllocationArry = [];
  afterHtmlContent: string;
  final_scene_no=[];
  editorContentStatus=true;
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
  
    private navigationService: NavigationService,
    // private mySubscription: Subscription
  ) {

  }

  ngOnInit(): void {
    // console.log("variables",this.variables)

    // for(var i=0; i<this.variables['09.00']length;i++)


    // this.variables.forEach(element => {
      
    // });
    this.project_id = localStorage.getItem('projectId');
    this.document_id = localStorage.getItem('documentId');
    setTimeout(x => { 
      this.document_name = localStorage.getItem('documentName');
      this.project_name = localStorage.getItem('projectName'); 
    },100);
      
    this.fetchDocumentById();

    //this.fetchScenes();
    this.OpenSluglineEditor();
    // this.fetchOldExtraSluglines();
    console.log("this is ngoninit entry")

  }
  fetchOldExtraSluglines(){
    console.log("this is document id",this.document_id)
    this.projectService.fetchExtraSlugline(this.document_id)
    .subscribe(
      data => {
        console.log("this is second condtion",data)
        if(data.response){
          console.log("this is already inside a extra sluglines",data.response)
        }
      },
      err =>{
        // console.log("this is err",err)
      }
    )
  }

  everyTwoMinute() {
    setTimeout(() => {
      if(this.documentLockStatus == "locked"){
        // this.moduleInnerLoading = true;
        return false;       /* Returns Nothing */
      } else if(this.documentLockStatus == "default"){
        this.saveScenes(this.scenesList);
      }
    },1000);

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
        this.final_scene_no=[];
          this.documentData = data.response;
          console.log("this is slugline list",this.documentData)
          this.documentLockStatus = data.response.lockstatus;
          console.log(this.documentData);
          let documentName = data.response.documentname;
          localStorage.setItem('documentName', documentName);
          //console.log("Printing Document Data: ",data.response);
          var htmlElement='';
            if(data.response.extra_sluglines != ''){  
              this.editorContentStatus=false;
              console.log("this is response data",data.response.extra_sluglines)
              var sceneNo ;
              data.response.extra_sluglines.forEach(element => {
                  htmlElement += this.EncryptService.get(environment.wpsEncryptKey,element.htmlcontent);
                  console.log("decrypting code ",htmlElement)
                  sceneNo={
                    sceneNumber:element.extraSluglineSceneNumber,
                    sluglineNumber:element.extraSluglineSluglineNumber
                  }
                  this.final_scene_no.push(sceneNo);
              });
              console.log("this is scene number after save1",this.final_scene_no)
              console.log("this is final html element",htmlElement);
              this.editorContent=htmlElement;
              // var editorContentStatus = this.editorContentStatus
              // localStorage.setItem('editorContentStatus',editorContentStatus);


            }

          this.document_name = localStorage.getItem('documentName');
          this.project_name = localStorage.getItem('projectName'); 

       
      },
      error => {
      }
    );
  }

  OpenSluglineEditor()
  {
    this.moduleInnerLoading = true;
    var divID = uuid.v4();
    //console.log("Fetch scenes Editor Content==>", '3');

    // this.editorContent = '<div class="divblottype_6" id="' + divID + '" data-block="scenetitle" data-scenetitle="1"><br></div>';
    // console.log(this.editorContent);
    this.loadEditor = true;
    this.moduleInnerLoading = false;

  }


  CreateScene(scene_id,slugline_id,scene_head,scene_div_id,sluglineNo)
  {

    // var final_scene_no=[];
    this.final_scene_no.push(sluglineNo)
    

    // alert(slugline_id);
    // alert(scene_head);
    // var divID = uuid.v4();
    console.log("sc ccccc",scene_head)
    this.editorContent = '<div class="divblottype_6" id="' + scene_div_id + '" data-block="scenetitle" data-scenetitle="'+scene_id+'">'+scene_head+'<br></div>';
    console.log("this is first entry div",this.editorContent)
    return this.final_scene_no;
  }

  CreateSceneAfter = (scene_id,slugline_id,scene_head,scene_div_id,sluglineNo) =>{
    // var final_scene_no=[];
    console.log("this is quil editor before",this.editorContent)
    this.final_scene_no.push(sluglineNo)
    
    this.editorContent += '<div class="divblottype_6" id="' + scene_div_id + '" data-block="scenetitle" data-scenetitle="'+scene_id+'">'+scene_head+'<br></div>';
    console.log("this is quil editor code",this.editorContent)
    return this.final_scene_no;

  }

  fetchScenes() {
    this.moduleInnerLoading = true;
    const user = this.authService.userValue;
    let businessId = user.id;
    this.projectService.fetchScenes(this.project_id, this.document_id)
      .subscribe(
        data => {
          //console.log("test:", data);
          if (data.success == true) {
            let count = data.scenesList.length;
            this.compscenes = data.scenesList;
            if (count > 0) {
              let dbScenesObject = data.scenesList[count - 1];
              let scenesList;
              this.script_created_at = dbScenesObject.script_created_at;//document table - script_created_at column
              try {
                scenesList = JSON.parse(dbScenesObject.scenesList);
              } catch (e) {
                scenesList = dbScenesObject.scenesList;
              }
              this.dbScenesObject = dbScenesObject;
              this.scenesList = scenesList;
              this.compscenes = scenesList;
              console.log('scene list',scenesList);
              console.log('dbScenesObject list',dbScenesObject);
              console.log('dbScenesObject list',this.script_created_at);
              //console.log(scenesList);
              
              this.editorContent = "";
              if (this.scenesList != undefined) {
                if (this.scenesList.length > 0) {
                  for (let [key, sceneObject] of Object.entries(scenesList)) {
                    if (sceneObject['htmlcontent'] != undefined) {
                      //console.log("encrypted==>", sceneObject['encrypted']);
                      if (sceneObject['encrypted'] != undefined) {
                        this.editorContent += this.EncryptService.get(environment.wpsEncryptKey, sceneObject['htmlcontent']);
                      } else {
                        this.editorContent += sceneObject['htmlcontent'];
                      }
                    //  console.log(this.editorContent);
                      //  this.editorContent = '<div class="divblottype_6" data-block="scenetitle" id="1b35f666-aecc-41a0-aad6-e72ea4986547e" data-scenetitle="1">Bigg Boss Season 4 - Week 1</div><div class="divblottype_0" data-block="slugline" id="1b35f666-aecc-41a0-aad6-e72ea487614e" data-slugline="1">INT. VIJAY TV SET - DAY</div><div class="divblottype_1" data-block="action" data-revision="Y" id="4ba7d2fe-311b-415c-8b08-815f43209b52">Introduction of all celebrities participating in the show <span class="with-highlight" id="el5f85bab008c336472a7e88da" data-color="#007ACC" style="color: rgb(0, 122, 204); cursor: pointer;">empty chairs</span></div><div class="divblottype_2" data-block="character" id="6f430772-25a8-4b05-a947-f01022b88439">KAMAL HAASAN</div><div class="divblottype_4" data-block="dialogue" id="a7d88723-44c3-4ae5-94f2-616a2b6eef0a">Welcome back to Bigg Boss - Season 4</div><div class="divblottype_1" data-block="action" id="9189b4ea-9257-4d82-b5c7-c9f6b9df5a81"><br></div><div class="divblottype_0" data-block="slugline" id="4ef6e268-a919-4272-9326-d1c3b435bb63" data-slugline="2">INT. VIJAY TV SET - AFTERNOON</div><div class="divblottype_1" data-block="action" id="4ba7d2fe-311b-415c-8b08-8fdghjjh52">2nd SL Introduction of all celebrities participating in the show</div><div class="divblottype_6" data-block="scenetitle" id="1bdfgr66-aecc-41a0-aad6-e72ea4986547e" data-scenetitle="2">Bigg Boss Season 4 - Week 2</div><div class="divblottype_0" data-block="slugline" id="1b387996-aecc-41a0-aad6-e72ea487614e" data-slugline="3">INT. VIJAY TV SET - NIGHT</div><div class="divblottype_1" data-block="action" id="4ba7d2fe-311b-415c-8b08-815f423efr552">Dance program of all celebrities participating in the show</div>';
                      //console.log("Fetch scenes Editor Content==>", '0');
                    }
                  }
                } else {
                  var divID = uuid.v4();
                //console.log("Fetch scenes Editor Content==>", '1');

                  this.editorContent = '<div class="divblottype_6" id="' + divID + '" data-block="scenetitle" data-scenetitle="1"><br></div>';
                }

              } else
               {
                var divID = uuid.v4();
                //console.log("Fetch scenes Editor Content==>", '2');

                this.editorContent = '<div class="divblottype_6" id="' + divID + '" data-block="scenetitle" data-scenetitle="1"><br></div>';
              }
              // console.log("Fetch scenes Editor Content==>", this.editorContent);
              //console.log(this.editorContent);
            } else {
              var divID = uuid.v4();
              //console.log("Fetch scenes Editor Content==>", '3');

              this.editorContent = '<div class="divblottype_6" id="' + divID + '" data-block="scenetitle" data-scenetitle="1"><br></div>';
            }
          }
          //sample content to load and test
          //this.editorContent = '<div class="divblottype_6" data-block="scenetitle" id="1b35f666-aecc-41a0-aad6-e72ea4986547e" data-scenetitle="1">Bigg Boss Season 4 - Week 1</div><div class="divblottype_0" data-block="slugline" id="1b35f666-aecc-41a0-aad6-e72ea487614e" data-slugline="1">INT. VIJAY TV SET - DAY</div><div class="divblottype_1" data-block="action" data-revision="Y" id="4ba7d2fe-311b-415c-8b08-815f43209b52">Introduction of all celebrities participating in the show <span class="with-highlight" id="el5f85bab008c336472a7e88da" data-color="#007ACC" style="color: rgb(0, 122, 204); cursor: pointer;">empty chairs</span></div><div class="divblottype_2" data-block="character" id="6f430772-25a8-4b05-a947-f01022b88439">KAMAL HAASAN</div><div class="divblottype_4" data-block="dialogue" id="a7d88723-44c3-4ae5-94f2-616a2b6eef0a">Welcome back to Bigg Boss - Season 4</div><div class="divblottype_1" data-block="action" id="9189b4ea-9257-4d82-b5c7-c9f6b9df5a81"><br></div><div class="divblottype_0" data-block="slugline" id="4ef6e268-a919-4272-9326-d1c3b435bb63" data-slugline="2">INT. VIJAY TV SET - AFTERNOON</div><div class="divblottype_1" data-block="action" id="4ba7d2fe-311b-415c-8b08-8fdghjjh52">2nd SL Introduction of all celebrities participating in the show</div><div class="divblottype_6" data-block="scenetitle" id="1bdfgr66-aecc-41a0-aad6-e72ea4986547e" data-scenetitle="2">Bigg Boss Season 4 - Week 2</div><div class="divblottype_0" data-block="slugline" id="1b387996-aecc-41a0-aad6-e72ea487614e" data-slugline="3">INT. VIJAY TV SET - NIGHT</div><div class="divblottype_1" data-block="action" id="4ba7d2fe-311b-415c-8b08-815f423efr552">Dance program of all celebrities participating in the show</div>';
          this.loadEditor = true;
          this.moduleInnerLoading = false;


          let allCharacters = [];
          let allCharArry = [];

          for(let eachScChar of this.scenesList) {
            allCharacters.push(eachScChar.characters);
          }
          
          
          var TotalCharacters = [];
          for(let c=0; c<allCharacters.length; c++) {
            for(let d=0; d<allCharacters[c].length; d++) {
              var characterDataFound = TotalCharacters.find(e => e.character === allCharacters[c][d].character);
              if(!characterDataFound) {
                allCharArry.push(allCharacters[c][d]);
                TotalCharacters.push(allCharacters[c][d]);
              }
            }
          }
          
          this.charcter = allCharArry.sort((a, b) => a.castId - b.castId);    // SORTED CHARACTERS

        

          for(let eachScLocation of this.scenesList) {
            for(let element of eachScLocation.locations)
            {
            this.alllocationArry.push(element);
            }
          }

          this.sluglinelocations = this.alllocationArry.filter((v, i, a) => a.indexOf(v) === i);

          
        }
      );
        console.log("this is multiple times working")
     // console.log('editer content',this.editorContent);
  }
  updateUserChanged(userChangedContent: boolean) {
    //console.log("updateUserChanged called");
    this.userChanged = userChangedContent;
  }
  saveScenesScript = (scenesObject :any) =>{
    this.moduleInnerLoading =true;
   
    var localHtmlContent='';
    var second='';
    var final_Objects=[];

    // scenesObject.forEach(element => {
      //   if(element.scene_id != ''){
    //     console.log("this is element1",element.htmlcontent)
    //     second=this.EncryptService.get(environment.wpsEncryptKey,element.htmlcontent);
    //     console.log("this is final element",second)
    //     localHtmlContent += second;
    //   }
    // });
    console.log("Objects",scenesObject)
    console.log("this is scene number slugkine number",this.final_scene_no)
    var q=0;
    for(var i=0;i<scenesObject.length;i++){
      console.log("first entry")
      if(scenesObject[i].scene_id != ''){
        console.log("this is element1",scenesObject[i].htmlcontent)
        second=this.EncryptService.get(environment.wpsEncryptKey,scenesObject[i].htmlcontent);
        console.log("this is final element",second)
        localHtmlContent += second;
          console.log("tis is length",this.final_scene_no.length)


          for(var h=0;h<this.final_scene_no.length;h++){
            if(q==h){
              scenesObject[i].extraSluglineSceneNumber=this.final_scene_no[h].sceneNumber
              scenesObject[i].extraSluglineSluglineNumber=this.final_scene_no[h].sluglineNumber
              console.log("enter")
            }
            console.log("enyterd",this.final_scene_no[h])
          }
          final_Objects.push(scenesObject[i])
          console.log("this is save function intermediate",final_Objects)
        q=q+1;
      }
    }
    // console.log("second function created",final_Objects)
    // return false;
    this.projectService.saveExtraSlugline(final_Objects,this.document_id)
    .subscribe(
      data =>{
        console.log(data.message);
        this.moduleInnerLoading =false;
        this.toastr.success('Success','Saved Successfully',{timeOut: 3000, closeButton: true, progressBar: true})
        this.fetchDocumentById();
      },
      err =>{
        
      }
      )
    }
  saveScenes(scenesObject: any) {
    // alert();
    //console.log("saveScenes function in editor comp");
    //console.log(this.compscenes, scenesObject);
    console.log("this is editorcontent",this.editorContent)
    console.log("this is save scenes",scenesObject)
    console.log("this is scene number after save",this.final_scene_no)
    // this.editorContent=''
    console.log("this is editor content",this.editorContent)
    var localHtmlContent='';
    var second='';
    var final_Objects=[];
    // scenesObject.forEach(element => {
    //   if(element.scene_id != ''){
    //     console.log("this is element1",element.htmlcontent)
    //     second=this.EncryptService.get(environment.wpsEncryptKey,element.htmlcontent);
    //     console.log("this is final element",second)
    //     localHtmlContent += second;
    //   }
    // });

    for(var i=0;i<scenesObject.length;i++){
      console.log("first entry")
      if(scenesObject[i].scene_id != ''){
        final_Objects.push(scenesObject[i])
        console.log("this is element1",scenesObject[i].htmlcontent)
        second=this.EncryptService.get(environment.wpsEncryptKey,scenesObject[i].htmlcontent);
        console.log("this is final element",second)
        localHtmlContent += second;
      }
    }

    console.log("this is encrypt data",localHtmlContent)
    console.log("this is finaly objects created",final_Objects)
    // this.editorContent=this.EncryptService.get(environment.wpsEncryptKey,localHtmlContent);
    // console.log("this is final out put",this.editorContent)

    this.editorContent = localHtmlContent;
    // console.log("this is element first save scenec",this.editorContent)
    // console.log("this is entry of finsl output",this.compscenes[0])
    return false;
    this.compscenes.forEach((element, index) => {
      //console.log("scenesList :", element.scene_body);
      //console.log("scenesObject :", scenesObject[index].scene_body);

      element.scene_body.forEach((element_1, index_1) => {

        //console.log(element_1.slugline_id,"=============",scenesObject[index].scene_body[index_1].slugline_id)
        if (element_1.slugline_id == scenesObject[index]?.scene_body[index_1]?.slugline_id) {
          Object.assign(scenesObject[index].scene_body[index_1], { slugline_locations: element_1.slugline_locations });
        }
        else {
          //console.log("SLid doesnt match");
        }
      });

      //console.log(scenesObject);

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
            //console.log(data);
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
            //console.log(data);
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
    
    //console.log("openrevision popup in editor component===>" + contentId);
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
          //console.log("rev scene id matched");
          for (let [keySlugline, sluglineObject] of Object.entries(sceneObject['scene_body'])) {
            if (sluglineObject['slugline_id'] == sluglineId) {
              //console.log("rev slugline id matched");
              for (let [keyDiv, sluglineBodyObject] of Object.entries(sluglineObject['slugline_body'])) {
                if (sluglineBodyObject['div_id'] == contentId) {
                  //console.log("rev div id matched");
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
    console.log("divId==>", contentId, "<==parentSluglineId==>", sluglineId, "<==parentSceneId==>", sceneId, currentElementHTML, "<==selectedRevisionId==>", selectedRevisionId);
    const revmodal = this.modalService.open(SluglineRevisionModalComponent, { ariaLabelledBy: 'modal-basic-title', centered: true });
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
      
      
      
      //console.log(result, result.divId, result.selectedContent);
      //result.selectedRevision
      selection.index += result.selectedContent.length - currentElementHTML.length; // update the selection index if the content is changed
      this.popupOpened = false;
      
      //console.log("before updating revision content in json - while close popup", this.scenesList, sceneId, sluglineId, contentId);
      //To get latest content editor - when closing popup
      this.editorComponentInstance.generateJsonObject(this.editorComponentInstance.editorInstance.quillEditor, this.EncryptService);
      
      //console.log("before generating==>", this.scenesList);
      //To get latest content editor - when closing popup
      this.scenesList = this.editorComponentInstance.generatedSceneJsonObject;
      //console.log("after generating==>", this.scenesList);
      

      if (this.scenesList != undefined) {
        for (let [key, sceneObject] of Object.entries(this.scenesList)) {
          if (sceneObject['scene_id'] == sceneId) {
            //console.log("scene id matched");
            if (sceneObject['encrypted'] != undefined) {
              sceneObject['encrypted'] = "Y";
              sceneObject['htmlcontent'] = this.EncryptService.set(environment.wpsEncryptKey, this.replaceSceneHtmlContent(this.EncryptService.get(environment.wpsEncryptKey, sceneObject['htmlcontent']), result.divId, result.selectedContent, result.action));
            } else {
              sceneObject['htmlcontent'] = this.replaceSceneHtmlContent(sceneObject['htmlcontent'], result.divId, result.selectedContent, result.action);
            }
            for (let [keySlugline, sluglineObject] of Object.entries(sceneObject['scene_body'])) {
              if (sluglineObject['slugline_id'] == sluglineId) {
                //console.log("slugline id matched");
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
                    //console.log("div id matched");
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

      //console.log("After updating revision content in json", this.scenesList);

      //console.log("Content", this.editorContent);

      var editorFullHTML = "";
      for (let [key, sceneObject] of Object.entries(this.scenesList)) {
        if (sceneObject['htmlcontent'] != undefined) {
          //console.log("encrypted==>", sceneObject['encrypted']);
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
      //console.log("After replace revision content", editorFullHTML);
      //this.userChanged = true;
      this.saveScenes(this.scenesList);//save changed content to DB

    }, (reason) => {
      this.popupOpened = false;
      this.setCursorPosition(selection, contentId);
      //console.log('Err!', reason);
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
        console.log("updateScriptToNonscript: ", data);
      });
  }

  ngAfterViewInit() {
    //console.log("ngAfterViewInit called");
    var parentObject = this;
    $(document).on("click.revisionevent", '#screenPlayEditorDiv div.divblottype_1, #screenPlayEditorDiv div.divblottype_4', function () {
      var currentElementId = $(this).attr('id');
      var currentElementHTML = $(this).html();
      var parentSluglineId = $(this).prevAll(".divblottype_0").first().attr('id');
      var parentSceneId = $(this).prevAll(".divblottype_6").first().attr('id');
      //console.log("divId==>", currentElementId, "<==parentSluglineId==>", parentSluglineId, "<==parentSceneId==>", parentSceneId, currentElementHTML);
      parentObject.openrevision(currentElementId, parentSluglineId, parentSceneId, currentElementHTML);
    });
  }

  ngAfterViewChecked() {  
    if(!this.firstFileImport) {
      console.log("firstFileImport", this.firstFileImport);
      SluglineStoryeditorComponent.checkScriptFormat(this.editorComponentInstance.editorInstance.quillEditor, 'onSelectionChange', true);
    }
  }
  ngOnDestroy() {
    //console.log("ngOnDestroy called");
    $(document).off('click.revisionevent', '#screenPlayEditorDiv div.divblottype_1, #screenPlayEditorDiv div.divblottype_4');
  }

  fileImportSelected(anyObject: any) {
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
    if(typeof element.Text[0] == "string") {
      return element.Text[0];
    }
    else if(typeof element.Text[0] == "object" && Object.keys(element.Text).length > 0) { //revisionID processing
      element.Text.filter((item)=> {
        if(!this.isNullOrUndefined(item?._))
          return sluglineImportText += item?._;
      });
      return sluglineImportText;
    }
    else {
      return element.Text[0];
    }
  }
  BindImportData(GetImportData) {
    this.moduleInnerLoading = true;    

    console.log('document import sample',GetImportData);
    var importData = GetImportData.FinalDraft.Content[0].Paragraph;
    this.BindImport = '<div class="divblottype_6" data-block="scenetitle" id="ST_' + uuid.v4() + '" data-scenetitle="1">Scene Heading 1</div>'
    
    importData.forEach((element, index) => {
      var data = [];
      data.push(element);
      var divID = uuid.v4();
      // let checkKeyPresenceInArray = key => arrrdata.some(obj => Object.keys(obj).includes(key));
     // var isKeyPresent = this.checkKeyPresenceInArray(data, 'Text');
      if (Object.keys(data[0]).includes("Text")) {
        let curText = this.getSluglineImportText(element);
        if (element.$.Type == "Scene Heading") {
          this.BindImport += '<div class="divblottype_0" data-block="slugline" id="SL_' + index + '_' + divID + '" data-sceneslugnumber="1.' + element.$.Number + '" data-slugline="' + element.$.Number + '">' + curText + '</div>';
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
      }
    });
    this.editorContent = this.BindImport;
    setTimeout(() => { //to display the slugline numbers from the imported file     
      this.firstFileImport = false;
      this.moduleInnerLoading = false;
    }, 100);   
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


 

  // PRINTING SCRIPT
  printToCart(printSectionId: string, projectName){

    /* let innerContents = document.getElementById(printSectionId).innerHTML;
    var str = "Name, Price\nApple, 2\nOrange, 3";
    var uri = 'data:text/pdf;charset=utf-8,' + innerContents;

    var downloadLink = document.createElement("a");
    downloadLink.href = uri;
    downloadLink.download = "scriptDownloaded.pdf";

    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink); */

    // window.print();
    // return false;
    let popupWindow
    let innerContents = document.getElementById(printSectionId).innerHTML;

 
    // popupWinindow = window.open('', '_blank', 'width=600,height=700,scrollbars=no,menubar=no,toolbar=no,location=no,status=no,titlebar=no');

    // var tab = document.getElementById(printSectionId);
    // var win = window.open('', '', 'height=700,width=700');
    // win.document.write(tab.outerHTML);
    // win.document.close();
    // win.print();
    // return false;

    // window.print();
    // return false;
    popupWindow = window.open('','_blank', 'height=700,width=900');
    // popupWindow.top.document.title('arabictitle.pdf');
    // popupWindow.document.title('sanceShow.pdf');
    popupWindow.document.open();
    popupWindow.document.write('<!DOCTYPE html><html><head><title>'+projectName+'</title><link rel="stylesheet" href="node_modules/bootstrap/dist/css/bootstrap.css"><link rel="stylesheet" type="text/css" href="src/assets/css/print.css" /></head><body onload="window.print()">' + innerContents + '</html>');

    popupWindow.document.write(`<style>
      .screenplayDiv {
        background-color: #f7f7f7;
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
        font-size: 12pt;
        line-height: 1.8;
        margin-left: auto;
        margin-right: auto;
        width: 100%;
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
    </style>`);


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
  charcter: any[]=[];
  sluglinelocations: any[]=[];
  sluglineTimesOfDay: any[]=[];
  fdx_format :any;

  calculateNumberOfLines(obj) {
  this.lineno = [];  // emptying ines array
  for (var k = 0; k < obj.length; k++) {

    let Divid = obj[k].div_id;
    this.lineno.push({ id: Divid, content: obj[k].content.en });
    // console.log(this.lineno[k])
  }

  //var count = 0;
  this.linelength = this.lineno.length;
  this.lines = 0;

  for (var j = 0; j < this.linelength; j++) {
    //  console.log(document.getElementById(this.lineno[j].id).offsetHeight);
    if(document.getElementById(this.lineno[j].id) !== null)
    {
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

  return (this.linessum+'/'+this.linedena);
       console.log('line numbering using line no',this.linescountroundvalue +'-'+this.linessum+'/'+this.linedena);
       console.log('testing');
}

}
