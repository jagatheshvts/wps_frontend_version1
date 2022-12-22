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
      // radioChecking : true
    },
    {
      name : 'Plan',
      // radioChecking : false
    },
    {
      name : 'Shoot',
      // radioChecking : false
    },
    {
      name : 'Reports',
      // radioChecking : false
    },
    {
      name : 'Utilities',
      // radioChecking : false
    }
  ]

  inviteUser: FormGroup
  userDetails : any;
  allmeuDetailsEnter:boolean = true;
  pleaseSelectOneMenu = false;
  constructor(
    private modal : NgbActiveModal,
    private builder : FormBuilder,
    private projectService : ProjectService
  ) { }

  get focus_dofFormArray() {
     return this.inviteUser.controls.menuArray as FormArray
     }
  get focus_allmanu() {
    return this.inviteUser.controls.allMenu as FormControl
  }
  ngOnInit(): void {
    this.userDetails = JSON.parse(localStorage.getItem('user'))
    
    var projecArr =['638bcec367ab22249403e989','638bcdb067ab22249403e988','6362bd8060d2a3340a99c5c9','6362713460d2a3340a99c5b8']
    

    this.inviteUser = this.builder.group({
      emailInviteUser : new FormControl('',Validators.required),
      projectList : new FormControl('',Validators.required),
      allMenu : new FormControl(''),
      menuArray : new FormArray([])
    })

    this.menuitems.map(d =>{
      this.focus_dofFormArray.push(
        this.builder.group({
          manuName : d.name,
          menuStatus : false,
          menuStatusViewShared : 'Viewer' ,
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
    console.log("printing ouput",this.inviteUser.value)
    return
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
  checkUsers(){

    this.sharedUsers.invited_users.map((data) =>{
      if(this.inviteUser.value.emailInviteUser == data.userEmail){
        this.sharedUser = true;
      }
      else{
        this.sharedUser = false;
      }
    })

  }
  dkfjndsf = false;

  menuChnage(event) {

    console.log("ilty feeling testing",this.focus_allmanu)
    var allmanuCheckingNo = 0
    this.inviteUser.value.menuArray.map(da =>{
      if(da.menuStatus == true){
        allmanuCheckingNo ++ 
      }
    });

    if(allmanuCheckingNo == this.inviteUser.value.menuArray.length){
      this.allmeuDetailsEnter = true;
      // alert(1)
    }else{
      this.pleaseSelectOneMenu = false;
      // alert(2)
      this.allmeuDetailsEnter = false;
    }

  }
  checking(event){

    console.log("printing event",event)
  }

  allMenu(event){
    if(event.checked == true){
      this.inviteUser.value.menuArray.map(da =>{
        da.menuStatus = true
      })
    }else if(event.checked == false){
      this.inviteUser.value.menuArray.map(da =>{
        da.menuStatus = false
      })
    }
    var allmanuCheckingNo = 0
    this.inviteUser.value.menuArray.map(da =>{
      if(da.menuStatus == false){
        allmanuCheckingNo ++ 
      }
    });

    if(this.inviteUser.value.menuArray.length != allmanuCheckingNo){
      this.pleaseSelectOneMenu = false;
    }
  }
  dssd(event){
    console.log("Event",event)
  }
  
}
