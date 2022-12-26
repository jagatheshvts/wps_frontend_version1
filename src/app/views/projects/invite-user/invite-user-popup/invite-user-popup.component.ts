import { ReturnStatement } from '@angular/compiler';
import { Component, ComponentFactoryResolver, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormControlName, FormGroup, Validators } from '@angular/forms';
import { ProjectService } from '@app/shared/services/project.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
// import { } from '@'
@Component({
  selector: 'app-invite-user-popup',
  templateUrl: './invite-user-popup.component.html',
  styleUrls: ['./invite-user-popup.component.scss']
})
export class InviteUserPopupComponent implements OnInit {
  @Input() currentUserProjects : any;
  @Input() sharedUsers : any;
  @Input() editEmail : any;
  @Input() sharedProjectEmail : any;

  testing =  true
  // @ViewChild('menuCardViewer') menuCardViewer : ElementRef
  // @ViewChild('killer') killer : ElementRef
  menuitems = [
    {
      name : 'Write',
      submenu : [
        {
        name : 'Script'
        },
        {
          name : 'Scene Index'
        
        },
        {
          name : 'Slugline Index'
        }
    ]
    },
    {
      name : 'Plan',
      submenu : [
        {
        name : 'Breakdown'
        },
        {
          name : 'Shotlist'
        
        },
        {
          name : 'Shooting-Schedule'
        }
    ]
    },
    {
      name : 'Shoot',
      submenu : [
        {
        name : 'Edit Report'
        },
        {
          name : 'Callsheet'
        
        }
    ]
    },
    {
      name : 'Reports',
      submenu : [
        {
        name : 'Breakdown'
        },
        {
          name : 'Shotlist'
        
        },
        {
          name : 'Schedule'
        }
    ]
    }
  ]


  inviteUser: FormGroup
  userDetails : any;
  allmeuDetailsEnter:boolean = false;
  pleaseSelectOneMenu = false;
  expandMenu = 0;
  constructor(
    private modal : NgbActiveModal,
    private builder : FormBuilder,
    private projectService : ProjectService
  ) { }

 
  focus_dofFormArray() {
     return this.inviteUser.get("menuArray") as FormArray
  }
  testingFormGropup(empIndex:number): FormArray{
    return this.focus_dofFormArray().at(empIndex).get('submenuArray') as FormArray
  }

  ngOnInit ():void {
    this.userDetails = JSON.parse(localStorage.getItem('user'))
    this.inviteUser = this.builder.group({
      emailInviteUser : new FormControl('',Validators.required),
      projectList : new FormControl('',Validators.required),
      allMenu : new FormControl(false),
      menuArray : new FormArray([])
    })

    this.menuitems.map(d =>{
      var tempArray = [];
      if(d.submenu){
        d.submenu.map(d2 =>{
          tempArray.push(this.builder.group({
            subMenuName : [d2.name],
            subMenuStatus : "No"
          }))
        })
      }
      this.focus_dofFormArray().push(
        this.builder.group({
          menuName : d.name,
          menuStatus : false,
          submenuArray : new FormArray(tempArray)
        })
      )
    })

  }
  close_popup(){
    this.modal.close();
  }
  cardData(){

    var allmanuCheckingNo = 0
    this.inviteUser.value.menuArray.map(da =>{
      if(da.menuStatus == false){
        allmanuCheckingNo ++ 
      }
    });
    if(this.inviteUser.invalid || this.sharedUser || this.inviteUser.value.menuArray.length == allmanuCheckingNo){
      this.pleaseSelectOneMenu = true;
      if(this.inviteUser.value.menuArray.length != allmanuCheckingNo){
        this.pleaseSelectOneMenu = false;
      }
      return;
    }
    this.pleaseSelectOneMenu = false;
    console.log("Enter form value",this.inviteUser.value)
    // return
    this.projectService.shareProjectNewUser(this.userDetails.id,this.inviteUser.value)
    .subscribe(
        response => {
            console.log("response Pritning ",response);
            this.modal.close();
        },
        error => {
        }); 

  }

  sharedUser = false;
  

  // ALL MENU CHECKING 
  menuChanage(event,menuName) {

    var allmanuCheckingNo = 0
    var indexMenuvalue = 0
    this.inviteUser.value.menuArray.map(da =>{
      if(da.menuStatus == true){
        allmanuCheckingNo ++ 
      }
      if(da.manuName == menuName && event.checked == true){
        for(var subcheck = 0; subcheck < this.testingFormGropup(indexMenuvalue).length; subcheck ++){
          this.testingFormGropup(indexMenuvalue).at(subcheck).patchValue({
              subMenuStatus : "Read"
            })
        }
      }else if(da.manuName == menuName && event.checked == false){
        for(var subcheck = 0; subcheck < this.testingFormGropup(indexMenuvalue).length; subcheck ++){
          this.testingFormGropup(indexMenuvalue).at(subcheck).patchValue({
              subMenuStatus : "No"
            })
        }
      }
      indexMenuvalue ++
    });

    if(allmanuCheckingNo == this.inviteUser.value.menuArray.length){
      this.inviteUser.patchValue({
        allMenu: true
      })
    }else{
      this.pleaseSelectOneMenu = false;
      this.inviteUser.patchValue({
        allMenu: false
      })
    }
    console.log("evenert",menuName)
  }

// ALL MENU
  allMenu(event){

    if(event.checked == true){
      this.inviteUser.patchValue({ menuArray: [ { menuStatus: true, submenuArray : [ { subMenuStatus : 'Write' }, { subMenuStatus : 'Write' }, { subMenuStatus : 'Write' } ] }, { menuStatus: true, submenuArray : [ { subMenuStatus : 'Write' }, { subMenuStatus : 'Write' }, { subMenuStatus : 'Write' } ] }, { menuStatus: true, submenuArray : [ { subMenuStatus : 'Write' }, { subMenuStatus : 'Write' } ] }, { menuStatus: true, submenuArray : [ { subMenuStatus : 'Write' }, { subMenuStatus : 'Write' }, { subMenuStatus : 'Write' } ] } ] })
      this.pleaseSelectOneMenu = false;

    }else if(event.checked == false){
      this.inviteUser.patchValue({ menuArray: [ { menuStatus: false, submenuArray : [ { subMenuStatus : 'No' }, { subMenuStatus : 'No' }, { subMenuStatus : 'No' } ] }, { menuStatus: false, submenuArray : [ { subMenuStatus : 'No' }, { subMenuStatus : 'No' }, { subMenuStatus : 'No' } ] }, { menuStatus: false, submenuArray : [ { subMenuStatus : 'No' }, { subMenuStatus : 'No' } ] }, { menuStatus: false, submenuArray : [ { subMenuStatus : 'No' }, { subMenuStatus : 'No' }, { subMenuStatus : 'No' } ] } ] })
    }
  }

}
