import { OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Component, ViewEncapsulation, ViewChild, Injectable, NgModule } from '@angular/core';
import { DocumentEditorComponent, PrintService } from '@syncfusion/ej2-angular-documenteditor';
import { NgbModal, ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { Router, ActivatedRoute } from '@angular/router';
import { ShareService } from '@app/shared/services/share.service';
import { AuthService } from '@app/shared/services/auth.service';
import { BreakdownService } from '@app/shared/services/breakdown.service';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { DomSanitizer } from '@angular/platform-browser'
import { ToastrService } from 'ngx-toastr';
import * as uuid from 'uuid';
import { ShotpopupComponent } from '../shot-divisions/shotpopup/shotpopup.component';
import { ShotDivisonService } from '@app/shared/services/shotdivision.service';
import { CdkDragDrop, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';
import { ShootingModalComponent } from '../shootingModal/shooting-modal.component';
import { EncrDecrService } from '@app/shared/services/encrypt.service';
import { environment } from '../../../../environments/environment';


// import * as $ from 'jquery';
declare var angular: any;
declare var $: any;
let labels = [];
var allScenesList;
let getlabelarr = {};
import {
  NavigationService,
  IMenuItem,
  IChildItem
} from '@app/shared/services/navigation.service';
import { ShootingScheduleService } from '@app/shared/services/shooting-schedule.service';

var classname = [document.getElementsByClassName("cs_title")];

@Component({
  selector: 'app-shot-divisions',
  templateUrl: './shot-divisions.component.html',
  styleUrls: ['./shot-divisions.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
@Injectable({
  providedIn: 'root'
})


export class ShotDivisionsComponent implements OnInit {
  sortOrders: string[] = ["Year", "Title", "Author"];
  selectedSortOrder: string = "Sort by...";
  ListView = false;
  ScriptView = true;
  loading = false;
  stringifiedData: any;
  content0: string = "";
  selectedText: string = '';
  Scenes: any = this.share.scenesList;
  scenesList: any;
  choosenSlugLine: any;
  project_id: string = "";
  document_id: string = "";
  screenplay_id: string = "";
  Highlightindex: any;

  allScenesList: any = [];
  selectedSceneId: any;
  selectedSceneDetails: any;
  sluglinesList: any;
  selectedSlugline: any;
  selectedSluglineIndex: number;
  selectedSluglineContent: any = "";
  selectedSluglineCharacters: any;
  selectedSluglineElements: any;
  moduleInnerLoading: boolean = false;
  elementList = new Map<String, any>();
  elementmembers: any;
  numbers = [];
  Scene: any;
  show: boolean = false;
  showoptions: boolean = false;
  selectedValue: string;
  SlugLine: any;
  checked = false;
  sceneWrapper: any;
  getlines: any;
  getlabelarr: any;
  Title: any;
  Titles: any;
  SluglineHeading: string;

  SD_scene_id: string;
  SD_slugline_id: string;

  listviewlines: any;
  sceneposition: string;
  sluglineposition: string;
  selectedSceneName: string;
  updateposision: any[];
  _serviceData: any[];


  @ViewChild('document_editor')
  public documentEditor: DocumentEditorComponent;
  SluglineShootlocations: any;
  constructor(
    private modalService: NgbModal,
    private share: ShareService,
    private authService: AuthService,
    private BreakdownService: BreakdownService,
    private sanitized: DomSanitizer,
    private router: Router,
    private navigationService: NavigationService,
    private Activatedroute: ActivatedRoute,
    private toastr: ToastrService,
    private ShotDivisonService: ShotDivisonService,
    protected shootingScheduleService: ShootingScheduleService,
    private EncryptService: EncrDecrService

  ) {

  }

  ngOnInit(): void {
    // debugger
    this.project_id = localStorage.getItem('projectId');
    this.document_id = localStorage.getItem('documentId');
    this.check();
    this.GetBreakdownData();
    //   this.Activatedroute.paramMap.subscribe(params => {
    //     this.project_id = params.get('project_id');
    //     this.document_id = params.get('document_id');
    // })
    this.navigationService.publishNavigationChange(this.project_id, this.document_id);


  }
  // drop(event: CdkDragDrop<string[]>) {
  //   moveItemInArray(this.listviewlines, event.previousIndex, event.currentIndex);
  //   console.log(this.listviewlines, (event.previousIndex+1), (event.currentIndex+1), event)



  // }

  drop(event: CdkDragDrop<string[]>) {
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
      this.updateposision = event.container.data;
      console.log(this.updateposision, event.previousIndex, event.currentIndex);
      this.updateposision.forEach(function (value, index) {
        value.SLPosition = (index + 1);
      });

      // for (var i = 0; i <= this.updateposision.length; i++) {

      //   console.log(this.updateposision[i].SLPosition);
      //  this.updateposision[i].SLPosition = (i + 1);
      //  console.log(this.updateposision[i].SLPosition);

      // }
      // console.log(this.updateposision);

      if (this.updateposision) {
        this.ShotDivisonService.UpdateSDPosition(this.updateposision)
          .subscribe(
            data => {
              console.log(data);
              if (data.success == true) {
                this.toastr.success(data.message, 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
              }
              this.moduleInnerLoading = false;
            }
          );
      }

    }
  }

  check() {
    if (this.project_id == null && this.document_id == null) {
      this.router.navigate(['/projects/'])
    } else if (this.document_id == null) {
      this.router.navigate(['/projects/', this.project_id, 'documents'])
      this.toastr.error("Please Select a Document", '', { timeOut: 3000, closeButton: true, progressBar: true });
    }
  }
  GetBreakdownData() {

    const user = this.authService.userValue;
    let userId = user.id;
    //let userId = '5f65f1dbd07bec2f09f10ac3';
    //"5f70c1a22712e3252e8190be", "5f7acfd016b3442212751351"
    // this.BreakdownService.FetchSceneNameList("5f71a222e1dfaa46e6e1aa56", "5f9d5f8c0271193888489dbd")
    this.BreakdownService.FetchSceneNameList(this.project_id, this.document_id)
      .subscribe(
        data => {
          console.log('GetBreakdownData', data);
          if (data.success == true) {
            let count = data.scenesList.length;
            if (count > 0) {
              let dbScenesObject = data.scenesList[count - 1];

              try {
                allScenesList = JSON.parse(dbScenesObject.scenesNameList);
              } catch (e) {
                allScenesList = dbScenesObject.scenesNameList;
              }

              console.log('allScenesList', allScenesList);
              for (let [key, sceneObject] of Object.entries(allScenesList)) {
                this.allScenesList.push({ value: sceneObject['sceneId'], viewValue: sceneObject['sceneName'] });
                if (!this.selectedSceneId) {
                  this.selectedSceneId = sceneObject['sceneId'];
                  this.selectedSceneName = sceneObject['sceneName'];
                  var index = allScenesList.findIndex(x => x.sceneId === this.selectedSceneId);
                  this.sceneposition = index + 1;
                  console.log(this.sceneposition);
                  //To-do: call API to get scene details
                  this.GetSceneInfo();
                }
                //console.log(sceneObject['sceneName'], sceneObject['sceneId']);
              }
            }

          }
        }
      );
  }
  GetSceneInfo() {

    const user = this.authService.userValue;
    let scene_id = this.selectedSceneId;
    this.SD_scene_id = scene_id;
    //"5f70c1a22712e3252e8190be", "5f7acfd016b3442212751351"
    // this.BreakdownService.FetchSceneInfobySceneId("5f71a222e1dfaa46e6e1aa56", "5f9d5f8c0271193888489dbd", scene_id)
    this.BreakdownService.FetchSceneInfobySceneId(this.project_id, this.document_id, scene_id)
      .subscribe(
        data => {
          console.log('GetSceneInfo', data);
          if (data.success == true) {
            let count = data.scenesList.length;
            if (count > 0) {
              let dbScenesObject = data.scenesList[count - 1];
              this.selectedSceneDetails = dbScenesObject;
              this.sluglinesList = dbScenesObject.scenesList.scene_body;
              this.selectedSluglineIndex = 0;
              this.selectedSlugline = this.sluglinesList[this.selectedSluglineIndex];//Assign first slugline
              this.getlines = this.selectedSlugline['slugline_body'];

              //Removing Header div from html content
              this.selectedSluglineContent = this.removeHeaderDiv(this.selectedSlugline['slugline_htmlcontent']);
              // this.selectedSluglineContent = this.sanitized.bypassSecurityTrustHtml(this.selectedSluglineContent);
              //Removing Header div from html content
              this.selectedSluglineCharacters = this.selectedSlugline['slugline_characters'];
              this.selectedSluglineElements = this.selectedSlugline['slugline_elements'];
              this.moduleInnerLoading = false;

              this.SD_slugline_id = this.selectedSlugline['slugline_id'];
              this.SluglineHeading = this.selectedSlugline['slugline_heading'].content.en;
              this.SluglineShootlocations = this.selectedSlugline['slugline_locations'];

              this.fetchShotdivision();

              var index = this.sluglinesList.findIndex(x => x.slugline_id === this.SD_slugline_id);
              this.sluglineposition = index + 1;
              console.log(this.sluglineposition);

            }
          }
        }
      );
  }
  removeHeaderDiv(slugline_htmlcontent) {
    //Removing Header div from html content
    var el = document.createElement('div');
    el.innerHTML = this.EncryptService.get(environment.wpsEncryptKey, this.selectedSlugline['slugline_htmlcontent']);
    el.querySelectorAll('div').forEach(function (item, index) {
      if (item.className == "divblottype_0") {
        item.parentNode.removeChild(item);
      }
    });

    return el.innerHTML;
    //Removing Header div from html content
  }
  public onFileOpenClick(): void {
    document.getElementById('open_sfdt').click();
  }
  public selectSlugLine(slugline_id: any) {

    this.choosenSlugLine = slugline_id;
    var index = 0;
    console.log(this.sluglinesList);
    for (let [key, slugline] of Object.entries(this.sluglinesList)) {
      if (slugline['slugline_id'] == slugline_id) {
        this.selectedSluglineIndex = index;
        this.selectedSlugline = slugline;
        //this.selectedSluglineContent = this.sanitized.bypassSecurityTrustHtml(this.selectedSlugline['slugline_htmlcontent']);
        //Removing Header div from html content
        this.SluglineHeading = this.selectedSlugline['slugline_heading'];
        console.log(this.SluglineHeading)
        this.selectedSluglineContent = this.removeHeaderDiv(this.selectedSlugline['slugline_htmlcontent']);
        // this.selectedSluglineContent = this.sanitized.bypassSecurityTrustHtml(this.selectedSluglineContent);
        //Removing Header div from html content
        this.selectedSluglineCharacters = this.selectedSlugline['slugline_characters'];
        this.selectedSluglineElements = this.selectedSlugline['slugline_elements'];
        this.moduleInnerLoading = false;
        this.SD_slugline_id = this.selectedSlugline['slugline_id'];
      }
      index++;
    };
    var slugindex = this.sluglinesList.findIndex(x => x.slugline_id === slugline_id);
    this.sluglineposition = slugindex + 1;
    console.log(this.sluglineposition);

    this.fetchShotdivision();
  }
  public sceneChange(selectedSceneId: any) {

    this.sceneposition;
    console.log("Scene changed==>", selectedSceneId);
    this.selectedSceneId = selectedSceneId;
    this.moduleInnerLoading = true;

    var index = allScenesList.findIndex(x => x.sceneId === this.selectedSceneId);
    this.sceneposition = index + 1;
    console.log(this.sceneposition);
    //To-do: call API to get scene details
    this.GetSceneInfo();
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
  showSelectedText(event: MouseEvent) {
    getlabelarr = {}; labels = [];
    this.Title = [];

    this.fetchShotdivision();

    var text = "";
    var startid = "";
    var endid = "";
    var i = 0;
    var startcount = 0;
    var endcount = 0;
    var totalcount = 0;
    var val = 0;
    console.log(event);

    var target = $(".ql-editor");
    var taggingClass = '.sceneTaggingSelector';
    this.sceneWrapper = target.find('.scene-wrapper');
    //if is click inside an tagging-selector popover or on a span that is already element return
    if (target.parents(taggingClass).length === 0 && !target.hasClass('with-highlight')) {
      var text = "", selection, range;

      selection = window.getSelection();
      console.log(typeof selection);
      if (selection) {
        if (selection.rangeCount > 0) {
          range = selection.getRangeAt(0);
          startid = range.startContainer.parentNode.id; endid = range.endContainer.parentNode.id;
          console.log(range);
          var starting = startid.split('_');
          var ending = endid.split('_');

          // if (starting[0] == 'tag') { startid = document.getElementById(startid).parentNode.id }
          // if (ending[0] == 'tag') { endid = document.getElementById(endid).parentNode.id }

          if (startid == "") { startid = range.startContainer.parentNode.offsetParent.id }
          if (endid == "") { endid = range.endContainer.parentNode.offsetParent.id }

          if (startid != "" && endid != "") {
            this.getlines.forEach(function (value, index) {
              // console.log(startid,endid,value.div_id, value.offset_height);
              if (startid == value.div_id) {
                startcount = index;
              }
              if (endid == value.div_id) {
                endcount = index;
              }
            });
            for (i = startcount; i <= endcount; i++) {
              console.log(this.getlines[i].div_id, this.getlines[i].offset_height);
              totalcount += this.getlines[i].offset_height;

            }
            if (this.listviewlines) {
              var len = this.listviewlines.length + 1;
            }
            // alert(len);
            getlabelarr = {
              SD_title: "SHOTDIV_" + this.sceneposition + '.' + this.sluglineposition + '.' + len,
              startid: startid,
              endid: endid,
              totalcount: totalcount
            }
            console.log(totalcount, getlabelarr)

            labels.push(getlabelarr);
            console.log(labels);
          }
          text = range.toString();
        }
      } else {
        selection = document.getSelection();
        if (selection && selection.type === "Text") {
          range = selection.createRange();
          // expand range to enclose any word partially enclosed in it
          range.expand("word");
          text = range.text;
        }
      }

      if (text && text !== '') {
        this.createTaggingSelector(text.trim(), range, null, "");
        //console.log("add tagging");
      }
    }
  }
  HighlightSD(count, event) {


    this.Highlightindex = count;

    $('.ql-editor>div').removeClass("highlight");
    $('.cs_title').removeClass('cs_title_Active');

    var element = $(event.target)
    element.addClass('cs_title_Active');
    var startid = "";
    var endid = "";
    var i = 0;
    var startcount = 0;
    var endcount = 0;
    var totalcount = 0;

    console.log(this.getlines)
    this.getlines.forEach(function (value, index) {
      // console.log(startid,endid,value.div_id, value.offset_height);
      if (count.startid == value.div_id) {
        startcount = index;
      }
      if (count.endid == value.div_id) {
        endcount = index;
      }
    });

    for (i = startcount; i <= endcount; i++) {
      // $('#'+this.getlines[i].div_id).css('background','#c3f4ff');
      // $('#'+this.getlines[i].div_id).addclass('hello');
      let SelectedID = document.getElementById(this.getlines[i].div_id);
      SelectedID.classList.add('highlight');
      console.log(this.getlines[i].div_id);
    }

  }
  createTaggingSelector(range, sceneElement, id, type) {
    const user = this.authService.userValue;
    let userId = user.id;
    //console.log(range, sceneElement, id, type);
    sceneElement.id = id;
    const modalRef = this.modalService.open(ShotpopupComponent, { ariaLabelledBy: 'modal-basic-title', size: 'lg' });
    //modalRef.componentInstance.model = new Company();
    modalRef.componentInstance.selectedSceneName = this.selectedSceneName;
    modalRef.componentInstance.selectedSceneCount = this.sluglineposition;
    modalRef.componentInstance.SluglineHeading = this.SluglineHeading;



    modalRef.componentInstance.selectedText = labels[0];
    modalRef.result.then((result) => {
      console.log(result[0], this.Title[0], labels, this.listviewlines);
      this.Title = labels;
      console.log(this.project_id, this.document_id, user.id, this.SD_scene_id, this.SD_slugline_id);
      let SD_data = [{
        slugline_id: this.SD_slugline_id,
        SDlistofslugline: [{
          shotFrom: 'Script',
          //SLPosition: (this.listviewlines.length + 1),
          shotType: result[0],
          ShotHighlight: this.Title[0],
        }]
      }];
      let MainData = {
        project_id: this.project_id,
        document_id: this.document_id,
        userId: user.id,
        scene_id: this.SD_scene_id,
        slugline_id: this.SD_slugline_id,
        shot_division_data: SD_data
      }
      console.log(MainData);

      this.ShotDivisonService.findAndUpdateShotDivision(MainData)
        .subscribe(
          data => {
            console.log('resultData', data);
          }
        );
      /*this.ShotDivisonService.findscript(this.project_id, this.document_id, user.id, this.SD_scene_id)
        .subscribe(
          data => {
            console.log('findscript', data.script);

            if (data.script == 0) {  // if script not exist it will save as new document
              let SD = [{
                slugline_id: this.SD_slugline_id,
                SDlistofslugline: [{
                  shotFrom: 'Script',
                  SLPosition: (this.listviewlines.length + 1),
                  shotType: result[0],
                  ShotHighlight: this.Title[0],
                }]
              }];

              let shotdivision = [{
                ShotDivision: SD,
                scene_id: this.SD_scene_id,
              }];

              $("#SL_heads").load(location.href + "#SL_heads");
              let MainData = {
                shotdivision: shotdivision,
                project_id: this.project_id,
                document_id: this.document_id,
                userId: user.id,
              }
              this.SaveShotDivision(MainData);
            }
            else if (data.script == 1) {
              let SD = {
                slugline_id: this.SD_slugline_id,
                SDlistofslugline: {
                  shotFrom: 'Script',
                  SLPosition: (this.listviewlines.length + 1),
                  shotType: result[0],
                  ShotHighlight: this.Title[0],
                }
              };

              let SD_Data = {
                shotdivision:SD,
                projectId:this.project_id,
                documentId:this.document_id,
                userId: user.id,
                scene_id:this.SD_scene_id,
              }

              this.listviewlines[0].shotList.ShotDivision.SDlistofslugline.push(SD.SDlistofslugline)
              // this.listviewlines[0].shotList.ShotDivision.push(SD)
              console.log("slugline-------",this.listviewlines)
              this.UpdateShotDivision(this.listviewlines, "slugline");
            }
            else if (data.script == 2) {
              let SD = [{
                slugline_id: this.SD_slugline_id,
                SDlistofslugline: [{
                  shotFrom: 'Script',
                  SLPosition: (this.listviewlines.length + 1),
                  shotType: result[0],
                  ShotHighlight: this.Title[0],
                }]
              }];

              let shotdivision = {
                ShotDivision: SD,
                scene_id: this.SD_scene_id,
              };

              let SD_Data = {
                shotdivision:shotdivision,
                projectId:this.project_id,
                documentId:this.document_id,
                userId: user.id,
              }
              console.log("update scene---------" ,SD_Data)
              this.UpdateShotDivision(SD_Data, "scene");
            }
            else if (data.script == 3) {
              let SD = [{
                slugline_id: this.SD_slugline_id,
                SDlistofslugline: [{
                  shotFrom: 'Script',
                  SLPosition: (this.listviewlines.length + 1),
                  shotType: result[0],
                  ShotHighlight: this.Title[0],
                }]
              }];

              let shotdivision = {
                ShotDivision: SD,
                scene_id: this.SD_scene_id,
              };

              let SD_Data = {
                shotdivision:shotdivision,
                projectId:this.project_id,
                documentId:this.document_id,
                userId: user.id,
              }
              console.log("update new slugline---------" ,SD_Data)
              this.UpdateShotDivision(SD_Data, "NewSlugline");
            }
          }
        );*/

      // this.Title = labels;

      // if (this.listviewlines.length <= 0) {
      //   // let SDlistofslugline=[{
      //   //   shotFrom: 'Script',
      //   //   SLPosition: (this.listviewlines.length + 1),
      //   //   shotType: result[0],
      //   //   ShotHighlight: this.Title[0],
      //   // }];

      //   // let sluglinelist = [{
      //   //   slugline_id: this.SD_slugline_id,
      //   //   SDlistofslugline:SDlistofslugline,
      //   // }];

      //   let SD = [{
      //     slugline_id: this.SD_slugline_id,
      //     SDlistofslugline: [{
      //       shotFrom: 'Script',
      //       SLPosition: (this.listviewlines.length + 1),
      //       shotType: result[0],
      //       ShotHighlight: this.Title[0],
      //     }]
      //   }];

      //   let shotdivision = [{
      //     ShotDivision: SD,
      //     scene_id: this.SD_scene_id,
      //   }];
      //   //this.stringifiedData = JSON.stringify({ shotType: result, ShotHighlight: this.Title });
      //   // console.log("With Stringify :", this.stringifiedData);
      //   // console.log(shotdivision);
      //   $("#SL_heads").load(location.href + "#SL_heads");
      //   let MainData = {
      //     shotdivision: shotdivision,
      //     project_id: this.project_id,
      //     document_id: this.document_id,
      //     userId: user.id,
      //     // scene_id: this.SD_scene_id,
      //     // slugline_id: this.SD_slugline_id,
      //   }
      //   this.SaveShotDivision(MainData);
      // }
      // else {
      //   // let SD = {
      //   //   shotFrom: 'Script',
      //   //   SLPosition: (this.listviewlines.length + 1),
      //   //   shotType: result[0],
      //   //   ShotHighlight: this.Title[0],
      //   // };
      //   let SD = {
      //     slugline_id: this.SD_slugline_id,
      //     SDlistofslugline: [{
      //       shotFrom: 'Script',
      //       SLPosition: (this.listviewlines.length + 1),
      //       shotType: result[0],
      //       ShotHighlight: this.Title[0],
      //     }]
      //   };
      //   // this.listviewlines[0].shotList[0].ShotDivision[0].SDlistofslugline.push(SD)
      //   this.listviewlines[0].shotList[0].ShotDivision.push(SD)

      //   let updateMainData = this.listviewlines[0].shotList[0].ShotDivision;
      //   this.UpdateShotDivision(this.listviewlines);

      // }
      console.log(this.listviewlines);

    }, (reason) => {
      console.log('Err!', reason);

    });

  }
  SaveShotDivision(MainData) {
    this.loading = true;
    this.ShotDivisonService.SaveShotDivision(MainData)
      .subscribe(
        data => {
          //console.log(data);
          if (data.success == true) {
            this.toastr.success(data.msg, 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });

            this.fetchShotdivision();
          }
          this.loading = false;


        },
        error => {
          //this.toastr.error('Something went wrong. Try again later', 'Error!', { timeOut: 3000, closeButton: true, progressBar: true });
          this.loading = false;
        });
  }

  UpdateShotDivision(updateMainData, mode) {
    this.loading = true;
    this.ShotDivisonService.UpdateShotDivision(updateMainData, mode)
      .subscribe(
        data => {
          //console.log(data);
          if (data.success == true) {
            this.toastr.success(data.msg, 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });

            this.fetchShotdivision();
          }
          this.loading = false;
        },
        error => {
          this.loading = false;
        });
  }
  mufunction() {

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
  ChangeSortOrder(newSortOrder: string) {
    this.selectedSortOrder = newSortOrder;
    // alert(this.selectedSortOrder);
  }
  fetchShotdivision() {
    const user = this.authService.userValue;

    this.ShotDivisonService.findShotDivision(this.project_id, this.document_id, user.id, this.SD_slugline_id, this.SD_scene_id)
      .subscribe(
        data => {
          console.log('Get_SD_Info', data.shotDivisionList);
          this.listviewlines = data.shotDivisionList;
          console.log(this.listviewlines.length)
        }
      );
  }
  ShowScriptView() {
    this.ListView = false;
    this.ScriptView = true;
  }
  ShowListView() {



    this.ListView = true;
    this.ScriptView = false;
  }
  AddNewShot() {
    const user = this.authService.userValue;
    let userId = user.id;
    const modalRef = this.modalService.open(ShotpopupComponent, { ariaLabelledBy: 'modal-basic-title', size: 'lg' });
    modalRef.componentInstance.selectedText = labels[0];
    modalRef.result.then((result) => {

      this.Title = labels;
      let shotdivision = { shotType: result[0], ShotHighlight: this.Title[0], shotFrom: 'Non-Script' };
      this.stringifiedData = JSON.stringify({ shotType: result, ShotHighlight: this.Title });

      $("#SL_heads").load(location.href + "#SL_heads");
      let MainData = {
        project_id: this.project_id,
        document_id: this.document_id,
        userId: userId,
        scene_id: this.SD_scene_id,
        slugline_id: this.SD_slugline_id,
        SLPosition: (this.listviewlines.length + 1)
      }
      //console.log(shotdivision);
      this.SaveShotDivision(MainData);

    }, (reason) => {
      console.log('Err!', reason);

    });
  }
  EditShotDivision(list) {
    const user = this.authService.userValue;
    let userId = user.id;
    const modalRef = this.modalService.open(ShotpopupComponent, { ariaLabelledBy: 'modal-basic-title', size: 'lg' });
    modalRef.componentInstance.selectedText = list;
    modalRef.componentInstance.DataMode = 'Edit';
    modalRef.result.then((result) => {

      this.Title = labels;
      let shotdivision = { shotType: result[0], ShotHighlight: this.Title[0], shotFrom: 'Non-Script' };
      this.stringifiedData = JSON.stringify({ shotType: result, ShotHighlight: this.Title });

      $("#SL_heads").load(location.href + "#SL_heads");
      let MainData = {
        project_id: this.project_id,
        document_id: this.document_id,
        userId: userId,
        scene_id: this.SD_scene_id,
        slugline_id: this.SD_slugline_id,
      }
      //console.log(shotdivision);
      this.SaveShotDivision(MainData);

    }, (reason) => {
      console.log('Err!', reason);

    });
  }

  openFormModal(sluglineid) {
    this.modalService.open(ShootingModalComponent, { ariaLabelledBy: 'modal-basic-title' })
    .result.then((result) => {
      if(result != 'close') {
        //this.getAllProjects();
        console.log(result[0].loc_name , sluglineid); 
        sluglineid.shootloctaion = result[0].loc_name;
        //this.selectedSlugline = sluglineid;
        // console.log(sluglineid);
        // console.log(this._serviceData);
        // var locData = this._serviceData[0].dayunassigned;
        var locData = this._serviceData;
        this.shootingScheduleService.updateshootingscheduleById('5fd319f45a6a5c12f9ed41c3', locData)
        .subscribe(
          data => {
          if(data.success == true) {
              this.toastr.success(data.msg, 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
              this.GetSceneInfo();
          }
          this.loading = false;
      },
      error => {
          this.toastr.error('Something went wrong. Try again later', 'Error!', { timeOut: 3000, closeButton: true, progressBar: true });
          this.loading = false;
      });
      }
    }, (reason) => {
      console.log('Err!', reason);
    });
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

