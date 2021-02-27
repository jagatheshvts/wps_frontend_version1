import { Component, OnInit, ViewChild, ElementRef, ViewEncapsulation} from '@angular/core';
import { DocumentEditorComponent, PrintService } from '@syncfusion/ej2-angular-documenteditor';
import { NgbModal, ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { CdkDragDrop, moveItemInArray, transferArrayItem, CdkDropList } from '@angular/cdk/drag-drop';
import { FormControl } from '@angular/forms';
// import { MapsAPILoader, AgmMap } from '@agm/core';
// import { } from "googlemaps";
import { ProjectService } from '@app/shared/services/project.service';
import { AssignlocationService } from '@app/shared/services/assignlocation.service';
import { AuthService } from '@app/shared//services/auth.service';
import { ToastrService } from 'ngx-toastr';
import {NavigationService,IMenuItem,IChildItem} from '@app/shared/services/navigation.service';
import { Router, ActivatedRoute } from '@angular/router';
import { MatTableDataSource, MatTable } from '@angular/material/table';
import { ShootingScheduleService } from '@app/shared/services/shooting-schedule.service';
import { RowContext } from '@angular/cdk/table';
import clonedeep from 'lodash.clonedeep';
import { ShootingModalComponent } from '../shootingModal/shooting-modal.component';
import { Key } from 'protractor';
import { SortCriteria } from './sort.pipe';
import {Assignlocation} from '../../../shared/models/assignlocation'
import { from } from 'rxjs';
// import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

let arr1 = {
  unassigned :[],
  day : [{}]
};

let breakadd = [];

export class Group {
  level = 0;
  parent: Group;
  expanded = true;
  totalCounts = 0;
  days : string;
  get visible(): boolean {
    return !this.parent || (this.parent.visible && this.parent.expanded);
  }
}


@Component({
  selector: 'app-shooting-schedule',
  templateUrl: './shooting-schedule.component.html',
  styleUrls: ['./shooting-schedule.component.scss']
})
export class ShootingScheduleComponent implements OnInit {

  public documentEditor: DocumentEditorComponent;
  closeResult = '';
  public criteria: SortCriteria;

  //@ViewChild('div') hello: ElementRef;
  @ViewChild('table') table1: MatTable<any>;
  @ViewChild('list') list1: CdkDropList;
  //@ViewChild('search')
  //public searchElementRef: ElementRef;

  //public zoom: number;
  //public latitude: number;
  // public longitude: number;
  // public latlongs: any = [];
  // public latlong: any = {};
  //public searchControl: FormControl;
  //public agmMap: AgmMap;

  public dataSource = new MatTableDataSource<any | Group>([]);

  columns: any[];
  _serviceData: any[];
  val: String[];

  displayedColumns: string[];
  groupByColumns: string[] = [];
  private newAttribute: any = {};
  moduleInnerLoading: boolean = false;
  sluglineLocation : string = "";
  location: string;
  modelReference : any;
  //businessId: string = "5f685db7ef722d1e4cea86a0";
  // document_id: string = "5f840571abc8312eed2112f6";
  // project_id: string = "5f840530abc8312eed2112f5";
  document_id: string;
  project_id: string;
  screenplay_id: string = "";
  dbScenesObject = {};
  loadEditor: boolean = false;
  context: any = [];
  sequence: string = "";
  setting: string = "";
  numbering: string = "";
  sluglineid: string = "";
  sceneId: string = "";
  datalen: string ="";
  loading = false;
  scenesList: any;
  pusheditems = [];
  _alldata: any[];
  break;
  // locationName: string;
  location_name: any;
  nameLocation: string;

  showMyContainer: boolean = false;
  locationName = new Assignlocation();

  connectedTo = [];

  constructor(
    private modalService: NgbModal,
    //private mapsAPILoader: MapsAPILoader,
    //private ngZone: NgZone,
    private projectService: ProjectService,
    private AssignlocationService: AssignlocationService,
    private authService: AuthService,
    private navigationService: NavigationService,
    private router: Router,
    private toastr: ToastrService,
    // private activeModal: NgbActiveModal,
    protected shootingScheduleService: ShootingScheduleService,
  ) {
 
    this.displayedColumns = ['sceneno', 'sluglineid', 'context', 'setting', 'sequence', 'castid', 'shootloctaion', 'pages', 'esth'];
    // this.groupByColumns = ['sceneno'];
    this.testsort('sceneno', false);
   }

   testsort(sortby, value){
    //  debugger
   this.criteria = {
    property: sortby,
    descending: value
  };
}

  ngOnInit() {
    this.project_id = localStorage.getItem('projectId');
    this.document_id = localStorage.getItem('documentId');
    this.navigationService.publishNavigationChange(this.project_id, this.document_id);
    this.check();

    this.fetchScenes();
    this.loaddata();
  }

  loaddata(){
     
    this.shootingScheduleService.fetchshootingschedulebyid('603a3db64a46de11481df8b7')
    .subscribe(
      (data: any) => {
        console.log(data);
          data.response.unassigned.forEach((item, index) => {
            item.id = index + 1;
          });
          // debugger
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
           for( var i = 0; i < arr.length; i++ ) {
               var obj = arr[i];
              this.pusheditems.push(obj) ;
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

  check(){
    if (this.project_id == null && this.document_id == null) {
      this.router.navigate(['/projects/'])
    } else if (this.document_id == null) {
      this.router.navigate(['/projects/', this.project_id , 'documents'])
      this.toastr.error("Please Select a Document", '', { timeOut: 3000, closeButton: true, progressBar: true });
    }
  }

  AddShotcamera() {

    let AddTolist = {
      sluglineid: '',
      sceneno: "",
      numbering: '', //SL.No
      context: '', //I.E
      setting: 'End of Setup 1 of 1 - long shot - Est. Time:  0.00h',
      sequence: '', //D.N
      castid: '',
      shootloctaion: "",
      pages: "",
      esth: ""
    }
    this.arr.push(AddTolist);

  }


  arr = [];

  users: any[] = [
    {
      sluglineid: 1,
      sceneno: 'SC2',
      numbering: '1',
      context: 'EXT',
      setting: 'STARBUCKS COFFEE SHOP',
      Description: 'SILENCE -- no sounds on the SoundTacks',
      sequence: 'DAY',
      castid: ['1', '4'],
      shootloctaion: '',
      pages: '5/8',
      esth: '#'
    },
    {
      sluglineid: 2,
      sceneno: 'SC4',
      numbering: '2',
      context: 'INT',
      setting: 'BANK-CLOSEUP-GABRIEL',
      Description: 'He turns away from window',
      sequence: 'NIGHT',
      castid: ['3', '4', '5'],
      shootloctaion: '',
      pages: '7/8',
      esth: '#'
    },
    {
      sluglineid: 3,
      sceneno: 'SC3',
      numbering: '3',
      context: 'INT/EXT',
      setting: 'BANK',
      Description: 'Gabriel grabs his cell and dials.',
      sequence: 'SUNRISE',
      castid: ['2'],
      shootloctaion: '',
      pages: '1/8',
      esth: '#'
    }
  ];

  fetchScenes() {
    this.moduleInnerLoading = true;
    const user = this.authService.userValue;
    let businessId = user.id;
    this.projectService.fetchScenes(this.project_id, this.document_id)
      .subscribe(
        data => {
          console.log(data);
          if (data.success == true) {
            let count = data.scenesList.length;
            if (count > 0) {
              let dbScenesObject = data.scenesList[count - 1];
              let scenesList;
              this.screenplay_id = dbScenesObject._id;//screenplay - autoincrement id
              try {
                scenesList = JSON.parse(dbScenesObject.scenesList);
              } catch (e) {
                scenesList = dbScenesObject.scenesList;
              }
              this.dbScenesObject = dbScenesObject;
              console.log(scenesList);
              this.scenesList = scenesList;
              // this.sceneId = scenesList['scene_id'];
              this.sceneId = scenesList[0].scene_id;
              this.processSceneWithLocation(this.scenesList);

              console.log(this.sceneId);

             // this._alldata = scenesList;
              // this.context = "";
              // this.sequence = "";
              // this.setting = "";
              // this.numbering = "";
              // this.sluglineid = "";

              for (let [key, sceneObject] of Object.entries(scenesList)) {
                for (let [key, scenebody] of Object.entries(sceneObject['scene_body'])) {
                  if (scenebody['slugline_heading'] != undefined) {
                    this.context = scenebody['slugline_heading']['context']['en'];
                    this.sequence = scenebody['slugline_heading']['sequence']['en'];
                    this.setting = scenebody['slugline_heading']['setting']['en'];
                    this.numbering = scenebody['slugline_heading']['numbering'];
                    this.sluglineid = scenebody['slugline_id'];
                    console.log(this.context, this.sequence, this.setting, this.numbering);
                    this.arr.push(
                      {
                        sluglineid: this.sluglineid,
                        sceneno: "SC1",
                        numbering: this.numbering, //SL.No
                        context: this.context, //I.E
                        setting: this.setting, //slug line setting
                        sequence: this.sequence, //D.N
                        castid: "2",
                        shootloctaion: "",
                        pages: "5/8",
                        esth: ""
                      });
                    console.log(this.arr)                    
                  }
                }
              }
            }
          }
          this.loadEditor = true;
          this.moduleInnerLoading = false;
        }
      );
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


  //drop(event: CdkDragDrop<string[]>) {
    //moveItemInArray(this._alldata, event.previousIndex, event.currentIndex);
    // alert('');
    //moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    //console.log(this.pusheditems, event.previousIndex, event.currentIndex);
    // this._alldata = clonedeep(this._alldata);
  //}

  drop(event: CdkDragDrop<string[]>) {
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      transferArrayItem(event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex);
    }
  }
  processSceneWithLocation(scene)
  {
      this.scenesList[0].scene_body.forEach(slugline => { 
        this.findAssignLocation(slugline);    
        console.log(slugline);
      });
  }   
  openFormModal(slugline) {     
    this.modalService.open(ShootingModalComponent, { ariaLabelledBy: 'modal-basic-title' })
    .result.then((result) => {
      if(result != 'close') {
        //this.getAllProjects();
        console.log(result[0].loc_name , slugline); 
        slugline.shootloctaion = result[0].loc_name;
        this.location = slugline.shootloctaion;
        // console.log(sluglineid);
        // console.log(this._serviceData);
        // var locData = this._serviceData[0].dayunassigned;
        var locData = this._serviceData;
        this.shootingScheduleService.updateshootingscheduleById('603a3db64a46de11481df8b7', locData)
        .subscribe(
          data => {
          //console.log(data);
          if(data.success == true) {
              this.toastr.success(data.msg, 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
              this.loaddata();
              this.SaveAssignLocation(slugline);
              // this.findAssignLocation(this.sluglineid);
             // this.findAssignLocation(this.sluglineid);
             this.processSceneWithLocation(this.scenesList);
              console.log(this.project_id);
              console.log(this.document_id);
              console.log(this.sceneId);
              console.log(this.sluglineid);
              console.log(this.location);

          }
          this.loading = false;
      },
      error => {
          //this.toastr.error('Something went wrong. Try again later', 'Error!', { timeOut: 3000, closeButton: true, progressBar: true });
          this.loading = false;
      });
      }
    }, (reason) => {
      console.log('Err!', reason);
    });
  }

  updateFomModal(locationId, location, slugline) {     
    const modalRef = this.modalService.open(ShootingModalComponent, { ariaLabelledBy: 'modal-basic-title' });
    // (<ShootingModalComponent>modalReference.componentInstance).location_name = this.location;
    modalRef.componentInstance.locationName =  location;
    console.log(this.location);
    modalRef.result.then((result) => {
      this.location_name = result.locationName;
      console.log(this.location_name);

      if(result != 'close') {
        //this.getAllProjects();
        this.location = result[0].loc_name;
        // console.log(sluglineid);
        // console.log(this._serviceData);
        // var locData = this._serviceData[0].dayunassigned;
        var locData = this._serviceData;
        this.shootingScheduleService.updateshootingscheduleById('603a3db64a46de11481df8b7', locData)
        .subscribe(
          data => {
          //console.log(data);
          if(data.success == true) {
              this.toastr.success(data.msg, 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
              this.loaddata();
              this.updateAssignLocation(locationId, slugline);
              // this.findAssignLocation(this.sluglineid);
             // this.findAssignLocation(this.sluglineid);
             this.processSceneWithLocation(this.scenesList);
              console.log(this.project_id);
              console.log(this.document_id);
              console.log(this.sceneId);
              console.log(this.sluglineid);
              console.log(this.location);

          }
          this.loading = false;
      },
      error => {
          //this.toastr.error('Something went wrong. Try again later', 'Error!', { timeOut: 3000, closeButton: true, progressBar: true });
          this.loading = false;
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

     for (let j = index +1 ; j < resData.length; j++) {
      test.push(resData[j]) ;
      //console.log(test);
     }

    let _data = [];
    let _data1 = [];

    let _unass = [];

    let data_1 = [];

       data_1= this._alldata;
       console.log(data_1);
      _data = this._alldata[keyname][index];
      //_data1 = data_1[0].dayunassigned.splice(index,1);
      //console.log(data.data[0].dayunassigned);
     // _unass = data_1[0].dayunassigned;

      var len = 0;

      var keys = Object.keys(data_1);

      for (let i = 0; i <= keys.length; i++) {
        len=i;     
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

      this._alldata[keyname]  = test ;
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

  checkGroupByColumn(field, add ) {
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
      if ( add ) {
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

  

  SaveAssignLocation(slugline) {    
    const user = this.authService.userValue;
    let businessId = user.id;
    this.loading = true;
    let data;
    data= {
      projectId: this.project_id,
      documentId: this.document_id,
      sceneId:this.sceneId,
      location: this.location,
      sluglineId: slugline['slugline_id']
    }  
    this.AssignlocationService.SaveAssignLocation(data)
      .subscribe(
        data => {
          //console.log(data);
          if (data.success == true) {
            this.toastr.success(data.msg, 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
            console.log("hello");
          }
          this.loading = false;
        },
        error => {
          // this.loading = false;
        });
  }

   findAssignLocation(slugline) {
    const user = this.authService.userValue;
    let businessId = user.id;
    let sluglineid = slugline['slugline_id'];
    this.loading = true;
    let data;
 
       this.AssignlocationService.findAssignLocation(this.project_id, this.document_id, this.sceneId, sluglineid )
      .subscribe(
        data => {
          if(data.location[0]){
          slugline.location = data.location[0].location; 
          slugline.locationId = data.location[0]._id;
          }
          this.loading = false;
          this.locationName = slugline.location
          console.log(this.locationName)
        },
        error => {
          // this.loading = false;
        });
  }
    updateAssignLocation(locationId, slugline){
      const user = this.authService.userValue;
    let businessId = user.id;
    this.loading = true;
    let data;
    data= {
      projectId: this.project_id,
      documentId: this.document_id,
      sceneId:this.sceneId,
      location: this.location,
      sluglineId: slugline['slugline_id']
    }  
      this.AssignlocationService.updateAssignLocation(data, locationId )
      .subscribe(
        data => {
          this.loading = false;
        },
        error => {
          // this.loading = false;
        });
    }

}
