import { Component, OnInit, Input, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from "@angular/forms";
import { DatePipe, formatDate } from '@angular/common';
import { AuthService } from '@app/shared//services/auth.service';
import { ProjectService } from '@app/shared/services/project.service';
import { ToastrService } from 'ngx-toastr';
import { ShootingScheduleService } from '@app/shared/services/shooting-schedule.service';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';

// import {MomentDateAdapter, MAT_MOMENT_DATE_ADAPTER_OPTIONS} from '@angular/material-moment-adapter';
import {DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE ,NativeDateAdapter } from '@angular/material/core';
import {MatDatepicker} from '@angular/material/datepicker';



import * as moment from 'moment';
import { FORMERR } from 'dns';
import { element } from 'protractor';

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
  selector: 'app-callsheet-popup',
  templateUrl: './callsheet-popup.component.html',
  styleUrls: ['./callsheet-popup.component.scss'],
  providers: [
    {provide: DateAdapter, useClass: PickDateAdapter},
    {provide: MAT_DATE_FORMATS, useValue: PICK_FORMATS}
]
})
export class CallsheetPopupComponentTemp implements OnInit {
  public DateKiller : moment.Moment
  formControlItem: FormControl = new FormControl("");
  required: boolean = !1;
  @ViewChild("timepicker") timepicker: any;

  project_id: string;
  document_id: string;
  document_name: string;
  project_name: string;
  user_id: string;
  
  firstAdFound: any = 'NA';
  directorFound: any = 'NA';
  assocProdFound: any = 'NA';
  prodManagerFound: any = 'NA';

  ShowCallSheetView : boolean = false; 
  CurrentTab : number = 0; 

  ShotlistPerDay: any = [];
  CharList: any = [];
  BreakdownElements: any = [];
  CharactersList: any = [];
  PickupDetails: any = [];
  CallSheetDate: any = [];
  CallSheetTimings: any = [];
  BgAtmosphere: any = [];
  SplInstructions: any = [];
  shootingCallDate: Date;
  callSheetDetails : any;
  ProductionOfficeDetails: any = [];

  IsBreakfast: boolean = false;
  IsShooting: boolean = false;
  IsWrap: boolean = false;
  IsFirstMeal: boolean = false;
  IsSecondMeal: boolean = false;
  today: number = Date.now();
  preShootingCall: any;

  ConvertedBreakfastTime: any;
  ConvertedShootingCallTime: any;
  ConvertedWrapTime: any;
  ConvertedFirstMealTime: any;
  ConvertedSecondMealTime: any;

  category_list: any;
  spectialInstruc : FormGroup
  printSpectialInstruction:any;
  constructor(
    private authService: AuthService,
    private projectService: ProjectService,
    protected shootingScheduleService: ShootingScheduleService,
    private modalService: NgbActiveModal, 
    private toastr: ToastrService,
    public datepipe: DatePipe,
    private shootingService : ShootingScheduleService,
    private formbuilder : FormBuilder,
    private modal : NgbModal
  ) { 
    const user = this.authService.userValue;
    this.user_id = user.id;
  }

  @Input() DayId: any;
  @Input() DayDate: any;
  @Input() AssignedData: any;
  @Input() DocShootingSchedule: any;

  // @Input() breakfastTime: any;
  // @Input() shootingCallTime: any;
  // @Input() wrapTime: any;
  // @Input() firstMealTime: any;
  // @Input() secondMealTime: any;
  // @Input() lastMealTime: any;
  projectSharedType : any;
  projectMenuType : any;
  ngOnInit(): void {

    this.projectSharedType = localStorage.getItem('projectType')
    if(this.projectSharedType == 'SharedProject' ){
      
      var submenu = JSON.parse(localStorage.getItem('projectStatus'))
      this.projectMenuType = submenu[2].submenuArray[1].subMenuStatus
      if(this.projectMenuType == 'Read' || this.projectMenuType == "No"){
        this.ShowCallSheetView = true
      }
    }


    this.project_id = localStorage.getItem('projectId');
    this.document_id = localStorage.getItem('documentId');
    setTimeout(x => { 
      this.document_name = localStorage.getItem('documentName');
      this.project_name = localStorage.getItem('projectName'); 
    },100);
    this.spectialInstruc = this.formbuilder.group({
      instructionsName : ['',Validators.required]
    })
    console.log("Printuing Date call sheet",this.AssignedData)
    this.getShootingScheduletypes();
    this.fetchCallSheets();
    this.getCallSheetMaster();
    // this.fetchCrewlist();
    this.characterPickup();
    
    

    /* 
    var FinalBreakdownElements = [];
    this.BreakdownElements.forEach((BrkElm) => {
      // this.mergeBreakdownElements(BrkElm);
      if(BrkElm.props) {
        BrkElm.props.forEach((elmnProps) => {
          FinalBreakdownElements.push({props:elmnProps});
        });
      }
      if(BrkElm.extras) {
        BrkElm.extras.forEach((elmnExtras) => {
          FinalBreakdownElements.push({extras:elmnExtras});
        });
      }
      if(BrkElm.setdressing) {
        BrkElm.extras.forEach((elmnExtras) => {
          FinalBreakdownElements.push({extras:elmnExtras});
        });
      }
    }); 

    var FinalProp = [];
    var FinalExtras = [];
    FinalBreakdownElements.forEach(propsFound => {
      if(propsFound.props) FinalProp.push(propsFound.props);
      if(propsFound.extras) FinalExtras.push(propsFound.extras);
    });
    console.log("Printing BreakdownElementsProps", FinalProp);
    console.log("Printing BreakdownElementsExtras", FinalExtras); */
    // this.DateKiller = moment.defaultFormat
  }

  get f(){return this.spectialInstruc.controls;}
  //FETCH CALL SHEET MASTER
  getShootingScheduletypes(){
    this.shootingService.fetchCallSheetMaster()
    .subscribe(data =>{
      console.log('Data',data.CallSheetMasterData);
      this.callSheetDetails = data.CallSheetMasterData;
      console.log("Pritning Detailing Call shet Datas",this.callSheetDetails)
    },
    err =>{
      console.log("Printing error Message",err)
    }
    )
  }

  // CHARACTER PICK UP DETAILS
  characterPickup() {
    // LISTING ALL CHARACTERS RELATED TO SCENES SLUGLINES
    this.ShotlistPerDay = this.AssignedData.shotlist;
    let ScenesList = this.DocShootingSchedule[0].scenesList;
    console.log("Printing scene list",ScenesList)
    console.log("Printing scene list",this.ShotlistPerDay)
    this.ShotlistPerDay.forEach(Shots => {
      let SceneId = Shots.scene_id;
      let SluglineId = Shots.sluglineid;
      let SceneFound = ScenesList.find((x)=>(x.scene_id === SceneId));
      console.log("Printing charecters",SceneFound.characters)
      if(SceneFound) {
        let Sluglines = SceneFound.scene_body;
        let SceneCharacters = SceneFound.characters;
        let SluglineFound = Sluglines.find((y)=>(y.slugline_id === SluglineId));
        console.log("Priting charecyters via final element",SluglineFound.slugline_characters)
        console.log("Priting via",SceneCharacters)
        if(SluglineFound) {
          
          SluglineFound.slugline_characters.forEach(Char => {           
            let CharacterCastFound = SceneCharacters.find((c)=>(c.character === Char)); 
            // console.log("Lineing charecters",CharacterCastFound)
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

          // FETCHING BREAKDOWN ELEMENTS FROM ASSIGNED SLUGLINES
          /* 
          SluglineFound.slugline_elements.forEach((slElmns,elmIndx) => {
            if(slElmns.extras) this.BreakdownElements.push({extras:slElmns.extras});
            if(slElmns.props) this.BreakdownElements.push({props:slElmns.props});
            if(slElmns.setdressing) this.BreakdownElements.push({setdressing:slElmns.setdressing});
            if(slElmns.costumes) this.BreakdownElements.push({costumes:slElmns.costumes});
            if(slElmns.makeup) this.BreakdownElements.push({makeup:slElmns.makeup});
            if(slElmns.vehicles) this.BreakdownElements.push({vehicles:slElmns.vehicles});
            if(slElmns.stunts) this.BreakdownElements.push({stunts:slElmns.stunts});
            if(slElmns.specialeffects) this.BreakdownElements.push({specialeffects:slElmns.specialeffects});
            if(slElmns.music) this.BreakdownElements.push({music:slElmns.music});
            if(slElmns.sound) this.BreakdownElements.push({sound:slElmns.sound});
            if(slElmns.specialequipment) this.BreakdownElements.push({specialequipment:slElmns.specialequipment});
            // this.BreakdownElements.push({slElmns});
          }); */

          
        }
        
        
      }
      console.log("Printing charecters test 1",this.CharList)
      const SluglineChar = this.CharList;
      console.log("Priinting charecters",SluglineChar)
      // TO AVOID DUPLICATE VALUES PUSHED INTO CHARACTER ARRAY
      const toFindDuplicates = SluglineChar => SluglineChar.filter((item, index) => SluglineChar.indexOf(item) === index)
      const FinalCharacters = toFindDuplicates(SluglineChar);
      this.CharactersList = FinalCharacters;
      
      console.log("Printing Character List: ", this.CharactersList);
      setTimeout(y => { 
        console.log("Printing PickupDetails: ", this.PickupDetails);
        FinalCharacters.forEach((Chars,index) => {
          let PickupCharFound = this.PickupDetails.find((p)=>(p.character === Chars.character)); 
          if(PickupCharFound) {
            this.CharactersList[index].status = PickupCharFound.status;
            // this.CharactersList[index].pickupTime = PickupCharFound.pickupTime;
            // this.CharactersList[index].arriveTime = PickupCharFound.arriveTime;
            this.CharactersList[index].pickupTime = this.toTime(PickupCharFound.pickupTime);
            this.CharactersList[index].arriveTime = this.toTime(PickupCharFound.arriveTime);
            this.CharactersList[index].block = PickupCharFound.block;
            this.CharactersList[index].muWard = PickupCharFound.muWard;
            this.CharactersList[index].set = PickupCharFound.set;
            this.CharactersList[index].remarks = PickupCharFound.remarks;
          } else {
            let ConvTimeOneHour = this.datepipe.transform(moment(this.ConvertedShootingCallTime,"hh:mm:ss").subtract(60, 'minutes').format(), 'HH:mm:ss');
            let ConvTimeThirtyMins = this.datepipe.transform(moment(this.ConvertedShootingCallTime,"hh:mm:ss").subtract(30, 'minutes').format(), 'HH:mm:ss');
            this.CharactersList[index].pickupTime = this.toTime(ConvTimeOneHour);
            this.CharactersList[index].arriveTime = this.toTime(ConvTimeThirtyMins);
          }
        });
      },1000);
      
    });
  }

  /* mergeBreakdownElements(BrkElm) {
    let index = this.BreakdownElements.indexOf(BrkElm);
    console.log("Printing BreakdownElements", index);
  } */

  
  // FETCHING DEPARTMENT [CREWLIST] FOR DIRECTOR & PRODUCER
  FinalCrewListArryCommon:any;
  fetchCrewlist() {
    this.projectService.fetchDocumentsbyid(this.document_id)
    .subscribe(
      data => {
        const CrewlistArry = data.response.crewlist;

        const grouped = groupBy(CrewlistArry, crews => crews.Department);
        // console.log("Printing GrouoBy Data",grouped)
        let FinalCrewListArry = [];
        grouped.forEach((item) => {
          // console.log("Priniting testing",item)
          FinalCrewListArry[item[0].Department] = item;
          // FinalCrewListArry.push(item);
        });
        console.log("Printing FinalCrewListArry: ", FinalCrewListArry);
        // this.CrewlistData = CrewlistArry;
        // this.DepartmentData = FinalCrewListArry;
        
        // let firstADFound = FinalCrewListArry['Direction'].find(firstAd => firstAd.Category == '1st Assistant Director');
        // let directorFound = FinalCrewListArry['Direction'].find(director => director.Category == 'Director');
        // let assocProdFound = FinalCrewListArry['Production'].find(assocProd => assocProd.Category == 'Associate Producer');
        // let prodManagerFound = FinalCrewListArry['Production'].find(prodMngr => prodMngr.Category == 'Production Manager');
        
       
        var category_list=[];
        
        
        console.log("Printing CrewList Details",this.ProductionOfficeDetails)
        this.FinalCrewListArryCommon = FinalCrewListArry
        console.log("Ctagory names inside a testing",FinalCrewListArry['Direction'])
        // FinalCrewListArry['Direction'].forEach(element1 => {
         
        // });
        //OLD CODE COMMEND BY HARI FOR REQUIREMENT::
          for(let i=0;i<FinalCrewListArry['Direction'].length;i++)
          {
            category_list.push(FinalCrewListArry['Direction'][i]);
            this.ProductionOfficeDetails.forEach(element=>{
              if(element.Category == FinalCrewListArry['Direction'][i].Category){
                element.ArtistName = FinalCrewListArry['Direction'][i].ArtistName
              }
            })
          }

          for(let i=0;i<FinalCrewListArry['Production'].length;i++)
          {
            category_list.push(FinalCrewListArry['Production'][i]);
            this.ProductionOfficeDetails.forEach(element=>{
              if(element.Category == FinalCrewListArry['Production'][i].Category){
                element.ArtistName = FinalCrewListArry['Production'][i].ArtistName
              }
            })
          }
        
          this.category_list=category_list;

          console.log(this.category_list);
       //COMMEND CODE END::

        // if(firstADFound) this.firstAdFound = firstADFound.ArtistName;
        // if(directorFound) this.directorFound = directorFound.ArtistName;
        // if(assocProdFound) this.assocProdFound = assocProdFound.ArtistName;
        // if(prodManagerFound) this.prodManagerFound = prodManagerFound.ArtistName;

        function groupBy(list, keyGetter) {
          const map = new Map();
          list.forEach((item) => {
              const key = keyGetter(item);
              const collection = map.get(key);
              if (!collection) {
                  map.set(key, [item]);
              } else {
                  collection.push(item);
              }
          });
          return map;
        }


      });
  }

  // FETCHING DAY WISE CALL SHEETS
  fetchCallSheets() {
    this.shootingScheduleService.fetchDaywiseCallSheets(this.project_id, this.document_id, this.user_id, this.DayId)
      .subscribe(responseData => {
          console.log("Printing Call Sheet Response: ", responseData);
          if(responseData.CallSheetData.length > 0) {
            this.CallSheetDate = responseData.CallSheetData[0].callSheetDate;
            this.CallSheetTimings = responseData.CallSheetData[0].callSheetTimings;
            this.ConvertedBreakfastTime = this.toTime(this.CallSheetTimings[0].breakfast);
            this.ConvertedShootingCallTime = this.toTime(this.CallSheetTimings[0].shootingCall);
            this.ConvertedWrapTime = this.toTime(this.CallSheetTimings[0].wrapTime);
            this.ConvertedFirstMealTime = this.toTime(this.CallSheetTimings[0].firstMeal);
            this.ConvertedSecondMealTime = this.toTime(this.CallSheetTimings[0].secondMeal);
            
            this.PickupDetails = responseData.CallSheetData[0].pickupDetails;
            this.BgAtmosphere = responseData.CallSheetData[0].backgroudAtmosphere;
            // this.BgAtmosphere[1].reportTime = this.toTime(this.CallSheetTimings[0].secondMeal);
            this.SplInstructions = responseData.CallSheetData[0].specialInstruction;
            this.printSpectialInstruction = responseData.CallSheetData[0].specialInstruction;
            this.SplInstructions.push(
              {
                addMore : ["true"]
              }
              )
              console.log("Printing this.SplInstructions:", this.SplInstructions);
              console.log("Printing this.SplInstructions:", this.printSpectialInstruction);
            // console.log("Printing this.SplInstructions: ", this.ConvertedShootingCallTime);
            // this.SplInstructions.forEach(element => {
            //   console.log("Printing Value Array",element.key)
            // });
            let ProductionOfficeDetails = responseData.CallSheetData[0].productionOfficeDetails;

            var Production_Array=[];

            if(ProductionOfficeDetails.length != '0')
            {
              Production_Array=ProductionOfficeDetails;
              this.fetchCrewlist();
            }else{
              Production_Array.push(
                {
                  Category: "Director",
                  ArtistName: "",
                  IsDisplayCallsheet:true
                },
                {
                  Category: "1st Assistant Director",
                  ArtistName: "",
                  IsDisplayCallsheet:true
                },
                {
                  Category: "Associate Producer",
                  ArtistName: "",
                  IsDisplayCallsheet:true
                },{
                  Category: "Production Manager",
                  ArtistName: "",
                  IsDisplayCallsheet:true
                }
              );
              this.fetchCrewlist();
            }

            this.ProductionOfficeDetails=Production_Array;

            console.log("Printing this.ProductionOfficeDetails: ", ProductionOfficeDetails);

            this.BgAtmosphere.forEach((BgAtmos,BgIndx) => {
              let ConvTimeOneHour = this.datepipe.transform(moment(this.ConvertedShootingCallTime,"hh:mm:ss").subtract(60, 'minutes').format(), 'HH:mm:ss');
              let ConvTimeThirtyMins = this.datepipe.transform(moment(this.ConvertedShootingCallTime,"hh:mm:ss").subtract(30, 'minutes').format(), 'HH:mm:ss');
              
              let BgReportTime = (BgAtmos.reportTime) ?  BgAtmos.reportTime : ConvTimeOneHour;
              let BgSetCallTime = (BgAtmos.setCallTime) ?  BgAtmos.setCallTime : ConvTimeThirtyMins;
              
              this.BgAtmosphere[BgIndx].reportTime = this.toTime(BgReportTime);
              this.BgAtmosphere[BgIndx].setCallTime = this.toTime(BgSetCallTime);
            });
          } else {
            // console.log("Printing Details At Working process1",this.project_id)
            // console.log("Printing Details At Working process1",this.document_id)
            // console.log("Printing Details At Working process1",this.user_id)
            // console.log("Printing Details At Working process1",this.DayId)
            // console.log("Printing Details At Working process1",this.DayDate)
            // console.log("Call sheet type",this.AssignedData.callSheetType)
            // CREATE CALL SHEET ENTRY
            if(this.AssignedData.callSheetType != undefined || this.AssignedData.callSheetType != null){
              // console.log("Printing Data")
              this.createCallSheet();
            }
          }
          
          this.preShootingCall = moment(this.ConvertedShootingCallTime,"hh:mm:ss").subtract(60, 'minutes').format();
          console.log("Printing Set Call Time: ", this.preShootingCall);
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
    console.log("Printing Details At Working process1",this.project_id)
    console.log("Printing Details At Working process1",this.document_id)
    console.log("Printing Details At Working process1",this.user_id)
    console.log("Printing Details At Working process1",this.DayId)
    console.log("Printing Details At Working process1",this.DayDate)
    console.log("Call sheet type",this.AssignedData.callSheetType)
    this.shootingScheduleService.createCallSheet(this.project_id, this.document_id, this.user_id, this.DayId, this.DayDate,this.AssignedData.callSheetType)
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
    let inp_ShootingCallTime = this.datepipe.transform(this.ConvertedShootingCallTime, 'HH:mm:ss');
    let inp_WrapTime = this.datepipe.transform(this.ConvertedWrapTime, 'HH:mm:ss');
    let inp_BreakfastTime = this.datepipe.transform(this.ConvertedBreakfastTime, 'HH:mm:ss');
    let inp_FirstMealTime = this.datepipe.transform(this.ConvertedFirstMealTime, 'HH:mm:ss');
    let inp_SecondMealTime = this.datepipe.transform(this.ConvertedSecondMealTime, 'HH:mm:ss');

    const shootingCall = (inp_ShootingCallTime) ? inp_ShootingCallTime : this.CallSheetTimings[0].shootingCall;
    const wrapTime = (inp_WrapTime) ? inp_WrapTime : this.CallSheetTimings[0].wrapTime;
    const breakfast = (inp_BreakfastTime) ? inp_BreakfastTime : this.CallSheetTimings[0].breakfast;
    const firstMeal = (inp_FirstMealTime) ? inp_FirstMealTime : this.CallSheetTimings[0].firstMeal;
    const secondMeal = (inp_SecondMealTime) ? inp_SecondMealTime : this.CallSheetTimings[0].secondMeal;

    const CallSheetTimingArry = {
      callSheetDate: this.CallSheetTimings[0].callSheetDate, 
      shootingCall: shootingCall, 
      wrapTime: wrapTime, 
      breakfast: breakfast, 
      firstMeal: firstMeal, 
      secondMeal: secondMeal, 
      // lastMeal: this.lastMealTime,  
    };

    
      var ProdOfcArray: any= [];
      for(let i=0;i<this.ProductionOfficeDetails.length;i++){
      var ProdOfcObj: any= {};
       // ProdOfcObj[this.ProductionOfficeDetails[i].Category]=this.ProductionOfficeDetails[i].ArtistName;
       ProdOfcObj['Category']=this.ProductionOfficeDetails[i].Category;
       ProdOfcObj['ArtistName']=this.ProductionOfficeDetails[i].ArtistName;
       if(this.ProductionOfficeDetails[i].IsDisplayCallsheet == undefined)
       {
        this.ProductionOfficeDetails[i].IsDisplayCallsheet=false;
       }
       ProdOfcObj['IsDisplayCallsheet']=this.ProductionOfficeDetails[i].IsDisplayCallsheet;
       ProdOfcArray.push(ProdOfcObj);
      }

    
    // UPDATE VALUES BASED ON CURRENT TAB
    switch(this.CurrentTab) {
      case 0:
        this.UpdateCallSheetData(this.CurrentTab, ProdOfcArray);
        break;
      case 1: 
        this.UpdateCallSheetData(this.CurrentTab, CallSheetTimingArry);
        break;
      case 2: 
        // CONVERTING PICKUP TIME & ARRIVE TIME [PICKUP MASTER]
        this.CharactersList.forEach((ChrList,ChrIndx) => {
          if(ChrList.pickupTime)
            this.CharactersList[ChrIndx].pickupTime = this.datepipe.transform(ChrList.pickupTime, 'HH:mm:ss');

          if(ChrList.arriveTime)
            this.CharactersList[ChrIndx].arriveTime = this.datepipe.transform(ChrList.arriveTime, 'HH:mm:ss');
        });
        this.UpdateCallSheetData(this.CurrentTab, this.CharactersList);
        break;
      case 3:
        // CONVERTING REPORT TIME & SET CALL TIME [BACKGROUND & ATMOSPHERE]
        this.BgAtmosphere.forEach((BgAtmos,BgIndx) => {
          if(BgAtmos.reportTime) 
            this.BgAtmosphere[BgIndx].reportTime = this.datepipe.transform(BgAtmos.reportTime, 'HH:mm:ss');
          
          if(BgAtmos.setCallTime)
            this.BgAtmosphere[BgIndx].setCallTime = this.datepipe.transform(BgAtmos.setCallTime, 'HH:mm:ss');
        });
        this.UpdateCallSheetData(this.CurrentTab, this.BgAtmosphere);
        break;
      case 4:
        // this.SplInstructions.splice(this.SplInstructions.length-1 , 1)
        this.SplInstructions.pop();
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
          this.toastr.success('Success!', 'Update Success!', { timeOut: 3000, closeButton: true, progressBar: true });
          // return false
          this.fetchCallSheets();
          this.characterPickup();
        },
        error => {
          //this.toastr.error('Something went wrong. Try again later', 'Error!', { timeOut: 3000, closeButton: true, progressBar: true });
          /* this.loading = false; */
        }
      );
  }

  

  // UPDATE CALL SHEET DATE
  /* 
  onCallSheetDate(event) {
    console.log(event);
    console.log(this.DayId);

    // UPDATE SHOOTING SCEDULE CALL SHEET DATE
    this.shootingScheduleService.updateShootingCallSheetDate(this.project_id, this.document_id, this.user_id, this.DayId, event)
    .subscribe(data => {
      console.log("Printing retData: ", data);
    });

    // UPDATE CALL SHEET DATE IN CALL SHEET COLLECTION
  } */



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

   // ADD NEW ROW IN PRODUCTION OFFICE TAB
   addNewRowProdOffice() {
    this.ProductionOfficeDetails.push(
      {
        Category: "",
        ArtistName: "",
      }
    );
    console.log("Printing Adding Data",this.ProductionOfficeDetails)
  }

  // REMOVE ROW IN PRODUCTION OFFICE TAB

  removeProdOffice(i: number) {
    this.ProductionOfficeDetails.splice(i, 1);
 }

  // PRINT CALL SHEET
  PrintCallSheet(printSectionId: string) {
    let popupWinindow
    console.log("Printing Data",this.SplInstructions)
    console.log("Printing Data",this.SplInstructions)
    // this.SplInstructions.pop();
    let innerContents = document.getElementById(printSectionId).innerHTML;
    // popupWinindow = window.open('', '_blank', 'width=600,height=700,scrollbars=no,menubar=no,toolbar=no,location=no,status=no,titlebar=no');
    popupWinindow = window.open('', '_blank');
    popupWinindow.document.open();
    popupWinindow.document.write('<!DOCTYPE html><html><head><link rel="stylesheet" href="node_modules/bootstrap/dist/css/bootstrap.css"><link rel="stylesheet" type="text/css" href="src/assets/css/print.css" /></head><body onload="window.print()">' + innerContents + '</html>');
    popupWinindow.document.write(`<style>
      .website-font { font: 400 15px/24px Roboto, "Helvetica Neue", sans-serif }
      .col-print-1 {width:8%;  float:left;}
      .col-print-2 {width:16%; float:left;}
      .col-print-3 {width:25%; float:left;}
      .col-print-4 {width:33.33333333%; float:left;}
      .col-print-5 {width:42%; float:left;}
      .col-print-6 {width:50%; float:left;}
      .col-print-7 {width:58%; float:left;}
      .col-print-8 {width:66%; float:left;}
      .col-print-9 {width:75%; float:left;}
      .col-print-10{width:83%; float:left;}
      .col-print-11{width:92%; float:left;}
      .col-print-12{width:100%; float:left;}

      .semi-letter-spacing { letter-spacing: 0.5px; }
      .letter-spacing-full { letter-spacing: 1px; }
      .overflow-hidden { overflow: hidden !important; }
      .full-width { width: 100%; }
      .width-90 { width: 90%; }
      .text-right { text-align: right; }
      .no-margin { margin: 0px !important; }
      .no-padding { padding: 0px !important; }
      .custom-spacing { padding: 7px 20px; }
      .border-radius-3 { border-radius: 3px; }
      .text-grey { color: #BBB; }
      .text-blue { color: #0095fc; }
      .text-center { text-align: center; }
      .text-left { text-align: left; }
      .text-bold { font-weight: bold; }
      .text-bold-md { font-weight: 600; }
      .text-uppercase { text-transform: uppercase; }
      .text-capitalize { text-transform: capitalize; }
      .font-12 { font-size: 12px; }
      .font-16 { font-size: 16px; }
      .font-18 { font-size: 18px; }
      .font-36 { font-size: 36px; }
      .m-t-10 { margin-top: 10px; }
      .m-t-15 { margin-top: 15px; }
      .m-t-20 { margin-top: 20px; }
      .m-t-30 { margin-top: 30px; }
      .padding-15 { padding:5px 15px; }
      .cursor-pointer { cursor: pointer; }
      .border-grey { border: 1px solid #DDD; }
      .border-black { border: 1px solid #000; }
      .border-black-bottom { border-bottom: 1px solid #000; }
      .table th, .table td { 
          padding: 0.25em !important;
          font-size: 12px;
          text-align: center;
      }
      table, th, td {
        border: 1px solid #BBB;
        border-collapse: collapse;
      }
      .max-height-150 {
          max-height: 150px;
      }
      .cntr_box {
          font-size: 30px;
          font-weight: bold;
          text-align: center;
          margin-left: 24%;
          padding: 10px 10px;
          border: 1px solid #332e38;
      }
    </style>`);
    // popupWinindow.document.write(innerContents);
    popupWinindow.document.close();
    // this.SplInstructions.push({addMore : ["true"]})
  }

  // SWITCH TO VIEW CALL SHEET
  ShowCallSheet(Status) {
    // if(Status == true){
    //   this.SplInstructions.pop();
    // }else if(Status == false){
    //   this.SplInstructions.push({addMore : ["true"]})
    // }
    this.ShowCallSheetView = Status;
  }

  // EDIT SHOOTING CALL
  editShootingCall() {
    this.IsShooting = true;
  }
  
  // EDIT WRAP TIME
  editWrapTime() {
    this.IsWrap = true;
  }
  
  // EDIT BREAKFAST
  editBreakfast() {
    this.IsBreakfast = true;
  }
  
  // EDIT FIRST MEAL
  editFirstMeal() {
    this.IsFirstMeal = true;
  }
  
  // EDIT SECOND MEAL
  editSecondMeal() {
    this.IsSecondMeal = true;
  }

  // CLOSE CALL SHEET POPUP
  closePopup() {
    this.modalService.close();
  }

  
  // CONVERT STRING TO TIME
  toTime(timeString){
    var timeTokens = timeString.split(':');
    return new Date(1970,0,1, timeTokens[0], timeTokens[1], timeTokens[2]);
  }
  
  updateCallSheetType(callSheetType,dayId){
    const useid = this.user_id
    console.log("value",callSheetType,"Is String",dayId)
    this.shootingScheduleService.updateCallSheetType(this.project_id, this.document_id, useid ,dayId,callSheetType)
    .subscribe(data =>{
      if(data.success ==  true){
        console.log("Printing testing")
        this.updateAssignedData();
      }
    },
    err =>{
      console.log("Prinitng err",err)
    })
  }

  updateAssignedData(){
    // console.log("Printing Assigned Data Message",this.AssignedData)
    // return false;
    this.shootingScheduleService.updateAssignedDataCallsheetType(this.document_id,this.AssignedData)
    .subscribe(data =>{
      if(data.success == true){
        this.toastr.success('Success', 'Updated Successfully!', { timeOut: 3000, closeButton: true, progressBar: true });
        this.fetchCallSheets();
        this.DayDate = this.AssignedData.date

      }
    },
    err =>{
      console.log("Printing Error Message",err)
    })
  }

  onDate(dayValue,id){
    this.AssignedData.date = dayValue;
    this.updateAssignedData();
  }

  catageryChangings(event,index){
    console.log("Printing Event Data",event,"Index Value",index)
    console.log("Printing Value",this.ProductionOfficeDetails)
    console.log("Printing Data value",this.category_list)
    return false;
    // console.log("Printing Data value2",this.callSheetDetails)
    this.changingData();
    this.UpdateCallSheet();
  }
  changingData(){
    for(let i=0;i<this.FinalCrewListArryCommon['Direction'].length;i++)
          {
            this.ProductionOfficeDetails.forEach(element=>{
              if(element.Category == this.FinalCrewListArryCommon['Direction'][i].Category){
                element.ArtistName = this.FinalCrewListArryCommon['Direction'][i].ArtistName
              }
            })
          }

          for(let i=0;i<this.FinalCrewListArryCommon['Production'].length;i++)
          {
            this.ProductionOfficeDetails.forEach(element=>{
              if(element.Category == this.FinalCrewListArryCommon['Production'][i].Category){
                element.ArtistName = this.FinalCrewListArryCommon['Production'][i].ArtistName
              }
            })
          }
  }
  newSpectialInstrut:boolean=false;
  // addMoreFinal(){
  //   this.newSpectialInstrut = true;
  //   if(this.spectialInstruc.invalid){
  //     return;
  //   }
  //   this.SplInstructions.splice(this.SplInstructions.length-1 , 0 ,  {
  //     walikingEquipments : ["true"]
  //   })
  // }
  modelreferenceFirst : any;
  openAddMoreTemplate(template){
    this.spectialInstruc.setValue({
      instructionsName : ''
    })
    this.modelreferenceFirst =this.modal.open(template,{ ariaLabelledBy: 'modal-basic-title', size: 'md' })
    this.modelreferenceFirst.result.then(result1 =>{
      console.log("Printing SEttings result",result1)
      var obj = {};
      obj[result1] = [];
      if(result1 != false ||result1 != ''){
        this.SplInstructions.splice(this.SplInstructions.length-1 , 0 ,  obj)
      }
    })
  }
  declineDelete(){
    this.modelreferenceFirst.close(false);
  }
  addMore(){
    this.newSpectialInstrut = true;
    if(this.spectialInstruc.invalid){
      return;
    }
    this.modelreferenceFirst.close(this.f.instructionsName.value);
  }

}
