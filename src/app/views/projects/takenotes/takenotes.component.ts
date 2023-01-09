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
import { Router } from '@angular/router';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-takenotes',
  templateUrl: './takenotes.component.html',
  styleUrls: ['./takenotes.component.scss'],
  providers: [DatePipe]
})
export class TakenotesComponent implements OnInit {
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
    private datePipe: DatePipe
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

    this.navigationService.publishNavigationChange(this.project_id, this.document_id);

    this.findShootingSchedule();
  }


  findShootingSchedule() {
    this.moduleInnerLoading = true;
    this.shootingScheduleService.fetchshootingschedulebyid(this.document_id)
      .subscribe(
        (data: any) => {
          if (data.response.length == 0) {
            alert('Its Empty');
          }
          else {
      
            console.log(data.response.assigned);

            data.response.assigned.forEach(element => {
              this.plannedDays.push(element);
              console.log('printing elements',element.date);
            });
            
            

            // ARRAY SORT - INCLUDED APLHABETS AS WELL
            var SortedLocation = this.plannedDays.sort((n1,n2) => {
              if (n1.id > n2.id) {
                  return 1;    // ASCENDING
              }
          
              if (n1.id < n2.id) {
                  return -1;   // ASCENDING
              }
          
              return 0;
            });
            this.assignedDays = SortedLocation;
          }
        });
    this.moduleInnerLoading = false;
  }


  // Crewlist Popup for Assigned Scenes
  
  openpopup(currentDayData){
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
   this.projectService.setCurrentDayData(currentDayData);  
   this.router.navigateByUrl(`/projects/takenotes/${currentDayData.id}`);
  }

}
