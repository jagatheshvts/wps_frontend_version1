import { ConditionalExpr } from '@angular/compiler';
import { Component, OnInit, Input, ViewChild, ElementRef, ViewEncapsulation } from '@angular/core';
import { FormGroup, FormBuilder, FormArray, FormControl, Validators, ValidatorFn } from '@angular/forms';
import { AuthService } from '@app/shared/services/auth.service';
import { ProjectService } from '@app/shared/services/project.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import * as $ from 'jquery';
import { ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';

@Component({
  selector: 'app-planning-popup',
  templateUrl: './planning-popup.component.html',
  styleUrls: ['./planning-popup.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class PlanningPopupComponent implements OnInit {

  FormShotsize: FormGroup;
  project_id: string;
  document_id: string;
  user_id: string;
  DocCrewList: any = [];
  CategoryList: any = [];
  // CategoryData: any = [];
  TotalPrice: number = 0;
  DispPrice: number = 0;
  AllDeptData: any = [];
  characterData: any =[];
  DepartmentData: any = [];
  ShotLists: any = [];
  SlugLineCharacters: any = [];
  dailyBetaAmt: number = 0;
  spinnerLoading: boolean = true;
  isCharactersFound: boolean;
  characterPlanningData: any = [];
  callSheetCost : number;

  callSheetDetails: object = [
    {value: 'single', viewValue: 'Single Callsheet'},
    {value: 'double', viewValue: 'Double Callsheet'},
    {value: 'special', viewValue: 'Special Callsheet'},
    {value: 'sunday', viewValue: 'Sunday Callsheet'}
  ];
  

  @ViewChild('inputshotsize') inputshotsize: ElementRef;
  constructor(
    private FormBuilder: FormBuilder,
    private projectService:ProjectService,
    private authService: AuthService,
    private toastr: ToastrService,
    private location: Location
  ) { 
    const user = this.authService.userValue;
    this.user_id = user.id;
  }

  @Input() DayId: any;
  @Input() AssignedData: any;
  currentDayData: any;

  ngOnInit(): void {
    this.project_id = localStorage.getItem('projectId');
    this.document_id = localStorage.getItem('documentId');

    this.FormShotsize = this.FormBuilder.group({
      shotsize_closeups: [''],
      shotsize_mediumshots: [''],
      shotsize_longshots: [''],
      shotsize_custom: [''],


    });
    this.AssignedData = this.projectService.getCurrentDayData();
    this.DayId = this.AssignedData ? this.AssignedData['id'] : this.goBack();
    if (this.DayId) {
      this.fetchdeptdetails();
      this.fetchplanningdetails();
      this.fetchSceneCharacters();
    }
  }

  focusinput(event, content) {

    // var i = 0;
    // let shotTitle = [];
    // var el = document.createElement('div');
    if (content == 'Shotsize') { $('.Shotsize').css('display', 'block'); }
    else if (content == 'ShotType') { $('.ShotType').css({ 'display': 'block', 'width': '60%' }); }
    else if (content == 'Movement') { $('.Movement').css({ 'display': 'block' }); }
    else if (content == 'vfx') { $('.vfx').css({ 'display': 'block' }); }
    else if (content == 'camera') { $('.camera').css({ 'display': 'block' }); }
    else if (content == 'equipments') { $('.equipments').css({ 'display': 'block' }); }
    else if (content == 'lens') { $('.lens').css({ 'display': 'block', 'width': '63%' }); }
    else if (content == 'framerate') { $('.framerate').css({ 'display': 'block', 'width': '54%' }); }
    else if (content == 'specialequipments') { $('.specialequipments').css({ 'display': 'block', 'width': '39%' }); }
    

    // for (i = 0; i < this.shots.length; i++) {
    //   var div = "<div class='cs_title' id='" + i + "' (click)='HighlightSD(" + i + ")'>" + this.shots[i].shot + "</div>";

    //   shotTitle.push(div);
    // }
    // console.log(shotTitle.toString())
    // el.innerHTML = shotTitle.toString();



  }
  closepop(content) {
    if (content == 'Shotsize') {

      $('.Shotsize').css('display', 'none');

    }
    else if (content == 'ShotType') { $('.ShotType').css('display', 'none'); }
    else if (content == 'Movement') { $('.Movement').css('display', 'none'); }
    else if (content == 'vfx') { $('.vfx').css({ 'display': 'none' }); }
    else if (content == 'camera') { $('.camera').css({ 'display': 'none' }); }
    else if (content == 'equipments') { $('.equipments').css({ 'display': 'none' }); }
    else if (content == 'lens') { $('.lens').css({ 'display': 'none' }); }
    else if (content == 'framerate') { $('.framerate').css({ 'display': 'none' }); }
    else if (content == 'specialequipments') { $('.specialequipments').css({ 'display': 'none' }); }
  }

  // Fetch the scene characters
  fetchSceneCharacters() {
    let sluglineIDs = [];
    this.AssignedData.shotlist.forEach(shotlist=>{
      sluglineIDs.push(shotlist.sluglineid);
    });
    console.log("slugline id " + sluglineIDs);
    this.projectService.fetchDayWiseCharacters(this.project_id, this.document_id, this.AssignedData.shotlist[0].scene_id, this.DayId, sluglineIDs).subscribe(
      data => {
        setTimeout(() => {
          
       
        console.log(`character details ` + data.scenesList[0]);
        let slCharacterPlanningData: any;
        let sceneList = data.scenesList[0];
        if(sceneList && sceneList.slugLineCharacters) {         
        let sceneCharacters = sceneList.slugLineCharacters;
        sceneCharacters.forEach(character => {
          let slCharacter = sceneList.characters.filter(scene => {
            return scene?.character?.toLowerCase() == character;
          })
          if(this.characterPlanningData){
          slCharacterPlanningData = this.characterPlanningData.filter(planData=>{
            return planData?.character?.toLowerCase() == character;
          });
          if(slCharacterPlanningData[0] && Object.keys(slCharacterPlanningData[0]).length)
            slCharacterPlanningData[0].CallSheetCost = slCharacterPlanningData[0]?.CallSheetCost ? parseFloat(slCharacterPlanningData[0].CallSheetCost) : 0;
        }
          if (slCharacter && slCharacter.length) {
            this.dailyBetaAmt+= parseFloat(slCharacter[0].DailyBetaAmount ? slCharacter[0].DailyBetaAmount : 0);
            // slCharacter[0].CallSheetCost = 0; // default callsheet value to zero
            slCharacter[0] = (slCharacterPlanningData && slCharacterPlanningData[0] && Object.keys(slCharacterPlanningData[0]).length) ? {...slCharacter[0], ...slCharacterPlanningData[0]} : slCharacter[0];
            slCharacter[0].CallSheetCost = slCharacter[0]?.CallSheetCost ? slCharacter[0]?.CallSheetCost : 0;
            this.SlugLineCharacters.push(slCharacter[0]);
          }
        });      
        this.characterPlanningData = this.SlugLineCharacters;
        this.isCharactersFound = true; 
        console.log("char planning data" + JSON.stringify(this.characterPlanningData));
      }
      else {
        this.isCharactersFound = false;
      }
      setTimeout(() => {   
              
        this.calculateCallSheetCost();
        this.CalculateTotalPrice();          
        this.spinnerLoading = false;
      }, 10);
    }, 2000);
       
      }
    );
  }
  // FETCH PLANNING DETAILS FROM BUDGET PLANNING COLLECTION
  fetchplanningdetails() {
    this.projectService.fetchDaywisePlanning(this.project_id, this.document_id, this.user_id, this.DayId).subscribe(
      data => {
        let daywisePlanningData = data.PlanningList[0].daywisePlanning;
        this.characterPlanningData = data.PlanningList[0]?.characterData;
        for (var CategoryData of daywisePlanningData) {
          this.AllDeptData.push({
            CategoryId: CategoryData.CategoryId,
            Department: CategoryData.Department,
            Category: CategoryData.Category,
            Tier: CategoryData.Tier,
            ActualPrice: CategoryData.ActualPrice,
            DispPrice: CategoryData.DispPrice,
            CallSheet: CategoryData.CallSheet,
            CategoryQty: CategoryData.CategoryQty,
            RowId: CategoryData.RowId
          });
        }
        console.log('Printing Budget Planning Data: ',this.AllDeptData);
      }
    );
  }

  // FETCH DEPARTMENT DETAILS FROM CREWLIST ARRAY
  fetchdeptdetails() {
    
    this.projectService.fetchDocumentsbyid(this.document_id)
    // this.BreakdownService.FetchSceneNameList("5f72d12c758caa01ed17a35e", "5f87eaf8ae92932dd807e7e7", businessId)
      .subscribe(
        data => {
          // console.log('elements:',data.response.breakdown_categories);
          
          console.log("Printing AssignedData:", this.AssignedData);
          this.ShotLists = this.AssignedData.shotlist;

          console.log("Printing ShotLIsts: ", this.ShotLists);

          
          const CrewlistArry = data.response.crewlist;
          this.DocCrewList = CrewlistArry;
          
          const grouped = groupBy(CrewlistArry, crews => crews.Department);
          let FinalCrewListArry = [];
          grouped.forEach((item) => {
            FinalCrewListArry[item[0].Department] = item;
            // FinalCrewListArry.push(item);
          });
          // console.log("Printing FinalCrewListArry: ", FinalCrewListArry);
          // this.CrewlistData = CrewlistArry;
          this.DepartmentData = FinalCrewListArry;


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

          this.showdeptcategories('Acting'); // Initial Load

        },
        error => {
            // this.loading = false;
            alert('It Fails!!');
        }); 
        

  }

  // Displaying the Categories for selected Departments
  showdeptcategories(Dept) {
    this.CategoryList = this.DocCrewList.filter((Crew)=>(Crew.Department == Dept));
    let AllDeptData = this.AllDeptData;
    
    this.CategoryList.forEach(function(value,indexKey) {
      /* Based on Condition it should applied */
      value.CategoryQty = 1;
      value.DispPrice = value.Price;
      let RowId = value.Department+'_'+indexKey;
      let IsCatgFound = AllDeptData.find((DeptData)=>(DeptData.RowId == RowId));
      if(IsCatgFound) {
        value.Checked = true;
        value.CategoryQty = IsCatgFound.CategoryQty;
        value.CallSheet = IsCatgFound.CallSheet;
        value.DispPrice = IsCatgFound.DispPrice;
      }
      /* Based on Condition it should applied */
    });

    /*
    let Categories = this.DocCrewList.filter((Crew)=>(Crew.Department == Dept));
    let PushedCategories = [];
    Categories.forEach(function (value) {
      // console.log(value);
      PushedCategories.push({
        Id: value.Id,
        Department: value.Department,
        Category: value.Category,
        Tier: value.Tier,
        Price: value.Price,
        DispPrice: value.Price,
        Qty: "1",
        Checked: true
      });
    });
    this.CategoryList = PushedCategories;
     */
    // For Each here
    // this.CategoryList.forEach(function (value) {
    //   // Not Working
    //   if(value.Checked){
    //     console.log('Printing Checked items for ',value);
    //   } else {
    //     console.log('UnChecked items for ',value);
    //   }
    // });
    // this.CategoryList[0].CategoryQty = 1;
    // console.log('Printing Categories for '+Dept,this.CategoryList);
  }

  // CLICK HERE TO PUSH/REMOVE EVERY SELECTED CATEGORY DATA
  SelectCategory(CategoryData,IndexKey) {
    
    let DeptCategory = CategoryData.Category;
    let RowId = CategoryData.Department+'_'+IndexKey;
    let IsCatgFound = this.AllDeptData.find((DeptData)=>(DeptData.RowId == RowId));
    // let IsCatgFound = this.AllDeptData.find((DeptData)=>(DeptData.Category == DeptCategory));
    // let myArray = [
    //   { id:1, name:'Hardik'},
    //   { id:2, name:'Paresh'},
    //   { id:3, name:'Rakesh'},
    //   { id:3, name:'Mahesh'},
    // ];
    if(IsCatgFound) {
      // this.AllDeptData = this.AllDeptData.filter((DeptData)=>(DeptData.Category !== DeptCategory));
      this.AllDeptData = this.AllDeptData.filter((DeptData)=>(DeptData.RowId !== RowId));
      // console.log('Remove Current Item: ',DeptCategory);
      

      // let foundItem = myArray.filter((item) => (item.name) !== "Rakesh");
      // console.log(foundItem);
      // console.log('MyArray: ',myArray);

    } else {
      // this.AllDeptData.push(CategoryData);
      this.AllDeptData.push({
        CategoryId: CategoryData.Id,
        Department: CategoryData.Department,
        Category: CategoryData.Category,
        Tier: CategoryData.Tier,
        ActualPrice: CategoryData.Price,
        DispPrice: CategoryData.DispPrice,
        CallSheet: CategoryData.CallSheet,
        CategoryQty: CategoryData.CategoryQty,
        RowId: RowId
      });

    }
    console.log('Printing AllDeptData', this.AllDeptData);
    this.CalculateTotalPrice();
  }

  changeCallSheetPrice(character, index, $event) {
    if ($event) {
      let callSheetCost = $event == 'single' ? character["Price"] : character[$event.charAt(0).toUpperCase() + $event.slice(1) + 'Cost']; // special --> SpecialCost
      character.CallSheetCost = callSheetCost ? parseFloat(callSheetCost) : 0;     
      this.characterPlanningData[index].CallSheet =  character.CallSheet = $event;
    }
    this.characterPlanningData[index].CallSheetCost = character.CallSheetCost ? character.CallSheetCost : 0;
    this.calculateCallSheetCost();
  }

  changeCategoryPrice(CategoryData, indexKey) {
    CategoryData.Price = CategoryData.DispPrice
    this.CalculatePrice(CategoryData, indexKey);
  }
  // CALCULATE THE PRICE ON CHANGE OF QUANTITY
  CalculatePrice(CategoryData,indexKey, callsheet = 'single') {
    const CalcPrice = CategoryData.CategoryQty * CategoryData.Price;
    // console.log(CategoryData);
    this.CategoryList[indexKey].DispPrice = CalcPrice;

    let RowId = CategoryData.Department+'_'+indexKey;
    let IsCatgFound = this.AllDeptData.find((DeptData)=>(DeptData.RowId == RowId));
    if(IsCatgFound) {
      // this.AllDeptData = this.AllDeptData.filter((DeptData)=>(DeptData.Category !== DeptCategory));
      this.AllDeptData = this.AllDeptData.filter((DeptData)=>(DeptData.RowId !== RowId));
      this.AllDeptData.push({
        CategoryId: CategoryData.Id,
        Department: CategoryData.Department,
        Category: CategoryData.Category,
        Tier: CategoryData.Tier,
        ActualPrice: CategoryData.Price,
        DispPrice: CalcPrice,
        CallSheet: callsheet,
        CategoryQty: CategoryData.CategoryQty,
        RowId: RowId
      }); 
    }
    
    console.log('Printing All Dept: ', this.AllDeptData);
    this.CalculateTotalPrice();
  }

  // CALCULATE TOTAL PRICE OF ALL DEPARTMENTS
  CalculateTotalPrice() {
    let CalcTotPrice = 0;
    this.AllDeptData.forEach(function(DeptData) {
      CalcTotPrice += parseFloat(DeptData.DispPrice);
    });    
    this.TotalPrice = CalcTotPrice + this.dailyBetaAmt + this.callSheetCost;
  }

  calculateCallSheetCost() {
    this.callSheetCost = 0;
    this.characterPlanningData.forEach(characterData =>{
      this.callSheetCost += parseFloat(characterData.CallSheetCost);
    });
    this.CalculateTotalPrice();
  }
  getCallSheet(category: any, isArtist = false): string {
    return category.CallSheet ? category.CallSheet : isArtist ? '' : 'single';
  }
  // SAVE PLANNING DATA
  SavePlanning() {
    console.log('Save AllDeptData', this.AllDeptData);
    // let totalPrice = '';
    this.projectService.updatePlanningData(this.project_id, this.document_id, this.user_id, this.DayId, this.AllDeptData, this.characterPlanningData, this.TotalPrice).subscribe(
    data => {
      console.log('Printing RetData: ',data);
      this.toastr.success('Planning Details Successfully Saved', 'Planning Confirmed!', { timeOut: 3000, closeButton: true, progressBar: true });
      setTimeout(() => {
        this.goBack();
      },2000);
    });
  }

  goBack() {
    this.location.back();
  }

}
