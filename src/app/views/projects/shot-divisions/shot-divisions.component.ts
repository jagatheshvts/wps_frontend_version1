import { OnInit, ChangeDetectionStrategy } from "@angular/core";
import {
  Component,
  ViewEncapsulation,
  ViewChild,
  Injectable,
  NgModule,
} from "@angular/core";
import {
  DocumentEditorComponent,
  PrintService,
} from "@syncfusion/ej2-angular-documenteditor";
import { NgbModal, ModalDismissReasons } from "@ng-bootstrap/ng-bootstrap";
import { Router, ActivatedRoute } from "@angular/router";
import { ShareService } from "@app/shared/services/share.service";
import { AuthService } from "@app/shared/services/auth.service";
import { BreakdownService } from "@app/shared/services/breakdown.service";
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from "@angular/forms";
import { DomSanitizer } from "@angular/platform-browser";
import { ToastrService } from "ngx-toastr";
import * as uuid from "uuid";
import { ShotpopupComponent } from "../shot-divisions/shotpopup/shotpopup.component";
import {ImagePopupComponent} from "./image-popup/image-popup.component"
import { ShotDivisonService } from "@app/shared/services/shotdivision.service";
import {
  CdkDragDrop,
  moveItemInArray,
  transferArrayItem,
} from "@angular/cdk/drag-drop";
import { ShootingModalComponent } from "../shootingModal/shooting-modal.component";
import { ShotConfirmationModalComponent } from "../shot-divisions/shot-confirmation-modal/shot-confirmation-modal.component";
import { EncrDecrService } from "@app/shared/services/encrypt.service";
import { environment } from "../../../../environments/environment";
import { ProjectService } from "@app/shared/services/project.service";
// import { AssignlocationService } from '@app/shared/services/assignlocation.service';

// import * as $ from 'jquery';
declare var angular: any;
declare var $: any;
let labels = [];
var allScenesList;
let getlabelarr = {};
import {
  NavigationService,
  IMenuItem,
  IChildItem,
} from "@app/shared/services/navigation.service";
import { ShootingScheduleService } from "@app/shared/services/shooting-schedule.service";
import { DriveImageRemovePopupComponent } from "./drive-image-remove-popup/drive-image-remove-popup.component";

var classname = [document.getElementsByClassName("cs_title")];

@Component({
  selector: "app-shot-divisions",
  templateUrl: "./shot-divisions.component.html",
  styleUrls: ["./shot-divisions.component.scss"],
  encapsulation: ViewEncapsulation.None,
})
@Injectable({
  providedIn: "root",
})
export class ShotDivisionsComponent implements OnInit {
  sortOrders: string[] = ["Year", "Title", "Author"];
  selectedSortOrder: string = "Sort by...";
  ListView = false;
  ScriptView = true;
  loading = false;
  stringifiedData: any;
  content0: string = "";
  selectedText: string = "";
  Scenes: any = this.share.scenesList;
  scenesList: any;
  choosenSlugLine: any;
  project_id: string = "";
  document_id: string = "";
  document_name: string = "";
  project_name: string = "";
  screenplay_id: string = "";
  Highlightindex: any;
  listviewlines_test: any;
  newShotCount: any;
  testindex: 0;

  AllSceneCount: any = [];
  allScenesList: any = [];
  scenelistarr: any;
  selectedSceneId: any;
  selectedSceneDetails: any;
  selectedSceneList: any;
  sluglinesList: any;
  selectedSlugline: any;
  selectedSluglineIndex: number;
  selectedSluglineContent: any = "";
  selectedSluglineSynopsis: any = "";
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
  removedHeaderHtml: string = "";

  scriptModified = false; 
  
  sceneId: string;
  sluglineId: string;

  listviewlines: any;
  sceneposition: string;
  sluglineposition: string;
  selectedSceneName: string;
  updateposision: any[];
  _serviceData: any[];
  assignedlocation: string = "";
  location: string = "";
  SDlistofslugline: any[];
  len: number;
  slCurrIndex: number;
  totalSluglines: number;

  highlightBackground: string[] = [
    "grey",
    "water",
    "waterv2",
    "beige",
    "antique-white",
    "pale-pink",
    "soap",
  ];
  shotScript: string;
  shotContent: string;

  @ViewChild('shotcontentdlg', { static: false }) private shotContentDlg;

  /**shot notes variable declaration */
  take: any = 1;
  // reference: string = "";
  // memcard:any ="";
  ShotNoteList: any = "";

  TakeList: any = "";

  SaveTakeClick = true;
  UpdateTakeClick = false;

  modalReference: any;
  modalReference1: any;

  public TakeForm: FormGroup;
  public MemoryForm: FormGroup;
  /**end */

  div_ids :any= [];

  elementlength: any;
  tabletView: boolean = false;
  sharedStatus = false;

  @ViewChild("newshotnotes", { static: false }) private newshotnotes;

  @ViewChild("document_editor")
  public documentEditor: DocumentEditorComponent;
  SluglineShootlocations: any;
  documentType : any;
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
    private EncryptService: EncrDecrService,
    private projectService: ProjectService,
    // private AssignlocationService:AssignlocationService,
    private fb: FormBuilder
  ) {}
  projectSharedType : any;
  projectMenuType :  any;
  ngOnInit(): void {
    this.documentType = localStorage.getItem("documentType");
    this.projectSharedType = localStorage.getItem('projectType')
    if(this.projectSharedType == 'SharedProject' ){
      
      var submenu = JSON.parse(localStorage.getItem('projectStatus'))
      this.projectMenuType = submenu[1].submenuArray[1].subMenuStatus

    }

    this.TakeForm = new FormGroup({
      // takecontroller: new FormControl("", [Validators.required]),
      memorycontroller: new FormControl("", [Validators.required]),
      referencecontroller: new FormControl("", [Validators.required]),
    });

    this.MemoryForm = new FormGroup({
      memorycardname: new FormControl("", [Validators.required]),
      memorycardsize: new FormControl("", [Validators.required]),
    });

    // 1024px - iPad Air, 768px iPad Mini
    if (window.screen.width <= 1024) {
      this.tabletView = true;
    }
    // if (window.screen.width === 360) { // 768px portrait
    //   this.mobileView = true;
    // }

    // debugger
    this.project_id = localStorage.getItem("projectId");
    this.document_id = localStorage.getItem("documentId");
    setTimeout((x) => {
      this.document_name = localStorage.getItem("documentName");
      this.project_name = localStorage.getItem("projectName");
    }, 10);
    this.navigationService.publishNavigationChange(
      this.project_id,
      this.document_id
    );
    this.check();
    this.GetBreakdownData();
    this.fetchscene();
    //   this.Activatedroute.paramMap.subscribe(params => {
    //     this.project_id = params.get('project_id');
    //     this.document_id = params.get('document_id');
    // })
    this.navigationService.publishNavigationChange(
      this.project_id,
      this.document_id
    );

    let takelist = [];
    for (let i = 1; i <= 30; i++) {
      var innerarray = {};
      innerarray["value"] = "TAKE " +i;
      takelist.push(innerarray);
    }
    this.TakeList = takelist;
    this.take_number=1;
    this.checkTakeNumbers();
    
  }
  // drop(event: CdkDragDrop<string[]>) {
  //   moveItemInArray(this.listviewlines, event.previousIndex, event.currentIndex);
  //   console.log(this.listviewlines, (event.previousIndex+1), (event.currentIndex+1), event)
  // }

  removeTag(id) {
    if (id) {
      var el = $(".scene-wrapper").find(`#${id}`);
      if (el && el.length > 0 && el.attr("data-block") != "character") {
        el.removeClass("highlight");
        el.after(el.html());
        el.detach();
      }
    }
  }

  public hasError = (controlName: string, errorName: string) => {
    return this.TakeForm.controls[controlName].hasError(errorName);
  };
  exportAsXLSX() {
    var AllShotdivisionDetails = [];
    console.log("this is working principal",this.ShotNoteList)
    // return false;
    for (var s = 0; s < this.ShotNoteList.length; s++) {
      var Shottakes = this.ShotNoteList[s].take;
      var ShotMemorycard = this.ShotNoteList[s].memorycard;
      var ShotReference = this.ShotNoteList[s].reference;

      var SlugArray = {
        Take: Shottakes,
        MemoryCard: ShotMemorycard,
        ReferenceNo: ShotReference,
      };

      AllShotdivisionDetails.push(SlugArray);
    }
    console.log("printing data",AllShotdivisionDetails)
    // return false;

    this.BreakdownService.exportAsExcelFile_task(
      AllShotdivisionDetails,
      this.document_name
    );
  }
  downloadShotExcel(Scno,Slugno,slugline_name) {
    console.log("scene No",Scno)
    console.log("Slugline No",Slugno)
    // this.exportAsXLSX()
    var AllShotdivisionDetails = [];
    console.log("this is list views",this.listviewlines)
    // return false;
    var Sno=1;
    for (var s = 0; s < this.listviewlines.length; s++) {

      if(this.listviewlines[s].shotType.Lighting != '' && this.listviewlines[s].shotType.Lighting != null &&this.listviewlines[s].shotType.Lighting != undefined){

        var Lighting = this.listviewlines[s].shotType.Lighting;

      }


      if(this.listviewlines[s].shotType.ShotDescription != '' && this.listviewlines[s].shotType.ShotDescription != null &&this.listviewlines[s].shotType.ShotDescription != undefined){

        var ShotDescription= this.listviewlines[s].shotType.ShotDescription;

      }


      if(this.listviewlines[s].shotType.Sound != '' && this.listviewlines[s].shotType.Sound != null &&this.listviewlines[s].shotType.Sound != undefined){

        var Sound= this.listviewlines[s].shotType.Sound;

      }


      var camara=''; 

      this.listviewlines[s].shotType.camera.camera.options.forEach(element1 => {
        element1.forEach(element2 => {
          camara += element2;
          camara += '/'
        });
      });
      

      var equipments='';
       this.listviewlines[s].shotType.equipments.direction.options.forEach(element1 => {
        element1.forEach(element2 => {
          if(element2 != '' && element2 != null &&element2 != undefined){
            equipments += element2;
            equipments += '/';
          }
        });
      });

       this.listviewlines[s].shotType.equipments.mechanism.options.forEach(element1 => {
        element1.forEach(element2 => {
          if(element2 != '' && element2 != null &&element2 != undefined){
            equipments += element2;
            equipments += '/';
          }
        });
      });

       this.listviewlines[s].shotType.equipments.tracks.options.forEach(element1 => {
        element1.forEach(element2 => {
          if(element2 != '' && element2 != null &&element2 != undefined){
            equipments += element2;
            equipments += '/';
          }
        });
      });

      var framerate=''; 
      this.listviewlines[s].shotType.framerate.framerate.options.forEach(element => {
        if(element != '' && element != null && element != undefined){
          framerate +=  element;
          framerate += '/';
        }
      });

      var lens= '';
      this.listviewlines[s].shotType.lens.angleofview.options.forEach(element => {
        element.forEach(element2 => {
          if(element2 != '' && element2 != null && element2 != undefined){
            lens += element;
            lens += '/';
          }
        });
      });

      this.listviewlines[s].shotType.lens.primes.options.forEach(element => {
        element.forEach(element2 => {
          if(element2 != '' && element2 != null && element2 != undefined){
            lens += element;
            lens += '/';
          }
        });
      });

      var cameramovement= '';
      this.listviewlines[s].shotType.movement.cameramovement.options.forEach(element => {
        if(element != '' && element != null && element != undefined){
          cameramovement += element;
          cameramovement += '/';
        }
      });

      var shotsize= '';
      this.listviewlines[s].shotType.shotsize.closeups.options.forEach(element => {
        if(element != '' && element != null && element != undefined){
          shotsize += element;
          shotsize += '/';
        }
      });

      this.listviewlines[s].shotType.shotsize.longshots.options.forEach(element => {
        if(element != '' && element != null && element != undefined){
          shotsize += element;
          shotsize += '/';
        }
      });
      
      this.listviewlines[s].shotType.shotsize.mediumshots.options.forEach(element => {
        if(element != '' && element != null && element != undefined){
          shotsize += element;
          shotsize += '/';
        }
      });


      var shottype=''; 
      this.listviewlines[s].shotType.shottype.cameraheight.options.forEach(element1 => {
        element1.forEach(element => {
          if(element != '' && element != null && element != undefined){
            shottype += element;
            shottype += '/';
          }
        });
      });

      this.listviewlines[s].shotType.shottype.dutchangle.options.forEach(element1 => {
        element1.forEach(element => {
          if(element != '' && element != null && element != undefined){
            shottype += element;
            shottype += '/';
          }
        });

      });

      this.listviewlines[s].shotType.shottype.focus_dof.options.forEach(element1 => {
        element1.forEach(element => {
          if(element != '' && element != null && element != undefined){
            shottype += element;
            shottype += '/';
          }
        });
      });

      this.listviewlines[s].shotType.shottype.framing.options.forEach(element1 => {
        element1.forEach(element => {
          if(element != '' && element != null && element != undefined){
            shottype += element;
            shottype += '/';
          }
        });
      });


      var specialequipments= '';
      this.listviewlines[s].shotType.specialequipments.options.forEach(element1 => {
        element1.forEach(element => {
          if(element != '' && element != null && element != undefined){
            specialequipments += element;
            specialequipments += '/';
          }
        });
      });
      

      var vfx=''; 
      this.listviewlines[s].shotType.vfx.vfx.options.forEach(element1 => {
        element1.forEach(element => {
          vfx +=   element;
          vfx +=   '/';
        });
      });


      var shotScript ='';
      shotScript=this.EncryptService.get(environment.wpsEncryptKey,this.listviewlines[s].shotScript);
      
      var SceneNumber = +Scno
      var SluglineNumber = +Slugno
      var SlugArray = {
        SNo:Sno,
        SceneNo: +Scno,
        SluglineNo: +SluglineNumber,
        Lighting:Lighting,
        ShotDescription:ShotDescription,
        Sound:Sound,
        Camara:camara,
        Equipments:equipments,
        Framerate:framerate,
        Lens:lens,
        Cameramovement:cameramovement,
        Shotsize:shotsize,
        Shottype:shottype,
        Specialequipments:specialequipments,
        Vfx:vfx,
        ShotScript:shotScript,
        // take  :{
        //   name:"Hari",
        //   Value : "20"
        // }

      };
      if(this.listviewlines[s].shotNotes){
        SlugArray['Takes'] = this.listviewlines[s].shotNotes
        // this.listviewlines[s]
      }
      AllShotdivisionDetails.push(SlugArray);
      Sno++;


    }
    var filename = this.project_name+'_'+this.document_name+"_"+slugline_name;
    var finalData =this.convertExcelFormat(AllShotdivisionDetails);
    console.log("Printing finalData",filename)
    // return false;
    this.BreakdownService.exportAsExcelFileShotListWithTake(finalData,filename)
    return false;
    this.BreakdownService.exportAsExcelFileShotList(
      AllShotdivisionDetails,
      filename,
      
    );
    // this.document_name = localStorage.getItem("documentName");
    
    console.log("this is slugarra",AllShotdivisionDetails)
// return false;
  }

  // let data = [
  //   {
  //     sheet: "Adults",
  //     columns: [
  //       { label: "User", value: "user" }, // Top level data
  //       { label: "Age", value: (row) => row.age }, // Custom format
  //       { label: "Phone", value: (row) => (row.more ? row.more.phone || "" : "") }, // Run functions
  //       { label: "Takes", value: (row) => (row.more ? row.more.sno || "" : "") }, // Run functions
  //     ],
  //     content: [
  //       { user: "Andrea", age: 20, more: { phone: "11111111",sno : "120" } },
  //       { user: "", age: "", more: { phone: "",sno : "120" } },
  //       { user: "Luis", age: 21, more: { phone: "12345678" } },
  //     ],
  //   }
  // ]


  convertExcelFormat(excelData){
    console.log("printing getdata",excelData)
    var finalDownloadData = [];

    excelData.map( data =>{
      var object = {};
      object['SNo'] = data.SNo
      object['SceneNo'] = data.SceneNo
      object['SluglineNo'] = data.SluglineNo
      object['Lighting'] = data.Lighting
      object['ShotDescription'] = data.ShotDescription
      object['Sound'] = data.Sound
      object['Camara'] = data.Camara
      object['Equipments'] = data.Equipments
      object['Framerate'] = data.Framerate
      object['Lens'] = data.Lens
      object['Cameramovement'] = data.Cameramovement
      object['Shotsize'] = data.Shotsize
      object['Shottype'] = data.Shottype
      object['Specialequipments'] = data.Specialequipments
      object['Vfx'] = data.Vfx
      object['ShotScript'] = data.ShotScript

      var firstLineInsert = true
      if(data.Takes){
        var takeSeralNo = 1
        data.Takes.map( result=>{
          var takeObj = {};
          if(firstLineInsert){
            takeObj["memorycard"] = "Memorycard";
            takeObj["take"] = "Take";
            takeObj["reference"] = "Reference";
            takeObj["SNo"] = "SNo"
            object["Takes"] = takeObj
            finalDownloadData.push(object);
            takeObj = {};
            takeObj["memorycard"] = result.memorycard;
            takeObj["take"] = result.take;
            takeObj["reference"] = result.reference;
            takeObj["SNo"] = takeSeralNo 
            var doupObj = {}
            doupObj["Takes"] = takeObj
            finalDownloadData.push(doupObj);
            firstLineInsert = false;
          }else if(!firstLineInsert){
            takeObj["memorycard"] = result.memorycard;
            takeObj["take"] = result.take;
            takeObj["reference"] = result.reference;
            takeObj["SNo"] = takeSeralNo 
            var doupObj = {}
            doupObj["Takes"] = takeObj
            finalDownloadData.push(doupObj);
          }
          takeSeralNo ++;
        })
      }else{
      finalDownloadData.push(object);

      }

    })

    return finalDownloadData;
  }


  removeDocumentSelection() {
    if (window.getSelection) {
      if (window.getSelection().empty) {
        window.getSelection().empty();
      } else if (window.getSelection().removeAllRanges) {
        window.getSelection().removeAllRanges();
      }
    }
  }
  openshotModal(index) {
    const user = this.authService.userValue;
    let userId = user.id;
    this.modalService
      .open(ShotConfirmationModalComponent, {
        ariaLabelledBy: "modal-basic-title",
      })
      .result.then((result) => {
        if (result != "close") {
          //  console.log('Printing Listview lines: ',index, result, this.listviewlines)
          let deletedShot = this.listviewlines.splice(index, 1);
          this.removeTag(deletedShot[0]?.ShotHighlight?.startid);

          let MainData_drag = {
            project_id: this.project_id,
            document_id: this.document_id,
            userId: user.id,
            scene_id: this.sceneId,
            slugline_id: this.sluglineId,
            shot_division_data: this.listviewlines,
          };

          // update the shot divisions html content here
          let htmlString = this.EncryptService.set(
            environment.wpsEncryptKey,
            this.removedHeaderHtml + $(".sceneTaggingSelector").html()
          );

          this.ShotDivisonService.UpdateSDPosition(MainData_drag).subscribe(
            (data) => {
              if (data.success) {
                this.ShotDivisonService.findAndUpdateShotDivisionHTML(
                  MainData_drag.project_id,
                  MainData_drag.document_id,
                  MainData_drag.scene_id,
                  MainData_drag.slugline_id,
                  htmlString
                ).subscribe((data) => {
                  this.toastr.success(data.message, "Success!", {
                    timeOut: 3000,
                    closeButton: true,
                    progressBar: true,
                  });
                });
              }
              this.moduleInnerLoading = false;
            }
          );
        }
      });
  }
  take_number:any;
  minus = () =>{
    if(this.take_number > 1){
      this.take_number --;
    }
    this.checkTakeNumbers();

  }
  plus = () =>{

      this.take_number ++;
      this.checkTakeNumbers();
  }
  checkTakeNumbers(){
    console.log("this is take number",this.take_number)
    console.log("this is take number",this.take)
    if (this.take_number != 0 ) {
      console.log("this is popup open")
      var TakeValue ='TAKE '+this.take_number;
      this.take_id = "";
      var shotnotelist = this.ShotNoteList;
      if (shotnotelist?.length) {
        var keepGoing = true;
        var i = 0;

        while (keepGoing && i < shotnotelist.length) {
          if (shotnotelist[i].take === TakeValue) {
            this.take_id = shotnotelist[i].take_id;
            this.take = shotnotelist[i].take;
            // console.log("enter")
            this.TakeForm.setValue({
              // takecontroller: shotnotelist[i].take,
              memorycontroller: shotnotelist[i].memorycard,
              referencecontroller: shotnotelist[i].reference,
            });

            this.SaveTakeClick = false;
            this.UpdateTakeClick = true;
            keepGoing = false;
          } else {
            i++;
          }
        }

        if (this.take_id == "" || this.take_id == undefined) {
          this.take_id = "";
          this.take = TakeValue;
          this.TakeForm.setValue({
            // takecontroller: TakeValue,
            memorycontroller: "",
            referencecontroller: "",
          });
          this.SaveTakeClick = true;
          this.UpdateTakeClick = false;
        }
      }
    }
  }

  drop(event: CdkDragDrop<string[]>) {
    const user = this.authService.userValue;
    let userId = user.id;
    if (event.previousContainer === event.container) {
      moveItemInArray(
        event.container.data,
        event.previousIndex,
        event.currentIndex
      );
      this.updateposision = event.container.data;

      // this.updateposision.forEach(function (value, index) {
      //   value.SLPosition = (index + 1);
      // });

      // for (var i = 0; i <= this.updateposision.length; i++) {

      //   console.log(this.updateposision[i].SLPosition);
      //  this.updateposision[i].SLPosition = (i + 1);
      //  console.log(this.updateposision[i].SLPosition);

      // }

      let MainData_drag = {
        project_id: this.project_id,
        document_id: this.document_id,
        userId: user.id,
        scene_id: this.sceneId,
        slugline_id: this.sluglineId,
        shot_division_data: this.updateposision,
      };

      if (this.updateposision) {
        this.ShotDivisonService.UpdateSDPosition(MainData_drag).subscribe(
          (data) => {
            if (data.success == true) {
              this.toastr.success(data.message, "Success!", {
                timeOut: 3000,
                closeButton: true,
                progressBar: true,
              });
            }
            this.moduleInnerLoading = false;
          }
        );
      }
    }
  }

  check() {
    console.log("check function");
    if (this.project_id == null && this.document_id == null) {
      this.router.navigate(["/projects/"]);
    } else if (this.document_id == null) {
      this.router.navigate(["/projects/", this.project_id, "documents"]);
      this.toastr.error("Please Select a Document", "", {
        timeOut: 3000,
        closeButton: true,
        progressBar: true,
      });
    }
  }
  GetBreakdownData() {
    console.log("2 function");
    const user = this.authService.userValue;
    let userId = user.id;
    //let userId = '5f65f1dbd07bec2f09f10ac3';
    //"5f70c1a22712e3252e8190be", "5f7acfd016b3442212751351"
    // this.BreakdownService.FetchSceneNameList("5f71a222e1dfaa46e6e1aa56", "5f9d5f8c0271193888489dbd")
    this.BreakdownService.FetchSceneNameList(
      this.project_id,
      this.document_id
    ).subscribe((data) => {
      if (data.success == true) {
        let count = data.scenesList.length;
        if (count > 0) {
          let dbScenesObject = data.scenesList[count - 1];

          try {
            allScenesList = JSON.parse(dbScenesObject.scenesNameList);
          } catch (e) {
            allScenesList = dbScenesObject.scenesNameList;
          }

          this.AllSceneCount = allScenesList;

          console.log("allScenesList", allScenesList);
          for (let [key, sceneObject] of Object.entries(allScenesList)) {
            this.allScenesList.push({
              value: sceneObject["sceneId"],
              viewValue: sceneObject["sceneName"],
            });
            if (!this.selectedSceneId) {
              this.selectedSceneId = sceneObject["sceneId"];
              this.selectedSceneName = sceneObject["sceneName"];
              var index = allScenesList.findIndex(
                (x) => x.sceneId === this.selectedSceneId
              );
              this.sceneposition = index + 1;

              //To-do: call API to get scene details
              this.GetSceneInfo(0);
            }
            //console.log(sceneObject['sceneName'], sceneObject['sceneId']);
          }
        }
      }
    });
  }

  fetchscene() {
    console.log("3")
    this.projectService
      .fetchScenes(this.project_id, this.document_id)
      .subscribe((data) => {
        if (data.success == true) {
          this.scenelistarr = data.scenesList[0].scenesList;
        }
      });
  }

  GetSceneInfo(index) {
    this.listviewlines = [];
    const user = this.authService.userValue;
    let scene_id = this.selectedSceneId;
    this.sceneId = scene_id;
    // if (index != 0) {
    //   this.testindex = index;
    // }
    this.testindex = index;
    //"5f70c1a22712e3252e8190be", "5f7acfd016b3442212751351"
    // this.BreakdownService.FetchSceneInfobySceneId("5f71a222e1dfaa46e6e1aa56", "5f9d5f8c0271193888489dbd", scene_id)
    this.BreakdownService.FetchSceneInfobySceneId(
      this.project_id,
      this.document_id,
      scene_id
    ).subscribe((data) => {
      if (data.success) {
        let count = data.scenesList.length;
        if (count > 0) {
          let dbScenesObject = data.scenesList[count - 1];
          this.selectedSceneDetails = dbScenesObject;
          this.selectedSceneList = dbScenesObject.scenesList;
          console.log("this is information of the elememnt",this.selectedSceneList)
          this.sluglinesList = dbScenesObject.scenesList.scene_body;
          if (this.sluglinesList.length > 5) this.show = true;

          if (this.testindex) {
            this.selectedSluglineIndex = this.testindex;
          } else {
            this.selectedSluglineIndex = 0;
          }

          this.selectedSlugline =
            this.sluglinesList[this.selectedSluglineIndex]; //Assign first slugline
          this.slCurrIndex = this.selectedSluglineIndex;
          this.totalSluglines = this.sluglinesList.length;
          this.getlines = this.selectedSlugline["slugline_body"];

          //Removing Header div from html content
          this.selectedSluglineContent = this.removeHeaderDiv(
            this.selectedSlugline["slugline_shotdivisions_htmlcontent"]
          );

          this.get_div_ids(this.selectedSluglineContent);

          if (this.selectedSlugline["slugline_synopsis"]) {
            if(this.selectedSlugline["slugline_synopsis"].content){
              if (this.selectedSlugline["slugline_synopsis"].content.en) {
                this.selectedSluglineSynopsis = this.removeHeaderDiv(
                  this.selectedSlugline["slugline_synopsis"].content.en
                );
              }
            }
          }

          let SluglineCount = this.sluglinesList.length;
          let Sluglines = this.sluglinesList;

          for (var sc = 1; sc <= this.AllSceneCount.length; sc++) {
            // let SceneNumber = this.AllSceneCount[sc].scene_heading.numbering;
            for (var sy = 0; sy < SluglineCount; sy++) {
              if (Sluglines[sy]["slugline_synopsis"]) {
                if(Sluglines[sy]["slugline_synopsis"].content){
                  if (Sluglines[sy]["slugline_synopsis"].content.en) {
                    this.sluglinesList[sy].SluglineSynopsis =
                      this.removeHeaderDiv(
                        Sluglines[sy]["slugline_synopsis"].content.en
                      );
                  }
                }
              }
              this.sluglinesList[sy].SceneNumber = sc;
            }
          }

          this.selectedSluglineContent = this.sanitized.bypassSecurityTrustHtml(
            this.selectedSluglineContent
          );
          console.log("Printing html cointent",this.selectedSluglineContent)
          //Removing Header div from html content
          // setTimeout(() => {
           
          // }, 200);
                  

          this.selectedSluglineCharacters =
            this.selectedSlugline["slugline_characters"];
          this.selectedSluglineElements =
            this.selectedSlugline["slugline_elements"];
          this.moduleInnerLoading = false;

          this.sluglineId = this.selectedSlugline["slugline_id"];
          this.SluglineHeading =
            this.selectedSlugline["slugline_heading"].content.en;
          this.SluglineShootlocations =
            this.selectedSlugline["slugline_locations"];
          // debugger
          this.findShotDivision();
          //this.findAssignLocation();

          var index = this.sluglinesList.findIndex(
            (x) => x.slugline_id === this.sluglineId
          );
          this.sluglineposition = index + 1;
        }
      }
    });
    console.log("Printing html cointent",this.selectedSluglineContent)

  }

  prevSlugline() {
    this.slCurrIndex--;
    this.GetSceneInfo(this.slCurrIndex);
  }

  nextSlugline() {
    this.slCurrIndex++;
    this.GetSceneInfo(this.slCurrIndex);
  }

  removeHeaderDiv(slugline_shotdivisions_htmlcontent) {
    var parentObject = this;
    //Removing Header div from html content
    var el = document.createElement("div");
    el.innerHTML = this.EncryptService.get(
      environment.wpsEncryptKey,
      slugline_shotdivisions_htmlcontent
    );
    el.querySelectorAll("div").forEach(function (item, index) {
      if (item.className == "divblottype_0" ||item.className == "divblottype_9") {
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

    /*
    //Removing Header div from html content
    var el = document.createElement('div');
    el.innerHTML = this.EncryptService.get(environment.wpsEncryptKey, this.selectedSlugline['slugline_htmlcontent']);
    el.querySelectorAll('div').forEach(function (item, index) {
      if (item.className == "divblottype_0") {
        item.parentNode.removeChild(item);
      }
    });
    */
    return el.innerHTML;
    //Removing Header div from html content
  }
  slideup(show) {
    if (show == true) {
      this.show = false;
    }
  }
  public onFileOpenClick(): void {
    document.getElementById("open_sfdt").click();
  }
  public selectSlugLine(slugline_id: any) {
    // this.listviewlines = [];
    // this.scriptModified = false;
    this.choosenSlugLine = slugline_id;
    var index = 0;
    for (let [key, slugline] of Object.entries(this.sluglinesList)) {
      if (slugline["slugline_id"] == slugline_id) {
        this.selectedSluglineIndex = index;
        this.selectedSlugline = slugline;
        this.SluglineHeading = this.selectedSlugline["slugline_heading"];

        this.selectedSluglineContent = this.removeHeaderDiv(
          this.selectedSlugline["slugline_shotdivisions_htmlcontent"]
        );
        var innerHTML = this.EncryptService.get(
          environment.wpsEncryptKey,
          this.selectedSlugline["slugline_shotdivisions_htmlcontent"]
        );
          console.log("Different datas",this.selectedSluglineContent)
          console.log("Different datas123",innerHTML)
        this.get_div_ids(this.selectedSluglineContent);

  
        if (this.selectedSlugline["slugline_synopsis"]) {
          if(this.selectedSlugline["slugline_synopsis"].content)
            if (this.selectedSlugline["slugline_synopsis"].content.en) {
              this.selectedSluglineSynopsis = this.removeHeaderDiv(
                this.selectedSlugline["slugline_synopsis"].content.en
              );
            }
        }

        this.selectedSluglineCharacters =
          this.selectedSlugline["slugline_characters"];
        this.selectedSluglineElements =
          this.selectedSlugline["slugline_elements"];

        this.selectedSluglineContent = this.sanitized.bypassSecurityTrustHtml(
          this.selectedSluglineContent
        );
        //Removing Header div from html content

        // setTimeout(() => {
    
        // }, 200);

        this.moduleInnerLoading = false;
        this.sluglineId = this.selectedSlugline["slugline_id"];
        this.SluglineShootlocations =
          this.selectedSlugline["slugline_locations"];
      }
      index++;
    }
    var slugindex = this.sluglinesList.findIndex(
      (x) => x.slugline_id === slugline_id
    );
    this.sluglineposition = slugindex + 1;
    this.slCurrIndex = slugindex;

    this.findShotDivision();
    //this.findAssignLocation();
  }
  public sceneChange(selectedSceneId: any) {
    this.sceneposition;
    this.selectedSceneId = selectedSceneId;
    this.moduleInnerLoading = true;

    var index = allScenesList.findIndex(
      (x) => x.sceneId === this.selectedSceneId
    );
    this.sceneposition = index + 1;
    //To-do: call API to get scene details
    this.GetSceneInfo(0);
  }
  public onFileChange(e: any): void {
    if (e.target.files[0]) {
      let file = e.target.files[0];
      if (file.name.substr(file.name.lastIndexOf(".")) === ".sfdt") {
        let fileReader: FileReader = new FileReader();
        fileReader.onload = (e: any) => {
          let contents: string = e.target.result;
          this.documentEditor.open(contents);
        };
        fileReader.readAsText(file);
        this.documentEditor.documentName = file.name.substr(
          0,
          file.name.lastIndexOf(".")
        );
      }
    }
  }
  open(content) {
    this.modalService
      .open(content, { ariaLabelledBy: "modal-basic-title" })
      .result.then(
        (result) => {
          console.log(result);
        },
        (reason) => {
          console.log("Err!", reason);
        }
      );
  }

get_div_ids(obj)
{

  let content=$('<div>').append(obj).find('div');
  var array=[];
  $(content).each(function(i,e){
    var div_id_assign=$(this).attr('id');
    array.push(div_id_assign);
  });

  this.div_ids=array.filter((v, i, a) => a.indexOf(v) === i);

}

  showSelectedText(event: MouseEvent | TouchEvent, isReCalculate?: boolean) {

    // var projectView = localStorage.getItem('projectStatus')
    // if(projectView == 'Viewer'){
    //   this.toastr.warning("You only for viewer", "Warning!", {
    //     timeOut: 1000,
    //     closeButton: true,
    //     progressBar: true,
    //   });
    //   return;
    // }
    if(this.projectSharedType == 'SharedProject' && (this.projectMenuType == 'Read' || this.projectMenuType == 'No' )){
      // alert(123)
      return;
    }
   // console.log("this is hari reference");
    this.removeHighlight();
    getlabelarr = {};
    labels = [];
    this.Title = [];

    this.findShotDivision();

    var text = "";
    var startid = "";
    var endid = "";
    var i = 0;
    var startcount = 0;
    var endcount = 0;
    var totalcount = 0;
    var selection
    // this.div_ids =[];
    // range = selection.getRangeAt(0);
    // var endID=range.endContainer.parentNode.id;
    // console.log("this is end Id reference",endID)
    // console.log("this is end Id reference 2",range)
    // return false;
    var target = $(".ql-editor");
    var taggingClass = ".sceneTaggingSelector";
    this.sceneWrapper = target.find(".scene-wrapper");
    //if is click inside an tagging-selector popover or on a span that is already element return
    // if (target.parents(taggingClass).length === 0 && !target.hasClass('with-highlight')) {
    if (target.parents(taggingClass).length === 0) {
      var text = "",
        selection,
        range;
      selection = window.getSelection();
      console.log("this is selection", selection);
      // return false;
      if (selection) {
        if (selection.rangeCount > 0) {
          range = selection.getRangeAt(0);
          console.log('range',range);
          let regex = /\b/g,
            changedLeft,
            changedRight;
          if (range && !range.collapsed) {
            while (
              range.startOffset > 0 &&
              range.toString &&
              range.toString().length > 0 &&
              range.toString()[0].match(regex)
            ) {
              range.setStart(range.startContainer, range.startOffset - 1);
              changedLeft = true;
            }
            if (changedLeft) {
              range.setStart(range.startContainer, range.startOffset + 1);
            }
            while (
              range.endOffset < range.endContainer.length &&
              range.toString &&
              range.toString().length > 0 &&
              range.toString()[range.toString().length - 1].match(regex)
            ) {
              range.setEnd(range.endContainer, range.endOffset + 1);
              changedRight = true;
            }
            if (changedRight) {
              range.setEnd(range.endContainer, range.endOffset - 1);
            }
          }
          startid = range.startContainer.parentNode.id;
          endid = range.endContainer.parentNode.id;
          console.log("this is end Id reference",endid,"refer")
          // return false;
          
          if (startid == "")
            startid = range.startContainer.parentNode?.offsetParent?.id;
          if (endid == "")
            endid = range.endContainer.parentNode?.offsetParent?.id;
          console.log(`Start ${startid} end ${endid}`);
          if (startid != "" && endid != "") {
            this.getlines.forEach(function (value, index) {
              if (startid == value.div_id) {
                startcount = index;
              }
              if (endid == value.div_id) {
                endcount = index;
              }
              // console.log('div ids',value.div_id);
             
            });
            for (i = startcount; i <= endcount; i++) {
              // console.log('test',
              //   this.getlines[i].div_id,
              //   this.getlines[i].offset_height
              // );
              totalcount += this.getlines[i].offset_height;
            }
            this.len = this.listviewlines ? this.listviewlines.length + 1 : 1;

            getlabelarr = {
              SD_title:
                "SHOTDIV_" +
                this.sceneposition +
                "." +
                this.sluglineposition +
                "." +
                this.len,
              startid: startid,
              endid: endid,
              totalcount: totalcount,
            };
            labels.push(getlabelarr);
            // console.log("this is", this.len);
            // console.log("labels" + labels);
          }
          text = range.toString();
        }
      } else {
        selection = document.getSelection();
        if (selection && selection.type === "Text") {
          range = selection.createRange();
          range.expand("word");
          text = range.text;
        }
      }

      // console.log('start container',range.startContainer);
    
     
      if (isReCalculate) return;
      if (text && text !== "" && event instanceof MouseEvent) {
        this.addTaggingSelector(text.trim(), range, null, "",startid,endid);
      } else if (text && text !== "") {
        // this is for touch events
        return { text: text.trim(), range: range };
      } else {
        this.removeHighlight();
      }
    }
  }

  removeHighlight() {
    // console.log("enter a remove highlight function")
    $(".ql-editor div").removeClass("highlight");
    $(".ql-editor span").removeClass("highlight");
    $(".cs_title").removeClass("cs_title_Active");
    // $("#" + this.Highlightindex.startid).removeClass(`highlight`);
    if (this.Highlightindex) {

      for(var j=0;j<this.Highlightindex.length;j++)
      {
          let selectedEle = $("#" + this.Highlightindex[j]);
          let classAttr = selectedEle.attr("class");
          // console.log('this is class atr reference',classAttr)
          if (classAttr) {
            classAttr.split(" ").forEach((attr) => {
              if (this.highlightBackground.indexOf(attr) > -1) {
                selectedEle.removeClass(attr);
              }
            });
          }
      }
 
    }
  }


  HighlightSD(count, text, event) {

    this.Highlightindex = count.SelectedDivId;
  
    this.removeHighlight();

    $("#" + count.startid).removeClass(`highlight`);
    $("#" + count.endid).removeClass(`highlight`);

    var element = $(event.target);
    element.addClass("cs_title_Active");
    var startid = count.startid;
    let randomIndex =Math.floor(Math.random() * (this.highlightBackground.length - 0)) + 0;
    // console.log("this is highlight background",this.highlightBackground);

    /** Existing code for highlight */

    /*
    var endid = count.endid;
     //var i = 0;
     var startcount = 0;
     var endcount = 0;
     var totalcount = 0;
     var title = "";
    this.getlines = this.selectedSlugline['slugline_body'];
     // console.log('Printing Each Sluglines: ',this.getlines)

       this.getlines.forEach(function (value, index) {
         // console.log(startid,endid,value.div_id, value.offset_height);
         if (startid == value.div_id) {
           startcount = index;
         }
         if (endid == value.div_id) {
           endcount = index;
         }
         // if(title == value.class_name){
         //   startcount = index;
         // }
         // if (endid == value.div_id) {
         //     endcount = index;
         //   }

       }); */

    /* for (var i = startcount; i <= endcount; i++) {
      // $('#'+this.getlines[i].div_id).css('background','#c3f4ff');
      // $('#'+this.getlines[i].div_id).addclass('hello');
      let SelectedID = document.getElementById(this.getlines[i].div_id);
      SelectedID.classList.add('highlight');
      console.log(this.getlines[i].div_id);
    } */

    /** End of existing code */

    /**code hiding incorrect shot slection */

    // let selectedEle = document.getElementById(startid);
    // console.log("this is selected file", selectedEle);
    // if (selectedEle) {
    //   $("#" + startid).addClass(
    //     `highlight ${this.highlightBackground[randomIndex]}`
    //   );
    // }

    /**code end */


    /**new code started*/

    let selectedEle = count.SelectedDivId;

    for(var j=0;j<selectedEle.length;j++)
    {
         $("#" + selectedEle[j]).addClass(
        `highlight ${this.highlightBackground[randomIndex]}`
      );
    }
    // if (selectedEle) {
    //   $("#" + startid).addClass(
    //     `highlight ${this.highlightBackground[randomIndex]}`
    //   );
    // }

    /**new code ended*/

    this.displayShotContent(this.shotContentDlg, text);
    // console.log("this is starting Id",startid)
    // console.log("this is background",this.highlightBackground[randomIndex])
    // selectedEle.classList.add('highlight', this.highlightBackground[randomIndex]);
  }

  uuidv4() {
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(
      /[xy]/g,
      function (c) {
        var r = (Math.random() * 16) | 0,
          v = c == "x" ? r : (r & 0x3) | 0x8;
        return v.toString(16);
      }
    );
  }

  getRangeContent(range) {
    var clonedSelection = range.cloneContents();
    var div = document.createElement("div");
    div.appendChild(clonedSelection);
    return div.innerHTML;
  }

  hasDivs(range) {
    var content = this.getRangeContent(range);
    if (content.indexOf("</div>") !== -1 || content.indexOf("<div ") !== -1) {
      return true;
    }
    return false;
  }
  initTree(divNodes) {
    // the array containing our textNodes
    var textNodeList = [];
    //console.log(divNodes);
    // var treeWalker = document.createTreeWalker(divNodes, NodeFilter.SHOW_TEXT, null, false);
    var treeWalker = document.createTreeWalker(
      divNodes,
      NodeFilter.SHOW_TEXT,
      null
    );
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

    var divId = position.divId,
      start = position.offset,
      end = start + position.length - 1;
    //console.log(start, end, divId);
    if (start > end || start < 0) {
      return null;
    }
    var par = $(".scene-wrapper").find("#" + divId);
    //console.log($('.scene-wrapper'), par);
    if (par.length === 0) {
      return null;
    }
    //console.log(par[0]);
    var textNodeList = this.initTree(par[0]);
    if (!textNodeList || textNodeList.length === 0) {
      return null;
    }
    var length = 0,
      startNode,
      endNode,
      current = 0,
      startPos,
      endPos;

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

  getNextNode(node, skipChildren, endNode) {
    //if there are child nodes and we didn't come from a child node
    if (endNode == node) {
      return null;
    }
    if (node.firstChild && !skipChildren) {
      return node.firstChild;
    }
    if (!node.parentNode) {
      return null;
    }
    return node.nextSibling || this.getNextNode(node.parentNode, true, endNode);
  }
  getNodesInRange(range) {
    var start = range.startContainer;
    var end = range.endContainer;
    var commonAncestor = range.commonAncestorContainer;
    var nodes = [];
    var node;

    // walk parent nodes from start to common ancestor
    for (node = start.parentNode; node; node = node.parentNode) {
      nodes.push(node);
      if (node == commonAncestor) break;
    }
    nodes.reverse();

    // walk children and siblings from start until end is found
    for (node = start; node; node = this.getNextNode(node, false, end)) {
      nodes.push(node);
      if (node == end) break;
    }

    return nodes;
  }


  addTaggingSelector(text, range, sceneElement, content,startid,endid) {
    var id = sceneElement ? sceneElement.id : null;
    if (id && $(".scene-wrapper").find("#" + id).length > 0) {
      return;
    }
    var hasd = content ? false : this.hasDivs(range);

    if (text !== "") {
      // var span = document.createElement("span");
      if (sceneElement) {
        var rangec = range.extractContents();
        // $(span).html(content ? content : rangec);
        // span.setAttribute("class", "with-highlight");
        // span.setAttribute("id", id);
        // range.insertNode(span);
      } else {
        let endText = $(range.endContainer).text();
        let startText = $(range.startContainer).text();

        //Avoid selection of partial texts within two divs to avoid line breaks and unreliable shots
        let isAppended = false;
        let isCreateTag =
          hasd &&
          (!text.split(text.length - endText.lenght)[0].endsWith(endText) ||
            !text.startsWith(startText))
            ? false
            : true;
        //let isCreateTag = (hasd && text.length > startText.length && text.length > endText.length && (!text.split(text.length - endText.lenght)[0].endsWith(endText) || !text.startsWith(startText))) ? false : true;

     
        if (isCreateTag) {
        
        //  var rangec = range.extractContents();
        //  var startContainer = range.startContainer.parentNode;
        //  var EndContainer = range.endContainer.parentNode;

          //  $(span).html(content ? content : rangec);
          // id = "tag_" + uuid.v4();
          // span.setAttribute("class", "new-highlight");
          // span.setAttribute("id", id);
        
          var startContainer = range.startContainer;
          console.log(startContainer);

          // var ele = $(span).find("*");
          // if (ele?.length) {
          //   for (var i = 0; i < ele.length; i++) {
          //     let existing = $(startContainer).find("#" + ele[i].id);
          //     if (existing && !existing.text().length)
          //       $(existing).detach();
          //     else {
          //       isAppended = true;
          //       existing.append(span);
          //     }
          //     break;
          //   }
          // }

          $(startContainer).find("div:visible").each(function(i,e){
            var text_content= $(this).text();
            if(text_content.length == '')
            {
              $(this).remove();
            }
          });

          if (!isAppended) {
           // range.insertNode(span);
          }


          var status;
          var selected_div_id=[];
          for(var i=0;i<this.div_ids.length;i++)
          {
            if(startid==this.div_ids[i])
               status=true;
            if(status)
              selected_div_id.push(this.div_ids[i]);
            if(endid==this.div_ids[i])
              status=false;
          }

          var position = this.getPosition(range, text);
          range = this.getRangeFromPosition(position);
          labels[0]["startid"] = labels[0]["endid"] = id;
          labels[0]["SelectedDivId"] = selected_div_id;
          this.createTaggingSelector(text.trim(), range );

        } else {
          this.toastr.error("Invalid shot selection.", "Error!", {
            timeOut: 3000,
            closeButton: true,
            progressBar: true,
          });
          this.removeDocumentSelection();
          return null;
        }
      }
      return range;
    }
    return null;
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
    var divPar = null,
      tagName = "div";
    if (el.tagName && el.tagName.toLowerCase() === tagName && el.id) {
      divPar = el;
    } else {
      var parentNode = getParent(el);
      while (parentNode) {
        if (
          parentNode.tagName &&
          parentNode.tagName.toLowerCase() === tagName
        ) {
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
    var divId = $(divPar).attr("id");
    try {
      divId = divId ? divId : "0";
    } catch (e) {}

    return {
      length: length,
      divId: divId ? divId : null,
      offset: endOffset !== undefined ? endOffset - length : 0,
      variant: text,
    };
  }

  createTaggingSelector(text, range ) {

    const user = this.authService.userValue;
    let userId = user.id;
    //console.log(range, sceneElement, id, type);
    //sceneElement.id = id;
    const modalRef = this.modalService.open(ShotpopupComponent, {
      ariaLabelledBy: "modal-basic-title",
      size: "lg",
    });
    //modalRef.componentInstance.model = new Company();
    modalRef.componentInstance.selectedSceneName = this.selectedSceneName;
    modalRef.componentInstance.selectedSceneCount = this.sluglineposition;
    modalRef.componentInstance.SluglineHeading = this.SluglineHeading;
    modalRef.componentInstance.selectedText = labels[0];
    modalRef.result.then(
      (result) => {
        let shotId = this.uuidv4();
        this.Title = labels;
        // this.Title.ShotDivIds=selected_div_id;
        let SD_data = [
          {
            slugline_id: this.sluglineId,
            SDlistofslugline: [
              {
                shotId: shotId,
                shotFrom: "Script",
                shotScript: this.EncryptService.set(
                  environment.wpsEncryptKey,
                  text
                ),
                shotType: result[0],
                ShotHighlight: this.Title[0]
              },
            ],
          },
        ];
        console.log("Printing SD_data: ", SD_data);
        let MainData = {
          project_id: this.project_id,
          document_id: this.document_id,
          userId: user.id,
          scene_id: this.sceneId,
          slugline_id: this.sluglineId,
          shot_division_data: SD_data,
        };

        /** To update the shot divisions html content */

        // update the shot divisions html content here
        let htmlString = this.EncryptService.set(
          environment.wpsEncryptKey,
          this.removedHeaderHtml + $(".sceneTaggingSelector").html()
        );

        this.ShotDivisonService.findAndUpdateShotDivision(MainData).subscribe(
          (data) => {
            if (data.success) {
              // updating the slugline_shotdivisions_htmlcontent entry
              this.ShotDivisonService.findAndUpdateShotDivisionHTML(
                MainData.project_id,
                MainData.document_id,
                MainData.scene_id,
                MainData.slugline_id,
                htmlString
              ).subscribe((data) => {
                this.findShotDivision();
              });
            }
          }
        );
      },
      (reason) => {
        this.removeTag(labels[0]?.startid); // remove the tag if user cancels the tagging
      }
    );
  }
  SaveShotDivision(MainData) {
    this.loading = true;
    this.ShotDivisonService.saveShotDivision(MainData).subscribe(
      (data) => {
        if (data.success) {
          this.toastr.success(data.msg, "Success!", {
            timeOut: 3000,
            closeButton: true,
            progressBar: true,
          });
          this.findShotDivision();
        }
        this.loading = false;
      },
      (error) => {
        this.loading = false;
      }
    );
  }

  UpdateShotDivision(updateMainData, mode) {
    this.loading = true;
    this.ShotDivisonService.UpdateShotDivision(updateMainData, mode).subscribe(
      (data) => {
        if (data.success == true) {
          this.toastr.success(data.msg, "Success!", {
            timeOut: 3000,
            closeButton: true,
            progressBar: true,
          });
          this.findShotDivision();
        }
        this.loading = false;
      },
      (error) => {
        this.loading = false;
      }
    );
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
  }

  findShotDivision() {
    this.scriptModified = false;
    const user = this.authService.userValue;
    this.ShotDivisonService.findShotDivision(
      this.project_id,
      this.document_id,
      user.id,
      this.sluglineId,
      this.sceneId
    ).subscribe((data) => {
      if (data.shotDivisionList[0]?.shotList) {
        console.log("Get_SD_Info", data.shotDivisionList[0].shotList);
        console.log(this.sluglineId, this.sceneId);
        this.listviewlines = data.shotDivisionList[0].shotList;
        if(data.shotDivisionList[0].script_edited){
          this.scriptModified = true;
        }else{
          this.scriptModified = false;
        }
        console.log("this is list views listener", this.listviewlines);
        this.len = this.listviewlines.length;
        this.newShotCount = data.shotDivisionList[0];
        this.listviewlines.forEach((element) => {
          console.log("this is start id ", element.ShotHighlight.startid);
          console.log("this is  end id", element.ShotHighlight.endid);
        });
      }
      // else{
      //   alert();
      // }
    });
  }

  toggleScriptView(isScriptView: boolean) {
    this.ListView = !isScriptView;
    this.ScriptView = isScriptView;
  }

  AddNewShot() {
    let data = this.showSelectedText(null); // get the selection text if add through touch events
    if (data && data.text && data.range) {
      this.addTaggingSelector(data.text, data.range, null, "","","");
      return;
    }
    const user = this.authService.userValue;
    let userId = user.id;
    const modalRef = this.modalService.open(ShotpopupComponent, {
      ariaLabelledBy: "modal-basic-title",
      size: "lg",
    });
    modalRef.componentInstance.selectedText = labels[0];
    modalRef.result.then(
      (result) => {
        let shotId = this.uuidv4();
        this.Title = labels;
        let shotdivision = {
          shotId: shotId,
          shotType: result[0],
          ShotHighlight: this.Title[0],
          shotFrom: "Non-Script",
        };
        this.stringifiedData = JSON.stringify({
          shotType: result,
          ShotHighlight: this.Title,
        });

        $("#SL_heads").load(location.href + "#SL_heads");
        this.findShotDivision();
        if (this.newShotCount) {
          let updateMainData = {
            projectId: this.project_id,
            documentId: this.document_id,
            userId: user.id,
            scene_id: this.sceneId,
            slugline_id: this.sluglineId,
            shotdivision: shotdivision,
          };
          this.UpdateShotDivision(updateMainData, "scene");
        } else {
          let SD_data = [
            {
              slugline_id: this.sluglineId,
              SDlistofslugline: [
                {
                  shotId: shotId,
                  shotType: result[0],
                  ShotHighlight: this.Title[0],
                  shotFrom: "Non-Script",
                },
              ],
            },
          ];
          let MainData = {
            project_id: this.project_id,
            document_id: this.document_id,
            userId: user.id,
            scene_id: this.sceneId,
            slugline_id: this.sluglineId,
            shot_division_data: SD_data,
          };

          this.ShotDivisonService.findAndUpdateShotDivision(MainData).subscribe(
            (data) => {
              this.findShotDivision();
            }
          );
        }
      },
      (reason) => {}
    );
  }

  /**shot notes popup start by sindhu */

  closeResult = "";

  Shot_No: string = "";
  Scene_No: string = "";
  Shot_Id: string = "";
  shot_Description: string = "";
  shotnotesave: string = "";
  shotnoteupdate: string = "";

  memorycardname: string = "";
  memorycardsize: string = "";
  memorycardList: any;

  IsmemorymodelShow: any;

  take_id: any;

  ViewShotNotes(newshotnotes, shot_id, shotId, shotNotes, shotlistdescription) {
    this.take_id = "";
    this.take = 1;
    this.TakeForm.setValue({
      // takecontroller: "",
      memorycontroller: "",
      referencecontroller: "",
    });
    this.SaveTakeClick = true;
    this.UpdateTakeClick = false;

    this.ShotNoteList = shotNotes;
    this.Shot_Id = shotId;
    this.Shot_No = shot_id;
    this.Shot_No = shot_id;
    this.shot_Description = shotlistdescription;

    this.findShotNotes();
    this.GetMemoryDetails();

    this.Scene_No = this.selectedSceneId;
    this.modalReference = this.modalService.open(newshotnotes, {
      ariaLabelledBy: "modal-basic-title",
      size: "lg",
    });
    this.checkTakeNumbers();
    
    this.modalReference.result.then(
      (result) => {
        this.closeResult = `Closed with: ${result}`;
      },
      (reason) => {
        this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
      }
    );
  }

  CloseMemoryCard() {
    this.modalReference1.close();
    this.ViewShotNotes(
      this.newshotnotes,
      this.Shot_No,
      this.Shot_Id,
      this.ShotNoteList,
      this.shot_Description
    );
  }

  Addmemorycard(AddMemoryCard) {
    this.modalReference1 = this.modalService.open(AddMemoryCard, {
      ariaLabelledBy: "modal-basic-title",
      size: "lg",
    });
    this.modalReference.close();
    this.modalReference1.result.then(
      (result) => {
        this.closeResult = `Closed with: ${result}`;
      },
      (reason) => {
        this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
      }
    );
  }

  private getDismissReason(reason: any): string {
    if (reason === ModalDismissReasons.ESC) {
      return "by pressing ESC";
    } else if (reason === ModalDismissReasons.BACKDROP_CLICK) {
      return "by clicking on a backdrop";
    } else {
      return `with: ${reason}`;
    }
  }

  saveshotnote() {
    if (this.TakeForm.valid) {
      var randomChars =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*_-";
      var result = "";
      for (var i = 0; i < 50; i++) {
        result += randomChars.charAt(
          Math.floor(Math.random() * randomChars.length)
        );
      }

      let shotnotes = {
        take_id: result,
        take: 'TAKE '+this.take_number,
        memorycard: this.TakeForm.value.memorycontroller,
        reference: this.TakeForm.value.referencecontroller,
      };

      const user = this.authService.userValue;
      let userId = user.id;

      let MainData = {
        projectId: this.project_id,
        documentId: this.document_id,
        userId: userId,
        shotId: this.Shot_Id,
        sceneId: this.sceneId,
        sluglineId: this.sluglineId,
        shotnotes: shotnotes,
      };

      this.ShotDivisonService.updateShotNotes(MainData).subscribe((data) => {
        this.findShotNotes();
        this.take_id = "";
        this.take = 1;
        this.TakeForm.setValue({
          // takecontroller: "",
          memorycontroller: "",
          referencecontroller: "",
        });
        // this.take_number = 1;
        setTimeout(() => {
          this.checkTakeNumbers();
          this.findShotDivision();
          // this.GetBreakdownData();

        }, 100);
      });
    }
  }

  findShotNotes() {
    const user = this.authService.userValue;
    this.ShotDivisonService.findShotNotes(
      this.project_id,
      this.document_id,
      user.id,
      this.sluglineId,
      this.sceneId,
      this.Shot_Id
    ).subscribe((data) => {
      if (data.shotDivisionList[0].shotList[0].shotNotes != undefined) {
        console.log("find shot takes");
        this.ShotNoteList = data.shotDivisionList[0].shotList[0].shotNotes;
      } else {
        console.log("no shot takes");
        this.ShotNoteList = "";
      }
    });
  }

  GetMemoryDetails() {
    this.ShotDivisonService.findMemoryDetails(
      this.project_id,
      this.document_id,
      this.sceneId
    ).subscribe((data) => {
      console.log("get memory list");
      this.memorycardList = data.MemoryCardList;
    });
  }
  updateData(value){
    console.log("this is value",value)
  }
  ngAfterViewChecked(){
    // var shotnotelist = this.ShotNoteList;
    // console.log("this is ternary operator",shotnotelist?.length)
    // console.log('this is normol ')
   
    // if(listen){

      // this.checkTakeNumbers();
      // this.
    // }

  }
  onChangeTake(TakeValue) {
    console.log('TakeValue',TakeValue)
    // return false;
    if (TakeValue != "" && this.take != TakeValue) {
      var TakeValue = TakeValue;
      this.take_id = "";
      var shotnotelist = this.ShotNoteList;
      if (shotnotelist?.length) {
        var keepGoing = true;
        var i = 0;

        while (keepGoing && i < shotnotelist.length) {
          if (shotnotelist[i].take === TakeValue) {
            this.take_id = shotnotelist[i].take_id;
            this.take = shotnotelist[i].take;

            this.TakeForm.setValue({
              // takecontroller: shotnotelist[i].take,
              memorycontroller: shotnotelist[i].memorycard,
              referencecontroller: shotnotelist[i].reference,
            });

            this.SaveTakeClick = false;
            this.UpdateTakeClick = true;
            keepGoing = false;
          } else {
            i++;
          }
        }

        if (this.take_id == "" || this.take_id == undefined) {
          this.take_id = "";
          this.take = TakeValue;
          this.TakeForm.setValue({
            takecontroller: TakeValue,
            memorycontroller: "",
            referencecontroller: "",
          });
          this.SaveTakeClick = true;
          this.UpdateTakeClick = false;
        }
      }
    }
  }

  Updateshotnote() {
    if (this.TakeForm.valid) {
      let shotnotes = {
        take_id: this.take_id,
        take: 'TAKE '+this.take_number,
        memorycard: this.TakeForm.value.memorycontroller,
        reference: this.TakeForm.value.referencecontroller,
      };

      let UpdateMainData = {
        documentId: this.document_id,
        shotId: this.Shot_Id,
        sceneId: this.sceneId,
        sluglineId: this.sluglineId,
        shotnotes: shotnotes,
        takeid: this.take_id,
      };

      this.ShotDivisonService.FindupdateShotNotes(UpdateMainData).subscribe(
        (data) => {
          this.take_id = "";
          this.take = 1;
          this.TakeForm.setValue({
            // takecontroller: "",
            memorycontroller: "",
            referencecontroller: "",
          });
          // this.memcard="";
          // this.reference="";
          this.SaveTakeClick = true;
          this.UpdateTakeClick = false;

          this.findShotNotes();
          setTimeout(() => {
              this.checkTakeNumbers();
          }, 100);
        }
      );
    }
  }

  SaveMemoryCard() {
    if (this.MemoryForm.valid) {
      let memorycardDetails = {
        name: this.MemoryForm.value.memorycardname,
        size: this.MemoryForm.value.memorycardsize,
      };

      const user = this.authService.userValue;
      let userId = user.id;

      let MainData = {
        documentId: this.document_id,
        sceneId: this.sceneId,
        memorycardDetails: memorycardDetails,
      };

      this.ShotDivisonService.updateMemoryCardDetails(MainData).subscribe(
        (data) => {
          this.GetMemoryDetails();
          this.modalReference1.close();
          this.ViewShotNotes(
            this.newshotnotes,
            this.Shot_No,
            this.Shot_Id,
            this.ShotNoteList,
            this.shot_Description
          );
        }
      );
    }
  }

  /**shot notes popup end by sindhu  */

  EditShotDivision(list) {
    if (list.shotId) {
      const user = this.authService.userValue;
      let userId = user.id;
      const modalRef = this.modalService.open(ShotpopupComponent, {
        ariaLabelledBy: "modal-basic-title",
        size: "lg",
      });
      modalRef.componentInstance.selectedText = list;
      modalRef.componentInstance.DataMode = "Edit";
      modalRef.result.then(
        (result) => {
          console.log("Printing Result: ", result);
          let MainUpdData = {
            projectId: this.project_id,
            documentId: this.document_id,
            userId: userId,
            shotId: list.shotId,
            sceneId: this.sceneId,
            sluglineId: this.sluglineId,
            shotType: result[0],
          };

          this.ShotDivisonService.updateShotList(MainUpdData).subscribe(
            (data) => {
              console.log("resultData", data);
              this.findShotDivision();
            }
          );
          return false;

          this.Title = labels;
          let shotdivision = {
            shotType: result[0],
            ShotHighlight: this.Title[0],
            shotFrom: "Non-Script",
          };
          this.stringifiedData = JSON.stringify({
            shotType: result,
            ShotHighlight: this.Title,
          });

          $("#SL_heads").load(location.href + "#SL_heads");
          let MainData = {
            project_id: this.project_id,
            document_id: this.document_id,
            userId: userId,
            scene_id: this.sceneId,
            slugline_id: this.sluglineId,
          };
          console.log("Printing Shot Division: ", shotdivision);
          // this.SaveShotDivision(MainData);
        },
        (reason) => {
          console.log("Err!", reason);
        }
      );
    }
  }

  // RECENT EDIT FUNCTION CALL
  EditShotDivision_v1(list) {
    const user = this.authService.userValue;
    let userId = user.id;
    const modalRef = this.modalService.open(ShotpopupComponent, {
      ariaLabelledBy: "modal-basic-title",
      size: "lg",
    });
    modalRef.componentInstance.selectedText = list;
    modalRef.componentInstance.DataMode = "Edit";
    modalRef.result.then(
      (result) => {
        let shotId = this.uuidv4();
        this.Title = labels;
        let shotdivision = {
          shotType: result[0],
          ShotHighlight: this.Title[0],
          shotFrom: "Non-Script",
        };
        this.stringifiedData = JSON.stringify({
          shotType: result,
          ShotHighlight: this.Title,
        });

        $("#SL_heads").load(location.href + "#SL_heads");

        let SD_data = [
          {
            slugline_id: this.sluglineId,
            SDlistofslugline: [
              {
                shotId: shotId,
                shotType: result[0],
                ShotHighlight: this.Title[0],
                shotFrom: "Script",
              },
            ],
          },
        ];
        let MainData = {
          project_id: this.project_id,
          document_id: this.document_id,
          userId: user.id,
          scene_id: this.sceneId,
          slugline_id: this.sluglineId,
          shot_division_data: SD_data,
        };
        let MainUpdData = {
          shotType: result[0],
        };
        console.log("Printing Main Data: ", MainData);
        console.log("Printing Main Updated Data: ", MainUpdData);
        return false;

        this.ShotDivisonService.updateShotList(MainUpdData)
          // this.ShotDivisonService.findAndUpdateShotDivision(MainData)
          .subscribe((data) => {
            console.log("resultData", data);
            // debugger
            this.findShotDivision();
          });
        /*
      let MainData = {
        // project_id: this.project_id,
        // document_id: this.document_id,
        projectId: this.project_id,
        documentId: this.document_id,
        userId: userId,
        scene_id: this.sceneId,
        slugline_id: this.sluglineId,
        shotdivision: shotdivision,
      }
      //console.log(shotdivision);
      // this.SaveShotDivision(MainData);
      this.UpdateShotDivision(MainData,"scene"); */
      },
      (reason) => {
        console.log("Err!", reason);
      }
    );
  }

  displayScript(content, shotScript) {
    this.shotScript = this.EncryptService.get(
      environment.wpsEncryptKey,
      shotScript
    );
    this.modalService.open(content, { size: "lg", centered: true });
  }

  displayShotContent(content, shotsText) {
    this.shotContent = this.EncryptService.get(
      environment.wpsEncryptKey,
      shotsText      
    );
    this.modalService.open(content, { size: "lg", centered: true, windowClass: 'shot-content-modal' });
  }

  openFormModal(sluglineid) {
    // console.log(this.scenelistarr);
    var index = [];
    var preLoc = this.selectedSlugline.slugline_locations;
    const modalRef = this.modalService.open(ShootingModalComponent, {
      ariaLabelledBy: "modal-basic-title",
    });
    modalRef.componentInstance.ShootLocation = preLoc;
    modalRef.result.then(
      (result) => {
        if (result != "close") {
          this.scenelistarr.forEach((element) => {
            element.scene_body.forEach((element_1) => {
              //element_1.filter(obj => {
              const diffresults =
                element_1.slugline_id === sluglineid.slugline_id;
              if (diffresults == true) {
                Object.assign(element_1, { slugline_locations: result[0] });
              }
              //});
            });
          });

          //console.log(this.scenelistarr);
          index.push(this.selectedSluglineIndex);

          this.projectService
            .updateScripts(this.project_id, this.document_id, this.scenelistarr)
            .subscribe(
              (data) => {
                if (data.success == true) {
                  this.toastr.success(data.msg, "Success!", {
                    timeOut: 3000,
                    closeButton: true,
                    progressBar: true,
                  });
                  var testtime = this;
                  setTimeout(function () {
                    testtime.GetSceneInfo(index[0]);
                    //  this.loadscene(sluglineid.slugline_id, index[0]);
                  }, 500);

                  this.selectSlugLine(sluglineid.slugline_id);
                }
                this.loading = false;
              },
              (error) => {
                this.toastr.error(
                  "Something went wrong. Try again later",
                  "Error!",
                  { timeOut: 3000, closeButton: true, progressBar: true }
                );
                this.loading = false;
              }
            );
        }
      },
      (reason) => {
        //console.log('Err!', reason);
      }
    );
  }
  // findAssignLocation() {
  //   const user = this.authService.userValue;
  //   let businessId = user.id;

  //   this.AssignlocationService.findAssignLocation(this.project_id, this.document_id, this.selectedSceneId, this.selectedSlugline['slugline_id'])
  //   .subscribe(
  //     data => {
  //       console.log(data);
  //                 this.assignedlocation = data.location[0].location;
  //       this.loading = false;
  //     },
  //     error => {
  //       // this.loading = false;
  //     });
  // }
  image_Open_Popuop(shotId,listOfShotlist){
    // console.log('this.listviewlines',this.listviewlines)
   console.log("this is information of the elememnt",listOfShotlist)
   const modelreference = this.modalService.open(ImagePopupComponent,{
        ariaLabelledBy: "modal-basic-title",
        windowClass:'popup',
        size: "lg",
      });
   modelreference.componentInstance.sluglineId = this.selectedSlugline["slugline_id"];
   modelreference.componentInstance.shotId = shotId;
   if(listOfShotlist.driveImageIds){
    modelreference.componentInstance.driveImageIds = listOfShotlist.driveImageIds;
   }
   modelreference.result.then(result =>{
    if(result == true){
      this.GetSceneInfo(this.testindex);
    }
  })
  }
  image_Remove_Popuop(list){
    // alert();

    const modelreference1 = this.modalService.open(DriveImageRemovePopupComponent,{
      ariaLabelledBy: "modal-basic-title",
      windowClass:'popup',
      size: "lg",
    })
    modelreference1.componentInstance.sluglineId = this.selectedSlugline["slugline_id"];
    modelreference1.componentInstance.shotList = list;

    modelreference1.result.then(result=>{
      if(result == true){
        this.GetSceneInfo(this.testindex);
      }
    })

  }
}

export class NgbdModalBasic {
  closeResult = "";
  constructor(private modalService: NgbModal) {}

  // open(sharewindow) {
  //   this.modalService.open(sharewindow, { ariaLabelledBy: 'modal-basic-title' }).result.then((result) => {
  //     this.closeResult = `Closed with: ${result}`;
  //   },
  //     (reason) => {
  //       this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
  //     });
  // }

  private getDismissReason(reason: any): string {
    if (reason === ModalDismissReasons.ESC) {
      return "by pressing ESC";
    } else if (reason === ModalDismissReasons.BACKDROP_CLICK) {
      return "by clicking on a backdrop";
    } else {
      return `with: ${reason}`;
    }
  }

 
}
