import { Component, OnInit,Input, Output, EventEmitter, Injectable } from '@angular/core';
import { FormGroup, FormBuilder, FormArray, FormControl, Validators, ValidatorFn } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import { NavigationService, IMenuItem, IChildItem } from '@app/shared/services/navigation.service';
import { BreakdownService } from '@app/shared/services/breakdown.service';
import { AuthService } from '@app/shared/services/auth.service';
import { ShotDivisonService } from '@app/shared/services/shotdivision.service';
import { ShootingScheduleService } from '@app/shared/services/shooting-schedule.service';
import { ProjectService } from '@app/shared/services/project.service';
import { PlanningPopupComponent } from './planning-popup/planning-popup.component';
import { Router } from '@angular/router';

// import {SidebarLargeComponent} from '@app/shared/components/layouts/admin-layout-sidebar-large/sidebar-large/sidebar-large.component.ts';
// import {
//   NavigationService,
//   IMenuItem,
//   IChildItem
// } from '@app/shared/services/navigation.service';
// import { toUnicode } from 'punycode';


@Component({
  selector: 'app-budget-planning',
  templateUrl: './budget-planning.component.html',
  styleUrls: ['./budget-planning.component.scss']
})
export class BudgetPlanningComponent implements OnInit {

  submitted = false;
  selectedSceneId: any;
  selectedSluglineElements: any;
  selectedSlugline: any;
  selectedSceneDetails: any;
  selectedSceneList: any;
  sluglinesList: any;
  selectedSluglineIndex: number;
  moduleInnerLoading: boolean = false;
  project_id: string = "";
  document_id: string = "";
  project_name: string = "";
  document_name: string = "";
  user_id: string = "";
  allScenesList: any = [];
  listviewlines: any;
  plannedDays: any = [];
  assignedDays: any = [];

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

  constructor(
   private router: Router,
    private modalService: NgbModal,
    private toastr: ToastrService,
    private navigationService: NavigationService,
    private BreakdownService: BreakdownService,
    private authService: AuthService,
    private ShotDivisonService: ShotDivisonService,
    protected shootingScheduleService: ShootingScheduleService,
    private projectService:ProjectService,
  ) { 
    const user = this.authService.userValue;
    this.user_id = user.id;
  }
  
  @Input() scene_id: any;
  @Input() slugline_id: any;
  @Input() SLdata: any;

  ngOnInit(): void {
    console.log(this.SLdata);
    this.selectedSlugline = [];
    this.project_id = localStorage.getItem('projectId');
    this.document_id = localStorage.getItem('documentId');
    
    setTimeout(x => { 
      this.document_name = localStorage.getItem('documentName');
      this.project_name = localStorage.getItem('projectName'); 
    },100);

    this.GetBreakdownData();
    this.GetSceneInfo();

    this.navigationService.publishNavigationChange(this.project_id, this.document_id);
    setTimeout(() => {
        // this.selectSlugLine(this.slugline_id);
      }, 500);
      // alert('scene_id :',this.scene_id, 'slugline_id :', this.slugline_id);
    this.findShootingSchedule();

    // console.log('scene_id :',this.scene_id, 'slugline_id :', this.slugline_id)
  }

  close(mode) {
    this.submitted = true;// set false while you need open your model popup
    // do your more code
    if(mode == 'dismiss'){
    // this.activeModal.close('close');
   }
   else if(mode == 'Save'){
    this.toastr.success("Location Added" ,'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
    // this.activeModal.close("save");
   }
   return;
  }

  GetBreakdownData() {
    const user = this.authService.userValue;
    let businessId = user.id;
    // let businessId ='5f65f1dbd07bec2f09f10ac3';  
    console.log(businessId);
    //let businessId ='Test17Oct2020';
    //"5f70c1a22712e3252e8190be", "5f7acfd016b3442212751351"
    //this.BreakdownService.FetchSceneNameList("5f70c1a22712e3252e8190be", "5f90df22e208ec2826f14df0", businessId)
    this.BreakdownService.FetchSceneNameList(this.project_id, this.document_id)
    // this.BreakdownService.FetchSceneNameList("5f72d12c758caa01ed17a35e", "5f87eaf8ae92932dd807e7e7", businessId)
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

            for (let [key, sceneObject] of Object.entries(allScenesList)) {
              this.allScenesList.push({ value: sceneObject['sceneId'], viewValue: sceneObject['sceneName'] });
              if (!this.selectedSceneId) {
                this.selectedSceneId = sceneObject['sceneId'];
                this.GetSceneInfo();
              }
            }
          }

        }
      }
    );

  }

  GetSceneInfo() {
    const user = this.authService.userValue;
    let scene_id = this.scene_id;
    // if (index != 0) {
    //   this.testindex = index;
    // }
    this.BreakdownService.FetchSceneInfobySceneId(this.project_id, this.document_id, scene_id)
    //this.BreakdownService.FetchSceletneInfobySceneId("5f70c1a22712e3252e8190be", "5f90df22e208ec2826f14df0", scene_id)
    .subscribe(
      data => {
        // console.log('GetSceneInfo', data);
        if (data.success == true) {
          let count = data.scenesList.length;
          if (count > 0) {
            let dbScenesObject = data.scenesList[count - 1];
            this.selectedSceneDetails = dbScenesObject;
            this.selectedSceneList = dbScenesObject.scenesList;
            //console.log(this.selectedSceneDetails);
            this.sluglinesList = dbScenesObject.scenesList.scene_body;
            // if (this.testindex) {
            //   this.selectedSluglineIndex = this.testindex;
            // }
           // else{
              this.selectedSluglineIndex = 0;
           // } 
            this.selectedSlugline = this.sluglinesList[this.selectedSluglineIndex];//Assign first slugline
            //console.log(this.selectedSlugline);
            //Removing Header div from html content   
            // this.selectedSluglineContent = this.removeHeaderDiv(this.selectedSlugline['slugline_breakdown_htmlcontent']);
            // //Removing Header div from html content
            // this.selectedSluglineContent = this.sanitized.bypassSecurityTrustHtml(this.selectedSluglineContent);
            // this.selectedSluglineBreakdownReset = this.selectedSlugline['breakdown_reset'];
            // this.selectedSluglineCharacters = this.selectedSlugline['slugline_characters'];
            this.selectedSluglineElements = this.selectedSlugline['slugline_elements'];
            // this.selectedSceneBody = this.selectedSceneBody['slugline_body']
            // this.selectedSluglineBody = this.selectedSlugline['slugline_body']
            // this.lineno = [];  // emptying ines array
            // for (var k = 0; k < this.selectedSluglineBody.length; k++) {

            //   let Divid = this.selectedSluglineBody[k].div_id;
            //   this.lineno.push({ id: Divid, content: this.selectedSluglineBody[k].content.en });
            //   console.log(this.lineno[k])
            this.findShotDivision();
            }
            //  console.log(this.lineno)
            // this.getLinesCount();

          }

          this.moduleInnerLoading = false;
        }
    //   }
     );
  }

  public selectSlugLine(slugline_id: any) {
    //this.choosenSlugLine = slugline_id;
    var index = 0;
    for (let [key, slugline] of Object.entries(this.sluglinesList)) {
      if (slugline['slugline_id'] == this.slugline_id) {
        this.selectedSluglineIndex = index;
        this.selectedSlugline = slugline;
        // console.log(this.selectedSlugline);
        //Removing Header div from html content
        // this.selectedSluglineContent = this.removeHeaderDiv(this.selectedSlugline['slugline_breakdown_htmlcontent']);
        // //Removing Header div from html content
        // console.log(this.selectedSluglineContent);
        // this.selectedSluglineContent = this.sanitized.bypassSecurityTrustHtml(this.selectedSluglineContent);
        // this.selectedSluglineBreakdownReset = this.selectedSlugline['breakdown_reset'];
        // this.selectedSluglineCharacters = this.selectedSlugline['slugline_characters'];
        this.selectedSluglineElements = this.selectedSlugline['slugline_elements'];
        this.moduleInnerLoading = false;
        //this.enableClickForTaggedElements();
      }
      index++;
    };
  }

  findShotDivision() {
    const user = this.authService.userValue;
  
    this.ShotDivisonService.findShotDivision(this.project_id, this.document_id, user.id, this.slugline_id, this.scene_id)
      .subscribe(
        data => {
          //console.log('Get_SD_Info', data.shotDivisionList[0].shotList);
          // console.log(this.slugline_id,this.scene_id)
          // if (data.shotDivisionList[0].shotList) {
            this.listviewlines = data.shotDivisionList[0].shotList;
            //this.len = this.listviewlines.length;
          // }
          //this.newShotCount = data.shotDivisionList[0];
        }
      );
  }

  findShootingSchedule() {
    this.moduleInnerLoading = true;
    this.shootingScheduleService.fetchshootingschedulebyid(this.document_id)
      .subscribe(
        (data: any) => {
          if (data.response.length == 0) {
            // this.saveShot(this.businessId, this.arr);
            // this.fetchScenes();
            alert('Its Empty');
          }
          else {
            // console.log("Found Data :", data);

            /* ARRAY SORT BASED IN INTERGER, NUMBER.. BUT NOT ALPHABETS
            let array = [
              { idx: 1, name: 'a', btn: 1, index: 2 },
              { idx: 2, name: 'b', btn: 2, index: 3 },
              { idx: 3, name: 'c', btn: 3, index: 1 }
            ];
            
            // descending
            let newarr = array.sort((a, b) => b.index - a.index);
            
            // ascending
            let newarr = array.sort((a, b) => a.index - b.index);
            */

            data.response.assigned.forEach(element => {
              this.plannedDays.push(element);
            });
            
            // ARRAY SORT - INCLUDED APLHABETS AS WELL
            var SortedLocation = this.plannedDays.sort((n1,n2) => {
              if (n1.id > n2.id) {
                  // return -1;      // DESCENDING
                  return 1;    // ASCENDING
              }
          
              if (n1.id < n2.id) {
                  // return 1;       // DESCENDING
                  return -1;   // ASCENDING
              }
          
              return 0;
            });
            this.assignedDays = SortedLocation;
            // this.assignedDays = this.plannedDays.sort((a, b) => a.id - b.id);
            // console.log("SortedLocation: ", SortedLocation);

          }
        });

    // console.log('Printing -- Assigned Days', this.assignedDays);
    
    this.moduleInnerLoading = false;
  }

  // Crewlist Popup for Assigned Scenes
  
  openpopup(currentDayData){
    // console.log('Assigned Days', currentDayData);

    // CHECK IF DAYWISE DATA EXISTS IN BUDGET PLANNING COLLECTION
    this.projectService.fetchDaywisePlanning(this.project_id, this.document_id, this.user_id, currentDayData.id).subscribe(
    data => {
      if(data.PlanningList.length == 0) {
        // CREATE A NEW ENTRY IN BUDGET PLANNING IF NO EXISTING RECORDS FOUND FOR THE DAY
        this.projectService.saveDaywisePlanning(this.project_id, this.document_id, this.user_id, currentDayData.id).subscribe(
          responseData => {
            console.log('Printing Response: ',responseData);
          }
        );
      }
    });

   console.log("cur day data" + JSON.stringify(currentDayData));
   this.projectService.setCurrentDayData(currentDayData);  
   this.router.navigateByUrl(`/projects/budget-planning/${currentDayData.id}`);
  //   const modalRef = this.modalService.open(PlanningPopupComponent, { ariaLabelledBy: 'modal-basic-title', size: 'lg' })
  //  // modalRef.componentInstance.slugline_id = slugline_id;
  //   modalRef.componentInstance.DayId = currentDayData.id;
  //   modalRef.componentInstance.AssignedData = currentDayData;
  //   modalRef.result.then((result) => {
  //   });
  }
}
