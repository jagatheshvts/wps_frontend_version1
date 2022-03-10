import { Component, OnInit,ChangeDetectorRef  } from '@angular/core';
import { NgbModal,ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { FormControl,Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { NavigationService, IMenuItem, IChildItem } from '@app/shared/services/navigation.service';
import { ProjectService } from '@app/shared/services/project.service';

let Scripts = [];
let Breakdown = [];
let BreakdownSummary=[];
let shotlist = [];
let shotlistSummary = [];
let Shooting_schedule=[];
let budgetPlanning=[];
let callSheet=[];

@Component({
  selector: 'app-addrole',
  templateUrl: './addrole.component.html',
  styleUrls: ['./addrole.component.scss']
})
export class AddroleComponent implements OnInit {

  project_id: string;
  document_id: string;
  document_name: string = "";
  project_name: string = "";

  modalReference: any;
  elementlength: any;

  crewlist: any =[];
  crewarraylist: any =[];
  FinalCrewlist: any =[];

  PageName: object = [
    { page_id: '1', page_name: 'Script'},
    { page_id: '2', page_name: 'Breakdown'},
    { page_id: '3', page_name: 'Breakdown Summary'},
    { page_id: '4', page_name: 'Shot list'},
    { page_id: '5', page_name: 'Shotlist Summary'},
    { page_id: '6', page_name: 'Shooting-Schedule'},
    { page_id: '7', page_name: 'Budget Planning'},
    { page_id: '8', page_name: 'Call Sheet'}
  ];

  DepartmentData: any =[];
  CrewlistData: any =[];
  CategoryList: any =[];
  CurrentDept: string;
  LastElement: string;

  direction_id:any =[];
  InputScript:any=[];

  rolelist: any =[];
  department: string;
  roleName: string;

  RoleArray:any=[];

  constructor(
    private modalService: NgbModal, 
    private Router:Router,
    private projectService:ProjectService,
    private toastr: ToastrService,
    private navigationService: NavigationService,
  ) { 
    
  }

  ngOnInit(): void {
    this.project_id = localStorage.getItem('projectId');
    this.document_id = localStorage.getItem('documentId');
    setTimeout(x => { 
      this.document_name = localStorage.getItem('documentName');
      this.project_name = localStorage.getItem('projectName'); 
    },100);

    this.navigationService.publishNavigationChange(this.project_id, this.document_id);

    this.CurrentDept = 'Direction';
    this.fetchCrewlist(this.CurrentDept);

    this.fetchRole();

  }

  fetchRole()
  {
    this.projectService.checkUserModel().subscribe(responseData => {
      console.log("Printing Response: ", responseData);
      const RoleArray = responseData.response;
      this.RoleArray=RoleArray;

      console.log("Printing Role Array: ", RoleArray);

      
      RoleArray.forEach((item,i) => {

        RoleArray[i]['department_name']=item.department;
     
        let script=item.screenNames.script.split(',');
        if(script[0]=='Read') { var scriptRead="true"; }else{ var scriptRead ="false"; }
        if(script[1]=='Write') { var scriptWrite="true"; }else{ var scriptWrite="false"; }

        let Breakdown=item.screenNames.breakDown.split(',');
        if(Breakdown[0]=='Read') { var BreakdownRead="true"; }else{ var BreakdownRead="false"; }
        if(Breakdown[1]=='Write') { var BreakdownWrite="true"; }else{ var BreakdownWrite="false"; }

        let BreakdownSummary=item.screenNames.breakDowmSummary.split(',');
        if(BreakdownSummary[0]=='Read') { var BreakdownSummaryRead="true"; }else{ var BreakdownSummaryRead="false"; }
        if(BreakdownSummary[1]=='Write') { var BreakdownSummaryWrite="true"; }else{ var BreakdownSummaryWrite="false"; }

        let shotList=item.screenNames.shotList.split(',');
        if(shotList[0]=='Read') { var shotListRead="true"; }else{ var shotListRead="false"; }
        if(shotList[1]=='Write') { var shotListWrite="true"; }else{ var shotListWrite="false"; }

        let shotListSummary=item.screenNames.shotListSummary.split(',');

        if(shotListSummary[0]=='Read') { var shotListSummaryRead="true"; }else{ var shotListSummaryRead="false"; }
        if(shotListSummary[1]=='Write') { var shotListSummaryWrite="true"; }else{ var shotListSummaryWrite="false"; }

        let shootingSchedule=item.screenNames.shootingSchedule.split(',');
        if(shootingSchedule[0]=='Read') { var shootingScheduleRead="true"; }else{ var shootingScheduleRead="false"; }
        if(shootingSchedule[1]=='Write') { var shootingScheduleWrite="true"; }else{ var shootingScheduleWrite="false"; }

        let budgetPlanning=item.screenNames.budgetPlanning.split(',');
        if(budgetPlanning[0]=='Read') { var budgetPlanningRead="true"; }else{ var budgetPlanningRead="false"; }
        if(budgetPlanning[1]=='Write') { var budgetPlanningWrite="true"; }else{ var budgetPlanningWrite="false"; }

        let callSheet=item.screenNames.callSheet.split(',');
        if(callSheet[0]=='Read') { var callSheetRead="true"; }else{ var callSheetRead="false"; }
        if(callSheet[1]=='Write') { var callSheetWrite="true"; }else{ var callSheetWrite="false"; }


        var PageName1=  [
          { page_id: '1', PageRead: scriptRead, PageWrite: scriptWrite, page_name: 'Script'},
          { page_id: '2', PageRead: BreakdownRead, PageWrite: BreakdownWrite, page_name: 'Breakdown'},
          { page_id: '3', PageRead: BreakdownSummaryRead, PageWrite: BreakdownSummaryWrite, page_name: 'Breakdown Summary'},
          { page_id: '4', PageRead: shotListRead, PageWrite: shotListWrite, page_name: 'Shot list'},
          { page_id: '5', PageRead: shotListSummaryRead, PageWrite: shotListSummaryWrite, page_name: 'Shotlist Summary'},
          { page_id: '6', PageRead: shootingScheduleRead, PageWrite: shootingScheduleWrite, page_name: 'Shooting-Schedule'},
          { page_id: '7', PageRead: budgetPlanningRead, PageWrite: budgetPlanningWrite, page_name: 'Budget Planning'},
          { page_id: '8', PageRead: callSheetRead, PageWrite: callSheetWrite, page_name: 'Call Sheet'}
        ];

        RoleArray[i]['page']=PageName1;
       
        console.log(item._id);
      }); 
      
      console.log(RoleArray);
      
    });
  }



 // FETCHING CREWLIST
 fetchCrewlist(Dept) {
  this.projectService.fetchDocumentsbyid(this.document_id)
  .subscribe(
    data => {
      const CrewlistArry = data.response.crewlist;
     console.log("Printing CrewlistArry: ", CrewlistArry);

      const grouped = groupBy(CrewlistArry, crews => crews.Department);
      let FinalCrewListArry = [];
      grouped.forEach((item) => {
        FinalCrewListArry[item[0].Department] = item;
      });
      console.log("Printing FinalCrewListArry: ", FinalCrewListArry);
      this.CrewlistData = CrewlistArry;
      this.DepartmentData = FinalCrewListArry;
      

      /* SORTING ARRAY TO GET LAST ELEMENT [LATEST CATEGORY ID] TO SAVE NEXT CAT ID */
      var sortedCategoryById = CrewlistArry.sort(function(a,b){
        return b.Id >a.Id?1:b.Id <a.Id?-1:0
      })
      this.LastElement = sortedCategoryById[0].Id;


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

      this.ShowDeptCategories(Dept);
    });
}

ShowDeptCategories(Dept) {
  this.CurrentDept = Dept;
  this.CategoryList = this.CrewlistData.filter((Crew)=>(Crew.Department == Dept));
  var sortedCategory = this.CategoryList.sort(function(a,b){
    return a.Category >b.Category?1:a.Category <b.Category?-1:0
  });

  console.log("Printing CatList: ", this.CategoryList);
}



RoleNameFormControl = new FormControl('', [Validators.required]);
DirectionFormControl = new FormControl('', [Validators.required]);

CreateRole()
{

  console.log(this.RoleNameFormControl.value);
  console.log(this.DirectionFormControl.value);

     var roleDetails={
      department:this.DirectionFormControl.value,
      roleName:this.RoleNameFormControl.value,
      screenNames:{
        script:Scripts.join(","),
        breakDown:Breakdown.join(","),
        breakDownSummary:BreakdownSummary.join(","),
        shotList:shotlist.join(","),
        shotListSummary:shotlistSummary.join(","),
        shootingSchedule:Shooting_schedule.join(","),
        budgetPlanning:budgetPlanning.join(","),
        callSheet:callSheet.join(",")
      },
      status:true
    }

  this.projectService.createRole(roleDetails)
  .subscribe(
      data => {
          console.log(data);
          if(data.success == true) {
              this.toastr.success(data.msg, 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
              this.modalReference.close('added');
              this.fetchRole();
          }
      },
      error => {
         
      });
}

updateRole(role,page,event: any)
{
  console.log(role.department_name);
  console.log(role.roleName);
  console.log(role._id);
  
  var name="read_"+role._id+"_Script";
  console.log(name);
  
  

  return false;
  // var element = <HTMLInputElement> document.getElementById(name);
  // console.log(element.checked);
  // let element1 = <any> document.getElementsByName(name);  
  // if (element1.checked) { 
  //   console.log('test');
  // }

  // element1 = (element1)? false : true;
  // console.log(element1);

  // var isChecked1 = element.ischecked(true) ? console.log('true') : console.log('false');
  // console.log(isChecked1);
  // var isChecked = (<HTMLInputElement><any>document.getElementById(name)).checked;
  // console.log(isChecked);
}



// changeSelection(obj,obj1) {
//   var test=this.RoleArray.page.filter((value, index) => {
//     return value.isChecked
//   });

//   console.log(test);
// }



ReadOnly(isChecked,obj)
{

  if (obj == 'Script') {
    if (isChecked == true) { 
     Scripts.push('Read'); 
    }
    if (isChecked == false) {
      let index = Scripts.indexOf('Read');
      if (index > -1) { Scripts.splice(index, 1); }
    }
  }



  if(obj == 'Breakdown')
  {
    if (isChecked == true) { 
      Breakdown.push('Read'); 
     }
     if (isChecked == false) {
       let index = Breakdown.indexOf('Read');
       if (index > -1) { Breakdown.splice(index, 1); }
     }
  }

  if(obj == 'Breakdown Summary')
  {
    if (isChecked == true) { 
      BreakdownSummary.push('Read'); 
     }
     if (isChecked == false) {
       let index = BreakdownSummary.indexOf('Read');
       if (index > -1) { BreakdownSummary.splice(index, 1); }
     }
  }

  if(obj == 'Shot list')
  {
    if (isChecked == true) { 
      shotlist.push('Read'); 
     }
     if (isChecked == false) {
       let index = shotlist.indexOf('Read');
       if (index > -1) { shotlist.splice(index, 1); }
     }
  }

  if(obj == 'Shotlist Summary')
  {
    if (isChecked == true) { 
      shotlistSummary.push('Read'); 
     }
     if (isChecked == false) {
       let index = shotlistSummary.indexOf('Read');
       if (index > -1) { shotlistSummary.splice(index, 1); }
     }
  }

  if(obj == 'Shooting-Schedule')
  {
    if (isChecked == true) { 
      Shooting_schedule.push('Read'); 
     }
     if (isChecked == false) {
       let index = Shooting_schedule.indexOf('Read');
       if (index > -1) { Shooting_schedule.splice(index, 1); }
     }
  }

  if(obj == 'Shooting-Schedule')
  {
    if (isChecked == true) { 
      budgetPlanning.push('Read'); 
     }
     if (isChecked == false) {
       let index = budgetPlanning.indexOf('Read');
       if (index > -1) { budgetPlanning.splice(index, 1); }
     }
  }

  if(obj == 'Call Sheet')
  {
    if (isChecked == true) { 
      callSheet.push('Read'); 
     }
     if (isChecked == false) {
       let index = callSheet.indexOf('Read');
       if (index > -1) { callSheet.splice(index, 1); }
     }
  }
 
}


WriteOnly(isChecked,obj)
{

  if (obj == 'Script') {
    if (isChecked == true) { 
     Scripts.push('Write'); 
    }
    if (isChecked == false) {
      let index = Scripts.indexOf('Write');
      if (index > -1) { Scripts.splice(index, 1); }
    }
    this.InputScript= Scripts.join(" , ");
  }

  if(obj == 'Breakdown')
  {
    if (isChecked == true) { 
      Breakdown.push('Write'); 
     }
     if (isChecked == false) {
       let index = Breakdown.indexOf('Write');
       if (index > -1) { Breakdown.splice(index, 1); }
     }
  }

  if(obj == 'Breakdown Summary')
  {
    if (isChecked == true) { 
      BreakdownSummary.push('Write'); 
     }
     if (isChecked == false) {
       let index = BreakdownSummary.indexOf('Write');
       if (index > -1) { BreakdownSummary.splice(index, 1); }
     }
  }

  if(obj == 'Shot list')
  {
    if (isChecked == true) { 
      shotlist.push('Write'); 
     }
     if (isChecked == false) {
       let index = shotlist.indexOf('Write');
       if (index > -1) { shotlist.splice(index, 1); }
     }
  }

  if(obj == 'Shotlist Summary')
  {
    if (isChecked == true) { 
      shotlistSummary.push('Write'); 
     }
     if (isChecked == false) {
       let index = shotlistSummary.indexOf('Write');
       if (index > -1) { shotlistSummary.splice(index, 1); }
     }
  }

  if(obj == 'Shooting-Schedule')
  {
    if (isChecked == true) { 
      Shooting_schedule.push('Write'); 
     }
     if (isChecked == false) {
       let index = Shooting_schedule.indexOf('Write');
       if (index > -1) { Shooting_schedule.splice(index, 1); }
     }
  }

  if(obj == 'Budget Planning')
  {
    if (isChecked == true) { 
      budgetPlanning.push('Write'); 
     }
     if (isChecked == false) {
       let index = budgetPlanning.indexOf('Write');
       if (index > -1) { budgetPlanning.splice(index, 1); }
     }
  }

  if(obj == 'Call Sheet')
  {
    if (isChecked == true) { 
      callSheet.push('Write'); 
     }
     if (isChecked == false) {
       let index = callSheet.indexOf('Write');
       if (index > -1) { callSheet.splice(index, 1); }
     }
  }
 
  
}


  closeResult = '';
  open(newrole) {
    this.modalReference = this.modalService.open(newrole, {ariaLabelledBy: 'modal-basic-title',size: 'lg'})
    this.modalReference.result.then((result) => {
      this.closeResult = `Closed with: ${result}`;
    }, (reason) => {
      this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
    });
  }

  private getDismissReason(reason: any): string {
    if (reason === ModalDismissReasons.ESC) {
      return 'by pressing ESC';
    } else if (reason === ModalDismissReasons.BACKDROP_CLICK) {
      return 'by clicking on a backdrop';
    } else {
      return `with: ${reason}`;
    }
  }

}
