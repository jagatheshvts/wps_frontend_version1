import { Component, OnInit, ViewChild, ElementRef, ViewEncapsulation } from '@angular/core';
import { DocumentEditorComponent, PrintService } from '@syncfusion/ej2-angular-documenteditor';
import { NgbModal, ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { CdkDragDrop, moveItemInArray, transferArrayItem, CdkDropList } from '@angular/cdk/drag-drop';
import { FormControl } from '@angular/forms';
// import { MapsAPILoader, AgmMap } from '@agm/core';
// import { } from "googlemaps";
import { DatePipe, formatDate } from '@angular/common';
import { ProjectService } from '@app/shared/services/project.service';
import { AuthService } from '@app/shared//services/auth.service';
import { ToastrService } from 'ngx-toastr';
import { NavigationService, IMenuItem, IChildItem } from '@app/shared/services/navigation.service';
import { Router, ActivatedRoute } from '@angular/router';
import { MatTableDataSource, MatTable } from '@angular/material/table';
import { ShootingScheduleService } from '@app/shared/services/shooting-schedule.service';
import { RowContext } from '@angular/cdk/table';
import clonedeep from 'lodash.clonedeep';
import { ShootingModalComponent } from '../shootingModal/shooting-modal.component';
import { ShootingPopupComponent } from './shooting-popup/shooting-popup.component';
import { CallsheetPopupComponent } from './callsheet-popup/callsheet-popup.component';
import { SluglineClonePopupComponent } from './slugline-clone-popup/slugline-clone-popup.component';

import {DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE ,NativeDateAdapter } from '@angular/material/core';

// import { element, Key, promise } from 'protractor';
import { SortPipe } from './sort.pipe';
import * as $ from 'jquery';
import { async } from 'rxjs/internal/scheduler/async';
import { resolve } from 'dns';
import { rejects } from 'assert';
// import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

let arr1 = {
  unassigned: [],
  day: [{}]
};

let breakadd = [];

export class Group {
  level = 0;
  parent: Group;
  expanded = true;
  totalCounts = 0;
  days: string;
  get visible(): boolean {
    return !this.parent || (this.parent.visible && this.parent.expanded);
  }
}


export const PICK_FORMATS = {
  parse: {dateInput: {month: 'short', year: 'numeric', day: 'numeric'}},
  display: {
      dateInput: 'input',
      monthYearLabel: {year: 'numeric', month: 'short'},
      dateA11yLabel: {year: 'numeric', month: 'long', day: 'numeric'},
      monthYearA11yLabel: {year: 'numeric', month: 'long'}
  }
};


class PickDateAdapter extends NativeDateAdapter {
  format(date: Date, displayFormat: Object): string {
      if (displayFormat === 'input') {
          return formatDate(date,'dd-MMM-yyyy',this.locale);;
      } else {
          return date.toDateString();
      }
  }
}

@Component({
  selector: 'app-shooting-schedule',
  templateUrl: './shooting-schedule.component.html',
  styleUrls: ['./shooting-schedule.component.scss'],
  providers: [
    {provide: DateAdapter, useClass: PickDateAdapter},
    {provide: MAT_DATE_FORMATS, useValue: PICK_FORMATS}
]
})
export class ShootingScheduleComponent implements OnInit {

  public documentEditor: DocumentEditorComponent;
  closeResult = '';
  sluglineNotes: any;
  // public criteria: SortCriteria;

  getColor(sequence) {
    (2)
    switch (sequence) {
      case 'morning':
        return '#ffffffe0';
      case 'afternoon':
        return '#f7faff';
      case 'evening':
        return '#edf7ff';
      case 'night':
        return '#dfecf7';
      case 'midnight':
        return '#c9d2da';
    }
  }

  @ViewChild('table') table1: MatTable<any>;
  @ViewChild('list') list1: CdkDropList;
  @ViewChild('Save') Save:ElementRef
  public dataSource = new MatTableDataSource<any | Group>([]);

  columns: any[];
  _serviceData: any[];
  val: String[];

  displayedColumns: string[];
  groupByColumns: string[] = [];
  private newAttribute: any = {};
  moduleInnerLoading: boolean = false;

  project_id: string;
  document_id: string;
  document_name: string;
  project_name: string;
  user_id: string;
  businessId: string;
  screenplay_id: string = "";
  dbScenesObject = {};
  loadEditor: boolean = false;
  context: any = [];
  sequence: string = "";
  setting: string = "";
  location: string = "";
  numbering: string = "";
  sluglineid: string = "";
  pages: string = "";
  Divcolor: string = "";
  datalen: string = "";
  loading = false;
  pusheditems = [];
  _alldata: any[];
  break;
  scene_id: string;
  characters: any[];
  slugline_characters: any[];
  sceneposition: string;

  showMyContainer: boolean = false;

  connectedTo = [];

  assignedDays = [];
  UnassignedDays = [];

  oldSLCount = [];
  scenesList;

  weeks = [{
    assigned: [],
    unassigned: []
  }];

  activeCustomers = [];
  connectedToo = ['Unassigned'];
  Newunassigned = [];

  inactiveCustomers = [
    // 'Adam',
    // 'Jack',
    // 'Katherin'
  ];

  
  /* 
  callSheetDetails: object = [
    {value: 'single', viewValue: 'Single Callsheet'},
    {value: 'double', viewValue: 'Double Callsheet'},
    {value: 'special', viewValue: 'Special Callsheet'},
    {value: 'sunday', viewValue: 'Sunday Callsheet'}
  ]; */

  callSheetMasterDetails: any = [];
  callSheetType: string = "";

  DocShootingSchedule: any = [];

  // date = new FormControl(new Date());
  date = "";
  test = [];

  // drop(event: CdkDragDrop<string[]>) {
  //   if (event.previousContainer === event.container) {
  //     console.log('dropped Event', `> dropped '${event.item.data}' into '${event.container.id}'`);
  //     moveItemInArray(
  //       event.container.data,
  //       event.previousIndex,
  //       event.currentIndex
  //     );
  //   } else {
  //     console.log('dropped Event', `> dropped '${event.item.data}' into '${event.container.id}'`);
  //     transferArrayItem(
  //       event.previousContainer.data,
  //       event.container.data,
  //       event.previousIndex,
  //       event.currentIndex
  //     );
  //   }
  //   }

  //     this.pre = `
  // activeCustomers:
  // ${JSON.stringify(this.activeCustomers, null, ' ')}

  // inactiveCustomers:
  // ${JSON.stringify(this.inactiveCustomers, null, ' ')}`;
  //   }

  //   pre = `
  // activeCustomers:
  // ${JSON.stringify(this.activeCustomers, null, ' ')}

  // inactiveCustomers:
  // ${JSON.stringify(this.inactiveCustomers, null, ' ')}`;


  constructor(
    private modalService: NgbModal,
    //private mapsAPILoader: MapsAPILoader,
    //private ngZone: NgZone,
    private projectService: ProjectService,
    private authService: AuthService,
    private navigationService: NavigationService,
    private router: Router,
    private toastr: ToastrService,
    // private activeModal: NgbActiveModal,
    protected shootingScheduleService: ShootingScheduleService,
    private sortPipe: SortPipe,
  ) {

    const user = this.authService.userValue;
    this.user_id = user.id;

    this.displayedColumns = ['sceneno', 'sluglineid', 'context', 'setting', 'sequence', 'castid', 'shootloctaion', 'pages', 'esth'];
    // this.groupByColumns = ['sceneno'];
    //this.testsort('sceneno', false);

    this.weeks[0].assigned = [
      {
        id: 'Day-1',
        // date: this.date.value,
        date: "",
        shotlist: []
      },
    ];
    // for (let week of this.assignedDays) {
    //   this.connectedToo.push(week.id);
    // };
    /* this.activeCustomers = [{
      id: 'Unassigned',
      shotlist: [
        {
          sceneno: "SC1",
          sluglineid: "SL6",
          context: "INT/EXT",
          setting: "BANK",
          Description: "Gabriel grabs his cell and dials.",
          sequence: "SUNRISE",
          castid: ["2"],
          shootloctaion: "Chicago",
          pages: "1/8",
          esth: "#",
          id: 1
        },
        {
          sceneno: "SC2",
          sluglineid: "SL6",
          context: "INT/EXT",
          setting: "BANK",
          Description: "Gabriel grabs his cell and dials.",
          sequence: "SUNRISE",
          castid: ["2"],
          shootloctaion: "Chicago",
          pages: "1/8",
          esth: "#",
          id: 1
        },
        {
          sceneno: "SC3",
          sluglineid: "SL6",
          context: "INT/EXT",
          setting: "BANK",
          Description: "Gabriel grabs his cell and dials.",
          sequence: "SUNRISE",
          castid: ["2"],
          shootloctaion: "Chicago",
          pages: "1/8",
          esth: "#",
          id: 1
        },
        {
          sceneno: "SC4",
          sluglineid: "SL6",
          context: "INT/EXT",
          setting: "BANK",
          Description: "Gabriel grabs his cell and dials.",
          sequence: "SUNRISE",
          castid: ["2"],
          shootloctaion: "Chicago",
          pages: "1/8",
          esth: "#",
          id: 1
        },
        {
          sceneno: "SC5",
          sluglineid: "SL6",
          context: "INT/EXT",
          setting: "BANK",
          Description: "Gabriel grabs his cell and dials.",
          sequence: "SUNRISE",
          castid: ["2"],
          shootloctaion: "Chicago",
          pages: "1/8",
          esth: "#",
          id: 1
        },
        {
          sceneno: "SC6",
          sluglineid: "SL6",
          context: "INT/EXT",
          setting: "BANK",
          Description: "Gabriel grabs his cell and dials.",
          sequence: "SUNRISE",
          castid: ["2"],
          shootloctaion: "Chicago",
          pages: "1/8",
          esth: "#",
          id: 1
        },
        {
          sceneno: "SC7",
          sluglineid: "SL6",
          context: "INT/EXT",
          setting: "BANK",
          Description: "Gabriel grabs his cell and dials.",
          sequence: "SUNRISE",
          castid: ["2"],
          shootloctaion: "Chicago",
          pages: "1/8",
          esth: "#",
          id: 1
        },
        {
          sceneno: "SC8",
          sluglineid: "SL6",
          context: "INT/EXT",
          setting: "BANK",
          Description: "Gabriel grabs his cell and dials.",
          sequence: "SUNRISE",
          castid: ["2"],
          shootloctaion: "Chicago",
          pages: "1/8",
          esth: "#",
          id: 1
        }
      ]
    }
    ]; */

    // for (let week of this.activeCustomers) {
    //   this.connectedToo.push(week.id);
    // };
  }

  add() {

    var leng_1 = {
      id: 'Day-' + (this.assignedDays.length + 1),
      // date: this.date.value,
      date: this.date,
      shotlist: []
    }
    // this.assignedDays[0].assigned.unshift(leng_1);
    this.assignedDays.unshift(leng_1);
    this.connectedToo.push(leng_1.id);
  }
  // movedParentOnly = false;
  // movedParentToChild = false;
  
  drop = async(event: CdkDragDrop<string[]>)=> {

      // alert()
      if(this.projectSharedType == 'SharedProject' && (this.projectMenuType == 'Read' || this.projectMenuType == 'No' )){
        // alert(123)
        return;
      }
    this.firstDay = '';
    this.lastDay = '';
    this.sluglineNumber = '';
    var sluglineNumber; 
    var sluglineNumber1;
    var sluglineData;
    if(this.projectStatusShootingScedule == 'Viewer'){
      this.toastr.warning("You only for viewer", "Warning!", { timeOut: 1000, closeButton: true, progressBar: true });
      return;
    }
    console.log('Kiling events',event);
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      transferArrayItem(event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex);
    }
    let dragSchedule = [{
      assigned: this.assignedDays,
      unassigned: this.UnassignedDays,
    }];
    let dragScheduleWithOutUnassigned=[{
      assigned: this.assignedDays,
    }];
    let assignedToUnassigned = [{
      assigned: this.assignedDays
    }]
    console.log("Printing assigned days",this.assignedDays)
      if(event.previousContainer.id != event.container.id && this.groupByLocation == false){
        console.log("Prinitng container 1" )
        if(event.previousContainer.id != 'Unassigned' && event.container.id != 'Unassigned'){
          sluglineNumber1 = event.container.data[event.currentIndex];
          console.log("Printing and slugline number",sluglineNumber1)
          sluglineNumber = sluglineNumber1.slugnumber;
          console.log("Prinitng slugline number",sluglineNumber)
          this.dayChecking(dragScheduleWithOutUnassigned,sluglineNumber,event.previousContainer.id,event.container.id,event.previousIndex,event.currentIndex);
        }else{
          this.shootingScheduleService.updateshootingscheduleById(this.document_id, dragSchedule)
          .subscribe(
            data => {
              if (data.success == true) {
                this.toastr.success('Success', 'Updated Successfully!', { timeOut: 500, closeButton: true, progressBar: true });
                }
                this.loading = false;
              },
              error => {
                // CLASS IN PROGRESS BAR SWEET ALERT
                // positionClass : "toast-center-center"

                //this.toastr.error('Something went wrong. Try again later', 'Error!', { timeOut: 3000, closeButton: true, progressBar: true });
                this.loading = false;
              });
        }
      }else if(event.previousContainer.id != event.container.id && this.groupByLocation == true){
        if(event.container.id == 'Unassigned'){

              sluglineData = event.container.data[event.currentIndex];
              this.shootingScheduleService.shootinigScheduleWithGroupBy(this.document_id,assignedToUnassigned,sluglineData)
              .subscribe(
                data =>{
                  if (data.success == true) {
                    this.toastr.success('Success', 'Updated Successfully!', { timeOut: 3000, closeButton: true, progressBar: true });
                    }
                  console.log("Printing data 3d way",data)
                }
              )
            }else if(event.container.id != 'Unassigned'){
              if(event.previousContainer.id != 'Unassigned' && event.container.id != 'Unassigned'){
                sluglineNumber1=event.container.data[event.currentIndex];
                sluglineNumber = sluglineNumber1.slugnumber;
                this.dayChecking(dragScheduleWithOutUnassigned,sluglineNumber,event.previousContainer.id,event.container.id,event.previousIndex,event.currentIndex);
              }else{
                sluglineNumber1=event.container.data[event.currentIndex];
                sluglineNumber = sluglineNumber1.slugnumber;
                console.log("Printing slugline numbers",sluglineNumber)
                this.shootingScheduleService.shootingScheduleUpdateUnAssigned(this.document_id,dragScheduleWithOutUnassigned,sluglineNumber)
                .subscribe(
                  data=>{
                    if (data.success == true) {
                      this.toastr.success('Success', 'Updated Successfully!', { timeOut: 3000, closeButton: true, progressBar: true });
                      }
                    console.log("Printing results",data)
                  }
                )
              }
            }
       }
  }
  modelreferenceMove:any;
  firstDay:any;
  lastDay:any;
  sluglineNumber:any;
  dayChecking(dragScheduleWithOutUnassigned,sluglineNumber,previousContainerId,currentContainerId,previousIndex,currentIndex){
    // this.Save
    this.firstDay = previousContainerId;
    this.lastDay = currentContainerId;
    this.sluglineNumber = sluglineNumber;
    this.modelreferenceMove=this.modalService.open(this.Save,{
      ariaLabelledBy: "modal-basic-title",
      windowClass:'popup',
      size: "md",
      backdrop : 'static',
      keyboard : false
    })
    this.modelreferenceMove.result.then(data=>{
      console.log("Printing data",data)
      if(data == true){
        this.shootingScheduleService.shootingScheduleUpdateUnAssigned(this.document_id,dragScheduleWithOutUnassigned,sluglineNumber)
        .subscribe(
          data=>{
            if (data.success == true) {
              this.toastr.success('Success', 'Updated Successfully!', { timeOut: 3000, closeButton: true, progressBar: true });
              }
            console.log("Printing results",data)
          }
        )
      }else if(data == false){
        var retriveSlugline;
        previousContainerId
        this.assignedDays.filter(element =>{
          if(element.id == currentContainerId ){
            retriveSlugline =element.shotlist.splice(currentIndex,1)
          }
        })
        console.log("Printing Correct Satement",retriveSlugline)
        this.assignedDays.filter(element=>{
            if(element.id == previousContainerId){
              element.shotlist.splice(previousIndex,0,retriveSlugline[0])
            }
          })
      }

    })
      

  }
  popupAll(){
    this.modelreferenceMove.close(false);
  }
  saveDocument(){
    this.modelreferenceMove.close(true);
  }


  public onDate(event, id): void {
    console.log("Evenst inside a fate",event)
    // this.assignedDays[0].assigned.forEach(element => {
    this.assignedDays.forEach(element => {
      if (element.id == id) {
        element.date = event;
        console.log('reference element',element);
      }
    });
    console.log('event, id, this.date',event, id, this.date);
    console.log('Assignes Days',this.assignedDays);
    // return
    this.UpdateshootingSchedule();
  }
  showPopup(){
    $('.filter-location').css({'display':'block'});
  }

  popupclose(){
    // $('.filter-location').css({'display':'none'});
  }

  closepop(){
    $('.filter-location').css({'display':'none'});
  }

  testsort(sortby) {
    // debugger
    //   this.criteria = {
    //   property: sortby,
    //   descending: value
    // };
    console.log("Priting Unassigned days",this.UnassignedDays)
    // return false;
    this.UnassignedDays[0].shotlist = this.sortPipe.transform(this.UnassignedDays[0].shotlist, "desc", sortby);

    console.log('this is shotlist reference',this.UnassignedDays[0].shotlist);
  }
  projectStatusShootingScedule : any;
  projectSharedType : any;
  projectMenuType: any
  documentType : any;
  ngOnInit() {
    this.documentType = localStorage.getItem('documentType')

    this.projectSharedType = localStorage.getItem('projectType')
    if(this.projectSharedType == 'SharedProject' ){
      
      var submenu = JSON.parse(localStorage.getItem('projectStatus'))
      this.projectMenuType = submenu[1].submenuArray[2].subMenuStatus

    }


    this.project_id = localStorage.getItem('projectId');
    this.document_id = localStorage.getItem('documentId');
    setTimeout(x => { 
      this.document_name = localStorage.getItem('documentName');
      this.project_name = localStorage.getItem('projectName'); 
    },100);

    this.navigationService.publishNavigationChange(this.project_id, this.document_id);
    this.check();

    this.fetchScenes();
    this.fetchCallSheetMaster();
    // this.fetchCallSheets();
    //this.loaddata(); 
    // this.sortPipe.transform(this.UnassignedDays, "desc", "numbering");
  }

  ngAfterViewInit() {
    // this.saveShot(this.businessId);
  }

  loaddata() {

    this.shootingScheduleService.fetchshootingschedulebyid('5fd319f45a6a5c12f9ed41c3')
      .subscribe(
        (data: any) => {
          console.log(data);
          data.response.data[0].dayunassigned.forEach((item, index) => {
            item.id = index + 1;
          });
          
          this._serviceData = data.response.data;
          this._alldata = data.response.data[0];

          // for (let week of this._alldata) {
          //   this.connectedTo.push(week.key);
          // };

          console.log(this._alldata);

          var keys = Object.keys(this._serviceData[0]);

          for (var key in this._serviceData[0]) {
            var arr = this._serviceData[0][key];
            this.connectedTo.push(key);
            console.log(this.connectedTo);
            this.break = key;
            for (var i = 0; i < arr.length; i++) {
              var obj = arr[i];
              this.pusheditems.push(obj);
            }
            // this.pusheditems.push({'key': key}) ;
          }
          //console.log(this.pusheditems);

          // this.dataSource.data = this.addGroups(this.pusheditems, this.groupByColumns);
          // this.dataSource.filterPredicate = this.customFilterPredicate.bind(this);
          // this.dataSource.filter = performance.now().toString();
        },
        (err: any) => console.log(err)
      );
  }

  check() {
    if (this.project_id == null && this.document_id == null) {
      this.router.navigate(['/projects/'])
    } else if (this.document_id == null) {
      this.router.navigate(['/projects/', this.project_id, 'documents'])
      this.toastr.error("Please Select a Document", '', { timeOut: 3000, closeButton: true, progressBar: true });
    }
  }

  arr = [
    {
      id: 'Unassigned',
      date: this.date,
      shotlist: []
    },
  ];

  // FETCHING CALL SHEET MASTER
  fetchCallSheetMaster() {
    this.shootingScheduleService.fetchCallSheetMaster()
      .subscribe(responseData => {
        this.callSheetMasterDetails = responseData.CallSheetMasterData;
          console.log("Printing Call Sheet Master Response: ", this.callSheetMasterDetails);
      });
    // console.log("Printing Call Sheet: ", "responseData");
  }
  
  /* 
  // FETCHING DAY WISE CALL SHEETS
  fetchCallSheets() {
    const UserId = "603cde7c64100e0a2c3b704f";
    const DayId = "Day-2";
    this.shootingScheduleService.fetchDaywiseCallSheets(this.project_id, this.document_id, UserId, DayId)
      .subscribe(responseData => {
          console.log("Printing Call Sheet: ", responseData);
      });
    // console.log("Printing Call Sheet: ", "responseData");
  } */

  fetchScenes() {
    this.moduleInnerLoading = true;
    const user = this.authService.userValue;
    this.businessId = user.id;
    this.projectService.fetchScenes(this.project_id, this.document_id)
      .subscribe(
        async(data) => {
          console.log("this is shooting schedule reference",data);
          // return
          if (data.success == true) {
            let count = data.scenesList.length;
            if (count > 0) {
              let dbScenesObject = data.scenesList[count - 1];
              let scenesList;
              this.screenplay_id = dbScenesObject._id;//screenplay - autoincrement id
              try {
                this.scenesList = JSON.parse(dbScenesObject.scenesList);
              } catch (e) {
                this.scenesList = dbScenesObject.scenesList;
              }
              this.dbScenesObject = dbScenesObject;
              console.log('this.scenesList views',this.scenesList);
              this.context = "";
              this.sequence = "";
              this.setting = "";
              this.numbering = "";
              this.sluglineid = "";
              this.pages = "";
              this.location = "";
              this.scene_id = "";

              for (let [key, sceneObject] of Object.entries(this.scenesList)) {
                this.scene_id = sceneObject['scene_id'];
                this.characters = sceneObject['characters'];
                // this.storylocationfiltertemp.push(sceneObject['locations']);
                var index = this.scenesList.findIndex(x => x.scene_id === this.scene_id);
                this.sceneposition = index + 1;
                for (let [key, scenebody] of Object.entries(sceneObject['scene_body'])) {
                  if (scenebody['slugline_heading'] != undefined) {
                    this.context = scenebody['slugline_heading']['context']['en'];
                    this.sequence = scenebody['slugline_heading']['sequence']['en'];
                    this.setting = scenebody['slugline_heading']['setting']['en'];
                    this.numbering = scenebody['slugline_heading']['numbering'];
                    this.sluglineid = scenebody['slugline_id'];
                    this.pages = scenebody['slugline_pages'];
                    this.slugline_characters = scenebody['slugline_characters'];
                    // this.location = scenebody['slugline_locations']['loc_name'];
                    this.location = scenebody['slugline_locations'];

                    // setTimeout(x => { 
                      
                    
                      var CharacterIds = [];
                      this.slugline_characters.forEach(slugChars => {
                        if(slugChars != "") {
                          var scCharacters = this.characters.find(c => c.character === slugChars);
                          if(scCharacters)
                          CharacterIds.push(scCharacters.castId);
                        }
                      });
                      // console.log("Printing Slug CharacterIds: ",CharacterIds);
                      // console.log(this.context, this.sequence, this.setting, this.numbering, this.location);
                      if(localStorage.getItem("documentType") == "0" || !localStorage.getItem("documentType") ){
                        this.arr[0].shotlist.push( {
                          sluglineid: this.sluglineid,
                          sceneno: "SC"+ this.sceneposition,
                          numbering: this.sceneposition +'.'+ this.numbering, //SL.No
                          // slugnumber: parseInt(this.numbering),
                          // sceneNumber : parseInt(this.sceneposition),
                          slugnumber: this.numbering,
                          sceneNumber : this.sceneposition,
                          context: this.context, //I.E
                          setting: this.setting, //slug line setting
                          sequence: this.sequence, //D.N
                          // castid: ["2", "3"],
                          castid: CharacterIds,
                          shootlocation: this.location,
                          pages: this.pages,
                          esth: "",
                          flag: "",
                          scene_id: this.scene_id
                        });
                      }else if(localStorage.getItem("documentType") == "1")
                      this.arr[0].shotlist.push( {
                        sluglineid: this.sluglineid,
                        sceneno: "SC"+ this.sceneposition,
                        numbering:  this.numbering, //SL.No
                        // slugnumber: parseInt(this.numbering),
                        // sceneNumber : parseInt(this.sceneposition),
                        slugnumber: this.numbering,
                        sceneNumber : this.sceneposition,
                        context: this.context, //I.E
                        setting: this.setting, //slug line setting
                        sequence: this.sequence, //D.N
                        // castid: ["2", "3"],
                        castid: CharacterIds,
                        shootlocation: this.location,
                        pages: this.pages,
                        esth: "",
                        flag: "",
                        scene_id: this.scene_id
                      });
                      // },1000);                            
                    }
                  }
                }
              }
            }
            console.log('this.arr',this.arr);          
            this.loadEditor = true;
          this.weeks[0].unassigned.push(this.arr[0]);
          console.log("this is weeks reference",this.weeks)
          // return
          this.saveShot(this.businessId,this.arr);
          await setTimeout(async(x) => {
            await this.findShootingSchedule();
            console.log("Printing enter")
          }, 500);
        });
        this.moduleInnerLoading = false;
  }

  saveShot =(businessId, arr) => {
        var unassigned_old=[];
        var assigned_old=[];
        this.shootingScheduleService.fetchshootingschedulebyid(this.document_id)
        .subscribe(
          data =>{

            
          console.log("this is refer inside a looping3",data.response.unassigned)
          console.log("this is refer inside a looping31", data.response.assigned)
          console.log("this is weeking update",this.weeks)
          // return
           
            //SHOOTLOCATION UPDATE POSITION
            this.weeks[0].unassigned.forEach(element1 =>{
            element1.shotlist.forEach(element4 => {
              if(data.response.assigned.length > 0){
                data.response.assigned.forEach(element2 => {
                  element2.shotlist.forEach(element5 => {
                      if(element4.sluglineid == element5.sluglineid ){
                        // alert("Priniter")
                        element5.shootlocation = element4.shootlocation;
                        element5.slugnumber = element4.slugnumber;
                        if(this.documentType == "0" || !this.documentType){
                          element5.numbering = element4.sceneNumber + '.' + element4.slugnumber
                        }else if(this.documentType == "1"){
                          element5.numbering = element4.slugnumber

                        }
                      }
                  });
                });
              }

              if(data.response.unassigned.length > 0){
                data.response.unassigned.forEach(element3 => {
                  element3.shotlist.forEach(element6 => {
                    if(element4.sluglineid == element6.sluglineid ){
                      element6.shootlocation=element4.shootlocation;
                      element6.slugnumber=element4.slugnumber;
                      if(this.documentType == "0" || !this.documentType){
                        element6.numbering = element4.sceneNumber + '.' + element4.slugnumber;
                      }else if(this.documentType == "1"){
                        element6.numbering = element4.slugnumber;
                      }
                    }
                  });
                });
              }

            }); 
          });
          unassigned_old = data.response.unassigned;
          assigned_old = data.response.assigned;
        },
        err =>{
          
        }
        )
        var ScheduleData
        
        setTimeout(() => {
        console.log("Printing slugline numbers after",assigned_old)
          // console.log("refernce iniside a looping1",unassigned_old)
          console.log("refernce unassigned old",unassigned_old)
          console.log("refernce unassigned new",this.weeks[0].unassigned)
          if(unassigned_old.length == 0 && assigned_old.length == 0){
            //FIRST TIME INSERT SHOOTING SCHEDULE DATA
            console.log("Enterd First time Shooting Schedule Data")
            ScheduleData = [{
              project_id: this.project_id,
              document_id: this.document_id,
              businessId: businessId,
              assigned: this.weeks[0].assigned,
              unassigned: this.weeks[0].unassigned,
            }]
          }else{
            //UPDATE SHOOTING SCHEDULE DATA
            console.log("Printing Secoind Time Shooting Schedule Data")
            ScheduleData = [{
              project_id: this.project_id,
              document_id: this.document_id,
              businessId: businessId,
              assigned: assigned_old,
              unassigned: unassigned_old,
            }]
          }
          console.log("this is saveshot listener",ScheduleData)
          // return false;
           this.shootingScheduleService.saveShootingschedule(ScheduleData)
            .subscribe(
              data => {
                console.log('data,',data);
                if (data.success == true) {
                  // this.toastr.success(data.msg, 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
                }
                if(data.response){
                  // this.toastr.success(data.msg, 'Updated Success!', { timeOut: 3000, closeButton: true, progressBar: true });
                }
                this.loading = false;
              },
              error => {
                //this.toastr.error('Something went wrong. Try again later', 'Error!', { timeOut: 3000, closeButton: true, progressBar: true });
                this.loading = false;
              }); 
        }, 300);
  }
  tempUnassigned=[];
  unAssignedLength:any;

  shootLocationFilterTemp=[];
  shootLocationFilter=[];
  shootLocationFinalOutput=[];

  // storylocationfiltertemp=[];
  storylocationfilter=[];
  storylocationfinalOutput=[];
  
  findShootingSchedule() {
    this.moduleInnerLoading = true;
    this.shootingScheduleService.fetchshootingschedulebyid(this.document_id)
      .subscribe(
        (data: any) => {
          if (data.response.length == 0) {
            console.log("minion projects",data.response)
            // this.saveShot(this.businessId, this.arr);
            // this.fetchScenes();
          }
          else {
            this.UnassignedDays = [];
            this.assignedDays = []
            // console.log("this is document id",this.document_id)
            // console.log("Found Data form shooting schedule reference frrom hari :", data);
          


            data.response.assigned.forEach(element => {
              this.shootingScheduleService.fetchDaywiseCallSheets(this.project_id, this.document_id, this.user_id, element.id)
              .subscribe(responseData => {
                  if(responseData.CallSheetData[0]){
                    
                    element.callSheetType = responseData.CallSheetData[0].callSheetType;
                  }
              });

              console.log('shooting elements',element);
              console.log("this is assigned reference",element);
              this.assignedDays.push(element);
            });
            console.log("unassimged days reference",data.response)
            this.UnassignedDays.push(data.response.unassigned[0]);
            this.unAssignedLength = this.UnassignedDays[0].shotlist.length;
            this.tempUnassigned.push(data.response.unassigned[0]);
            for (let week of this.assignedDays) {
              this.connectedToo.push(week.id);
            };

            data.response.unassigned[0].shotlist.forEach(unelement => {
              this.oldSLCount.push(unelement);
              this.storylocationfilter.push(unelement.setting);
              this.shootLocationFilterTemp.push(unelement.shootlocation);

            });
            this.shootLocationFilterTemp.forEach(element1 => {
              element1.forEach(element => {
                this.shootLocationFilter.push(element);
              });
            });

             this.storylocationfinalOutput = [...new Set(this.storylocationfilter)];
             this.shootLocationFinalOutput = [...new Set(this.shootLocationFilter)];
            data.response.assigned.forEach(element => {
              element.shotlist.forEach(element1 => {
                this.oldSLCount.push(element1);
              });
            });

            console.log(this.oldSLCount);

            var a1 = this.arr[0].shotlist;
            var a2 = this.oldSLCount;
            console.log("Printing A1",a1)
            console.log("Printing A1",a2)
            this.UnassignedDays[0].shotlist.forEach(item => item["flag"] = "");
            this.tempUnassigned[0].shotlist.forEach(item => item["flag"] = "");

            const diffresults = a1.filter(({ sluglineid: id1 }) => !a2.some(({ sluglineid: id2 }) => 
            id2 === id1)
            
            );
            console.log("Printing assigend data via 2 ",this.assignedDays)
            // this.assignedDays.reverse();
            console.log("this is reference from the oputputs",diffresults)
            if (diffresults.length != 0) {
              diffresults.forEach(difflag => {
                Object.assign(difflag, { flag: "1" });
                this.UnassignedDays[0].shotlist.push(difflag);
                // this.tempUnassigned[0].shotlist.push(difflag);
                
              });
              
              console.log("Printig Details after flag", this.UnassignedDays[0].shotlist)
              // console.log("Printing assigend data via ",this.UnassignedDays)

              // return false;
              this.UpdateshootingSchedule();
            }

            else {
              console.log("no data to update")
            }

          }
        });

    console.log("ass:", this.assignedDays);
    setTimeout(() => {
      
      console.log("unass:", this.UnassignedDays);
      console.log("unass:2",  this.tempUnassigned);
    }, 500);
    this.moduleInnerLoading = false;
  }

  updateloc(assigned, unassigned) {
    assigned.forEach(element => {
      const assdiffresults = element.shotlist.filter(({ sluglineid: id1 }) => this.arr[0].shotlist.some(({ sluglineid: id2 }) =>
        id1 === id2));
      const assdiffresults_1 = this.arr[0].shotlist.filter(({ sluglineid: id1 }) => element.shotlist.some(({ sluglineid: id2 }) =>
        id1 === id2));
      assdiffresults.forEach(assdiff => {
        // Object.assign(assdiff, { shootloctaion: assdiffresults_1[0].shootloctaion });
        Object.assign(assdiff, { shootlocation: assdiffresults_1[0].shootloctaion });
      });
    });
    unassigned.forEach(element_1 => {
      const unassdiffresults = element_1.shotlist.filter(({ sluglineid: id1 }) => this.arr[0].shotlist.some(({ sluglineid: id2 }) =>
        id1 === id2));
      const unassdiffresults_1 = this.arr[0].shotlist.filter(({ sluglineid: id1 }) => element_1.shotlist.some(({ sluglineid: id2 }) =>
        id1 === id2));
      unassdiffresults.forEach((unassdiff, index) => {
        Object.assign(unassdiff, { shootlocation: unassdiffresults_1[index]?.shootloctaion ? unassdiffresults_1[index]?.shootloctaion : "" });
        // Object.assign(unassdiff, { shootloctaion: unassdiffresults_1[index]?.shootloctaion ? unassdiffresults_1[index]?.shootloctaion : "" });
      });
    });
  }

  
  

  UpdateshootingSchedule() {
    console.log(this.UnassignedDays[0]);

    let UpdateScheduleData = [{
      assigned: this.assignedDays,
      unassigned: this.UnassignedDays[0],
    }]

    this.shootingScheduleService.updateshootingscheduleById(this.document_id, UpdateScheduleData)
      .subscribe(
        data => {
          //console.log(data);
          if (data.success == true) {
            
            // console.log("this is sooting scedule reference")
            // this.toastr.success(data.msg, 'Updated Shooting Scedule!', { timeOut: 3000, closeButton: true, progressBar: true });
            this.findShootingSchedule();
            //this.loaddata();
          }
          this.loading = false;
        },
        error => {
          //this.toastr.error('Something went wrong. Try again later', 'Error!', { timeOut: 3000, closeButton: true, progressBar: true });
          this.loading = false;
        });

  }

  public clonesl(i,Sluglin,Location,sluglineId) {

    console.log("This is Popup",i);
    
    const modalRef = this.modalService.open(SluglineClonePopupComponent, { ariaLabelledBy: 'modal-basic-title', size: 'lg', centered: true });
    modalRef.componentInstance.document_id = this.document_id;
    modalRef.componentInstance.assignedDays = this.assignedDays;
    modalRef.componentInstance.unassignedDays = this.UnassignedDays;
    modalRef.componentInstance.weeks = this.weeks;
    modalRef.componentInstance.index = i;
    modalRef.componentInstance.SluglinName = Sluglin;
    modalRef.componentInstance.LocationName = Location;
    modalRef.componentInstance.sluglineId = sluglineId;
    modalRef.result.then((result) => {
    });   
  }

  displayNotes(content, sluglineNotes) {
    this.sluglineNotes = sluglineNotes;
    this.modalService.open(content, { size: 'lg', centered: true });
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


  public onFileOpenClick(): void {

    document.getElementById('open_sfdt').click();
  }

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

  // UPDATE CALL SHEET TYPE
  updateCallSheetType(callSheetType, dayId) {
    const userId = this.user_id;
    this.shootingScheduleService.updateCallSheetType(this.project_id, this.document_id, userId, dayId, callSheetType)
      .subscribe(
        data => {
          console.log("Printing Callsheet Update Status: ", data);
          this.UpdateshootingSchedule();
          /* 
          if (data.success == true) {
            this.toastr.success(data.msg, 'Update Success!', { timeOut: 3000, closeButton: true, progressBar: true });
          }
          this.loading = false; */
        },
        error => {
          //this.toastr.error('Something went wrong. Try again later', 'Error!', { timeOut: 3000, closeButton: true, progressBar: true });
          /* this.loading = false; */
        }
      );
  }

  // FETCHING DOCUMENT SHOOTING SCHEDULE
  findDocShootingSchedule() {
    this.shootingScheduleService.fetchDocShootingSchedule(this.document_id)
      .subscribe(
        (data: any) => {
          // console.log("Printing Doc Shooting Schedule Data: ", data);
          this.DocShootingSchedule = data;
        });
        
  }

  // OPEN CALL SHEET POPUP
  openCallSheet = async (currentDayData)=>{
    if(currentDayData.callSheetType) {
      this.findDocShootingSchedule();
      this.moduleInnerLoading = true;
      // await console.log("Printing Data types",this.DocShootingSchedule.ShootingScheduleList)
      setTimeout(x => { 
        const modalRef = this.modalService.open(CallsheetPopupComponent, { ariaLabelledBy: 'modal-basic-title', size: 'xl' })
        modalRef.componentInstance.DayId = currentDayData.id;
        modalRef.componentInstance.DayDate = currentDayData.date;
        modalRef.componentInstance.AssignedData = currentDayData;
        modalRef.componentInstance.DocShootingSchedule = this.DocShootingSchedule.ShootingScheduleList;
        modalRef.result.then((result) => {
        });
        this.moduleInnerLoading = false;
      },1000);
    } else {
      console.log("CallSheet Type is not available!");
    }
  }
  
  
  openpopup(scene_id,slugline_id, SLdata){
    console.log("refernce sluglines data",SLdata)
    const modalRef = this.modalService.open(ShootingPopupComponent, { ariaLabelledBy: 'modal-basic-title', size: 'lg' })
    modalRef.componentInstance.slugline_id = slugline_id;
    modalRef.componentInstance.scene_id = scene_id;
    modalRef.componentInstance.SLdata = SLdata;
    modalRef.result.then((result) => {
    });
  }

  openFormModal(sluglineid, schedata, type) {

    var preLoc = "";
    this.moduleInnerLoading = true;
    const user = this.authService.userValue;
    this.businessId = user.id;

    this.scenesList.forEach(element => {
      element.scene_body.filter(obj => {
        const diffresults = obj.slugline_id === sluglineid;
        if (diffresults == true) {
          preLoc = obj.slugline_locations;
        }
      });
    });

    const modalRef = this.modalService.open(ShootingModalComponent, { ariaLabelledBy: 'modal-basic-title' })
    modalRef.componentInstance.ShootLocation = preLoc;
    modalRef.result.then((result) => {
      if (result != 'close') {
        //this.getAllProjects();
        console.log(result);
        console.log(this.scenesList);

        this.scenesList.forEach(element => {
          element.scene_body.filter(obj => {
            const diffresults = obj.slugline_id === sluglineid;
            if (diffresults == true) {
              Object.assign(obj, { slugline_locations: result[0] });
            }
          });
        });

        console.log(this.scenesList);

        if (type == 'unass') {
          var U_result = schedata.shotlist.filter(obj => {
            const diffresults = obj.sluglineid === sluglineid;
            if (diffresults == true) {
              Object.assign(obj, { shootloctaion: result[0].loc_name });
            }
          });
        }
        else if (type == 'assig') {
          schedata.forEach(element => {
            var A_result = element.shotlist.filter(obj => {
              const diffresults = obj.sluglineid === sluglineid;
              if (diffresults == true) {
                Object.assign(obj, { shootloctaion: result[0].loc_name });
              }
            });
          });
        }

        console.log(schedata);
        this.UpdateshootingSchedule();

        this.projectService.updateScripts(this.project_id, this.document_id, this.scenesList)
          .subscribe(
            scheddata => {
              console.log(scheddata);
            });

      }
    }, (reason) => {
      console.log('Err!', reason);
    });
  }

  addFieldValue(index, keyname) {

    let resData = [];
    let element = [];

    let test = [];

    var currentElement = this.dataSource.data[index];
    resData = this._alldata[keyname];

    for (let i = 0; i <= index; i++) {
      element.push(resData[i]);
      // console.log(element);
    }

    for (let j = index + 1; j < resData.length; j++) {
      test.push(resData[j]);
      //console.log(test);
    }

    let _data = [];
    let _data1 = [];

    let _unass = [];

    let data_1 = [];

    data_1 = this._alldata;
    console.log(data_1);
    _data = this._alldata[keyname][index];
    //_data1 = data_1[0].dayunassigned.splice(index,1);
    //console.log(data.data[0].dayunassigned);
    // _unass = data_1[0].dayunassigned;

    var len = 0;

    var keys = Object.keys(data_1);

    for (let i = 0; i <= keys.length; i++) {
      len = i;
    }

    this.datalen = 'day_' + len;

    const groups = this.uniqueBy(
      this.dataSource.data.map(
        row => {
          const result = new Group();
          result.days = this.datalen;
          result.level = index + 1;
          return result;

        }
      ),
      JSON.stringify);


    keys.push(this.datalen);

    // resData = groups[0];

    this._alldata[keyname] = test;
    this._alldata[keys[len]] = element;

    console.log(this._alldata);

    //   this.shootingScheduleService.updateshootingscheduleById('5fd319f45a6a5c12f9ed41c3', this._alldata)
    //   .subscribe(
    //     data => {
    //     //console.log(data);
    //     if(data.success == true) {
    //         this.toastr.success(data.msg, 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
    //        this.loaddata();
    //     }
    //     this.loading = false;
    // },
    // error => {
    //     //this.toastr.error('Something went wrong. Try again later', 'Error!', { timeOut: 3000, closeButton: true, progressBar: true });
    //     this.loading = false;
    // });
  }


  //////////////////////////////////////////////////////////////////////////////////////////////////////

  groupBy(event, column) {
    if (localStorage.getItem('columnName') != null) {
      this.unGroupBy(event, localStorage.getItem('columnName'));
    }
    event.stopPropagation();
    this.checkGroupByColumn(column, true);
    this.dataSource.data = this.addGroups(this.pusheditems, this.groupByColumns);
    this.dataSource.filter = performance.now().toString();
    localStorage.setItem('columnName', column)
  }

  checkGroupByColumn(field, add) {
    let found = null;
    for (const column of this.groupByColumns) {
      if (column === field) {
        found = this.groupByColumns.indexOf(column, 0);
      }
    }
    if (found != null && found >= 0) {
      if (!add) {
        this.groupByColumns.splice(found, 1);
      }
    } else {
      if (add) {
        this.groupByColumns.push(field);
      }
    }
  }

  unGroupBy(event, column) {
    event.stopPropagation();
    this.checkGroupByColumn(column, false);
    this.dataSource.data = this.addGroups(this.pusheditems, this.groupByColumns);
    this.dataSource.filter = performance.now().toString();
  }

  // below is for grid row grouping
  customFilterPredicate(data: any | Group, filter: string): boolean {
    return (data instanceof Group) ? data.visible : this.getDataRowVisible(data);
  }

  getDataRowVisible(data: any): boolean {
    const groupRows = this.dataSource.data.filter(
      row => {
        if (!(row instanceof Group)) {
          return false;
        }
        let match = true;
        this.groupByColumns.forEach(column => {
          if (!row[column] || !data[column] || row[column] !== data[column]) {
            match = false;
          }
        });
        return match;
      }
    );

    if (groupRows.length === 0) {
      return true;
    }
    const parent = groupRows[0] as Group;
    return parent.visible && parent.expanded;
  }

  groupHeaderClick(row) {
    row.expanded = !row.expanded;
    this.dataSource.filter = performance.now().toString();  // bug here need to fix
  }

  addGroups(data: any[], groupByColumns: string[]): any[] {
    const rootGroup = new Group();
    rootGroup.expanded = true;
    return this.getSublevel(data, 0, groupByColumns, rootGroup);
  }

  getSublevel(data: any[], level: number, groupByColumns: string[], parent: Group): any[] {
    if (level >= groupByColumns.length) {
      return data;
    }
    const groups = this.uniqueBy(
      data.map(
        row => {
          const result = new Group();
          result.level = level + 1;
          result.parent = parent;
          for (let i = 0; i <= level; i++) {
            result[groupByColumns[i]] = row[groupByColumns[i]];
            console.log(result);
          }
          return result;

        }
      ),
      JSON.stringify);

    const currentColumn = groupByColumns[level];
    console.log(currentColumn);
    let subGroups = [];
    groups.forEach(group => {
      const rowsInGroup = data.filter(row => group[currentColumn] === row[currentColumn]);
      group.totalCounts = rowsInGroup.length;
      const subGroup = this.getSublevel(rowsInGroup, level + 1, groupByColumns, group);
      subGroup.push(group);
      subGroups = subGroups.concat(subGroup);
      // console.log(subGroup.unshift(group));
    });
    return subGroups;
  }

  uniqueBy(a, key) {

    const seen = {};
    return a.filter((item) => {
      const k = key(item);
      return seen.hasOwnProperty(k) ? false : (seen[k] = true);
    });
  }

  isGroup(index, item): boolean {
    //console.log(item);
    return item.level;
  }
  showShootlocation = false;
  showStorylocation = false;

  //GROUP BY LOCATION CHANGE WORKING BY HARI

  onChangeTake(event){
    console.log("Printing Change Event",event)
    if(event == 1){
      this.showShootlocation = true;
      this.showStorylocation = false;
    }else if(event == 2){
      this.showStorylocation = true;
      this.showShootlocation = false;
    }else{
      this.showShootlocation = false;
      this.showStorylocation = false;
      // this.findShootingSchedule();
      this.shootingScheduleService.fetchshootingschedulebyid(this.document_id)
    .subscribe(
      data =>{
        console.log("Datas entry from array",data)
        this.UnassignedDays[0].shotlist=data.response.unassigned[0].shotlist
        // console.log("Printing Shooting schedule 123",dbshotlistLength=data.response.unassigned[0].shotlist.length)
      }
      )
    }   
  }
  // unassignedSluglines = this.UnassignedDays[0].shotlist;
  groupByLocation = false;
  changeShootlocation(event){
    var locationType = 'shoot'
    var locationName = event
    if(event != 0){
      this.groupByLocation = true;
      this.shootingScheduleService.shootingschedulefilterbyid(this.document_id,locationType,locationName)
      .subscribe(
        data =>{
          console.log("Printing Data",data)
          this.UnassignedDays[0].shotlist = data.response;
        })
      }else if(event == 0){
        this.groupByLocation = false;
        // this.findShootingSchedule();
      }
      
    }
    
    changeStorylocation = async(event)=>{
      var locationType = 'story';
      var locationName = event;
      if(event != 0){
        this.groupByLocation = true;
      console.log("Printing Document Id",this.document_id)
      this.shootingScheduleService.shootingschedulefilterbyid(this.document_id,locationType,locationName)
      .subscribe(
        data =>{
          console.log("Printing Shooting Schedule Data",data)
          this.UnassignedDays[0].shotlist = data.response;
        })
    }else if(event != 0){
      this.groupByLocation = false;
      // this.findShootingSchedule();
    }

  }

  // SORTING THE ASSIGNED SHOOTING SCHEDULE

  onChangeSort(event){
    event.value
    console.log("Printing events",event.value)
  }


  SortingViaDateAssiggnedDays(sortType){
    // console.log("Prinitng sorting data",this.assignedDays.sort(this.compare))
    // console.log('Assignes Days',this.assignedDays);
    if(sortType == "asDay"){
      this.assignedDays.sort(this.asDay)
      
    }else if(sortType == "dsDay"){
      this.assignedDays.sort(this.dsDay)
      
    }else if(sortType == "asDate"){
      this.assignedDays.sort(this.asDate)
      
    }else if(sortType == "dsDate"){
      this.assignedDays.sort(this.dsDate)

    }

  }
  // aesending order day
  asDay( a, b ) {
    if ( a.id < b.id ){
      return -1;
    }
    if ( a.id > b.id ){
      return 1;
    }
    return 0;
  }
// decending order day
  dsDay( a, b ) {
    if ( a.id < b.id ){
      return 1;
    }
    if ( a.id > b.id ){
      return -1;
    }
    return 0;
  }
// Asending order date
  asDate( a, b ) {
    if ( a.date < b.date ){
      return -1;
    }
    if ( a.date > b.date ){
      return 1;
    }
    return 0;
  }
  // Decending order date
  dsDate( a, b ) {
    if ( a.date < b.date ){
      return 1;
    }
    if ( a.date > b.date ){
      return -1;
    }
    return 0;
  }
  

}
