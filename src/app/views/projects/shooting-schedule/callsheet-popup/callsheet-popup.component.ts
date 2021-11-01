import { Component, OnInit, Input, ViewChild } from '@angular/core';
import { FormControl } from "@angular/forms";
import { AuthService } from '@app/shared//services/auth.service';
import { ShootingScheduleService } from '@app/shared/services/shooting-schedule.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import * as moment from 'moment';

@Component({
  selector: 'app-callsheet-popup',
  templateUrl: './callsheet-popup.component.html',
  styleUrls: ['./callsheet-popup.component.scss']
})
export class CallsheetPopupComponent implements OnInit {
  formControlItem: FormControl = new FormControl("");
  required: boolean = !1;
  @ViewChild("timepicker") timepicker: any;

  project_id: string;
  document_id: string;
  document_name: string;
  project_name: string;
  user_id: string;

  ShowCallSheetView : boolean = false; 
  CurrentTab : number = 0; 

  ShotlistPerDay: any = [];
  CharList: any = [];
  CharactersList: any = [];
  PickupDetails: any = [];
  CallSheetTimings: any = [];
  BgAtmosphere: any = [];
  SplInstructions: any = [];
  shootingCallDate: Date;

  constructor(
    private authService: AuthService,
    protected shootingScheduleService: ShootingScheduleService,
    private modalService: NgbActiveModal, 
  ) { 
    const user = this.authService.userValue;
    this.user_id = user.id;
  }

  @Input() DayId: any;
  @Input() AssignedData: any;
  @Input() DocShootingSchedule: any;

  ngOnInit(): void {
    this.project_id = localStorage.getItem('projectId');
    this.document_id = localStorage.getItem('documentId');
    setTimeout(x => { 
      this.document_name = localStorage.getItem('documentName');
      this.project_name = localStorage.getItem('projectName'); 
    },100);

    this.fetchCallSheets();
    this.getCallSheetMaster();


    // LISTING ALL CHARACTERS RELATED TO SCENES SLUGLINES
    this.ShotlistPerDay = this.AssignedData.shotlist;
    let ScenesList = this.DocShootingSchedule[0].scenesList;
            
    this.ShotlistPerDay.forEach(Shots => {
      let SceneId = Shots.scene_id;
      let SluglineId = Shots.sluglineid;
      
      let SceneFound = ScenesList.find((x)=>(x.scene_id === SceneId));
      if(SceneFound) {
        let Sluglines = SceneFound.scene_body;
        let SceneCharacters = SceneFound.characters;
        let SluglineFound = Sluglines.find((y)=>(y.slugline_id === SluglineId));
        
        if(SluglineFound) {
          
          SluglineFound.slugline_characters.forEach(Char => {           
            let CharacterCastFound = SceneCharacters.find((c)=>(c.character === Char)); 
            this.CharList.push(CharacterCastFound);
            
            
            // TO AVOID DUPLICATE VALUES PUSHED INTO CHARACTER ARRAY
            /* let CharacterFound = this.CharactersList.find((z)=>(z.character === Char)); 
            // console.log("Printing CharacterFound: "+Char, CharacterFound);
            if(!CharacterFound) {          
              let CharacterCastFound = SceneCharacters.find((c)=>(c.character === Char)); 
              setTimeout(y => { 
                let PickupCharFound = this.PickupDetails.find((p)=>(p.character === Char)); 
                CharacterCastFound.status = PickupCharFound.status;
                CharacterCastFound.pickupTime = PickupCharFound.pickupTime;
                CharacterCastFound.arriveTime = PickupCharFound.arriveTime;
                CharacterCastFound.block = PickupCharFound.block;
                CharacterCastFound.muWard = PickupCharFound.muWard;
                CharacterCastFound.set = PickupCharFound.set;
                CharacterCastFound.remarks = PickupCharFound.remarks;
              },1000);
              
              this.CharactersList.push(CharacterCastFound);   // PUSHED INTO SAME ARRAY
            } */
          });
          // this.CallSheetCharactersToday.push(SluglineFound.slugline_characters);   // PUSHED INTO SEPARATE ARRAY

        }


      }
      const SluglineChar = this.CharList;

      // TO AVOID DUPLICATE VALUES PUSHED INTO CHARACTER ARRAY
      const toFindDuplicates = SluglineChar => SluglineChar.filter((item, index) => SluglineChar.indexOf(item) === index)
      const FinalCharacters = toFindDuplicates(SluglineChar);
      this.CharactersList = FinalCharacters;
      setTimeout(y => { 
        FinalCharacters.forEach((Chars,index) => {
          let PickupCharFound = this.PickupDetails.find((p)=>(p.character === Chars.character)); 
          this.CharactersList[index].status = PickupCharFound.status;
          this.CharactersList[index].pickupTime = PickupCharFound.pickupTime;
          this.CharactersList[index].arriveTime = PickupCharFound.arriveTime;
          this.CharactersList[index].block = PickupCharFound.block;
          this.CharactersList[index].muWard = PickupCharFound.muWard;
          this.CharactersList[index].set = PickupCharFound.set;
          this.CharactersList[index].remarks = PickupCharFound.remarks;
        });
      },1000);
      
    });
  }

  // FETCHING DAY WISE CALL SHEETS
  fetchCallSheets() {
    this.shootingScheduleService.fetchDaywiseCallSheets(this.project_id, this.document_id, this.user_id, this.DayId)
      .subscribe(responseData => {
          console.log("Printing Call Sheet Response: ", responseData.CallSheetData);
          if(responseData.CallSheetData.length > 0) {
            this.CallSheetTimings = responseData.CallSheetData[0].callSheetTimings;
            this.PickupDetails = responseData.CallSheetData[0].pickupDetails;
            this.BgAtmosphere = responseData.CallSheetData[0].backgroudAtmosphere;
            this.SplInstructions = responseData.CallSheetData[0].specialInstruction;
          } else {
            // CREATE CALL SHEET ENTRY
            this.createCallSheet();
          }

          // var shootingCall = this.CallSheetTimings[0].shootingCall;
          // shootingCall.setHours(shootingCall.getHours()-4);
          // shootingCall.setMinutes(shootingCall.getMinutes()-59);
          const shootingCall = moment("06:30","hh:mm").subtract(10, 'minutes');
          console.log(shootingCall);
          // this.shootingCallDate = shootingCall;
      });
  }
  
  // GET CALL SHEET TIMINGS -- MASTER
  getCallSheetMaster() {
    this.shootingScheduleService.getCallSheetMaster(this.project_id, this.document_id, this.user_id, this.DayId)
      .subscribe(responseData => {
          console.log("Printing getCallSheetMaster: ", responseData);
      });
  }

  // CREATE CALL SHEET ENTRY
  createCallSheet() {
    this.shootingScheduleService.createCallSheet(this.project_id, this.document_id, this.user_id, this.DayId)
      .subscribe(
        data => {
          console.log("Printing createCallSheet: ", data);
          this.fetchCallSheets();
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

  // SHIFT CURRENT TAB
  ShowCurrentTab(ActiveTab) {
    // console.log(ActiveTab);
    this.CurrentTab = ActiveTab.index;
  }

  // UPDATE CALL SHEET DETAILS
  UpdateCallSheet() {
    switch(this.CurrentTab) {
      case 0: 
        this.UpdateCallSheetData(this.CurrentTab, this.CallSheetTimings);
        break;
      case 1: 
        this.UpdateCallSheetData(this.CurrentTab, this.CharactersList);
        break;
      case 2:
        this.UpdateCallSheetData(this.CurrentTab, this.BgAtmosphere);
        break;
      case 3:
        this.UpdateCallSheetData(this.CurrentTab, this.SplInstructions);
        break;
    }
  }

  // UPDATE CALL SHEET DATA
  UpdateCallSheetData(SelTab, CallSheetData) {
    const dayId = this.DayId;
    this.shootingScheduleService.updateCallSheetData(this.project_id, this.document_id, this.user_id, dayId, CallSheetData, SelTab)
      .subscribe(
        data => {
          console.log("Printing Callsheet Update Status: ", data);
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

  // ADD NEW ROW IN BACKGROUND & ATMOSPHERE TAB
  addNewRowBg() {
    this.BgAtmosphere.push(
      {
        description: "",
        reportTime: "",
        setCallTime: "",
        noOfScenes: ""
      }
    );
  }

  // SWITCH TO VIEW CALL SHEET
  ShowCallSheet(Status) {
    this.ShowCallSheetView = Status;
  }

  // CLOSE CALL SHEET POPUP
  closePopup() {
    this.modalService.close();
  }

}
