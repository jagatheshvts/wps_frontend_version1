import { Component, OnInit,Input } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NavigationService, IMenuItem, IChildItem } from '@app/shared/services/navigation.service';
import { ShootingScheduleService } from '@app/shared/services/shooting-schedule.service';
import {CallsheetTemplateComponent} from './callsheet-template/callsheet-template.component';
import {CallsheetPopupComponentTemp}from '../callsheet/callsheet-popup/callsheet-popup.component'
import {CallsheetdateComponent} from '../callsheet/callsheetdate/callsheetdate.component'
@Component({
  selector: 'app-callsheet',
  templateUrl: './callsheet.component.html',
  styleUrls: ['./callsheet.component.scss']
})
export class CallsheetComponent implements OnInit {

  project_id: string = "";
  document_id: string = "";
  document_name: string = "";
  project_name: string = "";

  moduleInnerLoading: boolean = false;
  assignedDays: any = [];
  DocShootingSchedule: any = [];

  constructor(
    private modalService: NgbModal,
    private navigationService: NavigationService,
    protected shootingScheduleService: ShootingScheduleService,
  ) { }

  ngOnInit(): void {
    this.project_id = localStorage.getItem('projectId');
    this.document_id = localStorage.getItem('documentId');
    setTimeout(x => { 
      this.document_name = localStorage.getItem('documentName');
      this.project_name = localStorage.getItem('projectName'); 
    },100);

    this.navigationService.publishNavigationChange(this.project_id, this.document_id);

    this.findShootingSchedule();
    this.findDocShootingSchedule();
  }

  // FETCH DAYS AND RECORDS RELATED TO THE DAY (ONLY ASSIGNED DAYS)
  findShootingSchedule() {
    this.assignedDays = [];
    this.moduleInnerLoading = true;
    this.shootingScheduleService.fetchshootingschedulebyid(this.document_id)
      .subscribe(
        (data: any) => {
          if (data.response.length == 0) {
            // this.saveShot(this.businessId, this.arr);
            // this.fetchScenes();
            alert('Oops! No day is Scheduled');
          }
          else {
            data.response.assigned.forEach(element => {
              this.assignedDays.push(element);
            });
            console.log("Printing Details on this images",this.assignedDays)
            this.assignedDays.reverse();
            
            console.log("Printing Details on this images",this.assignedDays)
          }
        });

    // console.log('Printing -- Assigned Days', this.assignedDays);
    
    this.moduleInnerLoading = false;
  }

  // FETCHING DOCUMENT SHOOTING SCHEDULE
  findDocShootingSchedule() {
    this.shootingScheduleService.fetchDocShootingSchedule(this.document_id)
      .subscribe(
        (data: any) => {
          console.log("Printing Doc Shooting Schedule Data: ", data);
          this.DocShootingSchedule = data;
        });
        
  }

  // OPEN CALL SHEET TEMPLATE SCREEN
  open_template(currentDayData) {
    console.log("Printing Cant your working style",currentDayData)
    const modalRef = this.modalService.open(CallsheetPopupComponentTemp, 
      { 
        ariaLabelledBy: 'modal-basic-title',
        size: 'xl',
        backdrop : 'static'
      })
    // modalRef.componentInstance.slugline_id = slugline_id;
    modalRef.componentInstance.DayId = currentDayData.id;
    modalRef.componentInstance.AssignedData = currentDayData;
    modalRef.componentInstance.DayDate = currentDayData.date;
    modalRef.componentInstance.DocShootingSchedule = this.DocShootingSchedule.ShootingScheduleList;
    modalRef.result.then((result) => {
      this.findShootingSchedule();
    });

  }

  assignDate(week){
    //CallsheetdateComponent
    const modelReference = this.modalService.open(CallsheetdateComponent,{
      ariaDescribedBy : 'modal-basic-title',
      size : 'md'
    })
    modelReference.componentInstance.dayWiseData = week;
  }

}
