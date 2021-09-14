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
  CallSheetCharactersToday : any = [];

  constructor(
    protected shootingScheduleService: ShootingScheduleService,
  ) { }

  @Input() DayId: any;
  @Input() AssignedData: any;
  @Input() DocShootingSchedule: any;

  ngOnInit(): void {
    this.project_id = localStorage.getItem('projectId');
    this.document_id = localStorage.getItem('documentId');
    this.document_name = localStorage.getItem('documentName');

    this.dayWiseCallsheetInfo();
  }

  dayWiseCallsheetInfo() {
    this.ShotlistPerDay = this.AssignedData.shotlist;
    let ScenesList = this.DocShootingSchedule[0].scenesList;
    // console.log("Printing ScenesList:", ScenesList);
    // console.log("Printing ShotlistPerDay:", this.ShotlistPerDay);
    this.ShotlistPerDay.forEach(Shots => {
      let SceneId = Shots.scene_id;
      let SluglineId = Shots.sluglineid;
      
      let SceneFound = ScenesList.find((x)=>(x.scene_id === SceneId));
      if(SceneFound) {
        let Sluglines = SceneFound.scene_body;
        let SluglineFound = Sluglines.find((y)=>(y.slugline_id === SluglineId));
        if(SluglineFound) {
          // console.log("Printing Sluglines Found:", SluglineFound); 
          SluglineFound.slugline_characters.forEach(Char => {           
            // TO AVOID DUPLICATE VALUES PUSHED INTO CHARACTER ARRAY
            let CharacterFound = this.CallSheetCharactersToday.find((z)=>(z === Char)); 
            if(!CharacterFound) {          
              this.CallSheetCharactersToday.push(Char);   // PUSHED INTO SAME ARRAY
            }
          });
          // this.CallSheetCharactersToday.push(SluglineFound.slugline_characters);   // PUSHED INTO SEPARATE ARRAY
        }
      }
    });

    
    console.log("Printing CallSheetCharactersToday: ",this.CallSheetCharactersToday);
  }


  SavePlanning() {

  }

}
