import { Component, OnInit, Input } from '@angular/core';
import { ShootingScheduleService } from '@app/shared/services/shooting-schedule.service';

@Component({
  selector: 'app-callsheet-template',
  templateUrl: './callsheet-template.component.html',
  styleUrls: ['./callsheet-template.component.scss']
})
export class CallsheetTemplateComponent implements OnInit {

  project_id: string = "";
  document_id: string = "";
  document_name: string = "";
  
  ShotlistPerDay : any = [];

  constructor(
    protected shootingScheduleService: ShootingScheduleService,
  ) { }

  @Input() DayId: any;
  @Input() AssignedData: any;

  ngOnInit(): void {
    this.project_id = localStorage.getItem('projectId');
    this.document_id = localStorage.getItem('documentId');
    this.document_name = localStorage.getItem('documentName');

    this.ShotlistPerDay = this.AssignedData.shotlist;
    console.log("Printing ShotlistPerDay:", this.ShotlistPerDay);
  }


  SavePlanning() {

  }

}
