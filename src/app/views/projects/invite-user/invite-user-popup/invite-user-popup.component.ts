import { ReturnStatement } from '@angular/compiler';
import { ANALYZE_FOR_ENTRY_COMPONENTS, Component, ComponentFactoryResolver, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormControlName, FormGroup, Validators } from '@angular/forms';
import { MatTabChangeEvent, MatTabGroup } from '@angular/material/tabs';
import { ProjectService } from '@app/shared/services/project.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ENETRESET } from 'constants';
import { ToastrService } from 'ngx-toastr';
import { async } from 'rxjs/internal/scheduler/async';
import { EventEmitter } from 'stream';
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
  @Input() documentId : any;


  // @Input() shareType : any;
  @Input() sharedUserMail : any;
  @Input() sharedUserId : any;
  @Input() userId : any
  @Input() documentIdEdit : any
  @Input() invited_users : any
  // @ViewChild( MatTabGroup ) matTab : MatTabGroup 
  @Input() tabIndex : any;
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
  tabIndexValue = 1;
  saveType : any;
  sharedGlobalUserId : any;


  constructor(
    private modal : NgbActiveModal,
    private builder : FormBuilder,
    private projectService : ProjectService,
    private toastr : ToastrService
  ) { }

 
  focus_dofFormArray() {
     return this.inviteUser.get("menuArray") as FormArray
  }
  testingFormGropup(empIndex:number): FormArray{
    return this.focus_dofFormArray().at(empIndex).get('submenuArray') as FormArray
  }
  projectId : any;
  ngOnInit ():void {
    this.tabIndexValue = this.tabIndex;
    this.userDetails = JSON.parse(localStorage.getItem('user'))
    this.projectId = localStorage.getItem('projectId')
    
      this.inviteUser = this.builder.group({
        emailInviteUser : new FormControl('',[Validators.required,Validators.email]),
        allMenu : new FormControl(false),
        temporaryClose : new FormControl(true),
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
    
      this.saveType = "Save";
  }
  close_popup(){
    this.modal.close(false);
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

    // var shareType;
    console.log("getting value of the element",this.inviteUser.value)
    // return
    if(this.saveType == "Save"){
      this.projectService.shareProjectNewUser(this.userDetails.id, this.inviteUser.value, this.documentId, this.projectId)
      .subscribe(
        async(response) => {
              console.log("response Pritning ",response);
              await this.modal.close(true);
              this.toastr.success('Document Shared Successfully', 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });

          },
          error => {
            console.log("Printing error message",error)
          }); 
          
        }else if(this.saveType == "Edit"){
          this.projectService.editSharedProject(this.userDetails.id, this.inviteUser.value, this.documentId, this.projectId, this.sharedGlobalUserId)
          .subscribe(
              async(response) => {
                  console.log("response Pritning ",response);
                  await this.modal.close(true);
                  this.toastr.success('Updated Successfully', 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });

              },
              error => {
                console.log("Printing error message",error)
              }); 
        }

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

      if(da.menuName == menuName && event.checked == true){
        for(var subcheck = 0; subcheck < this.testingFormGropup(indexMenuvalue).length; subcheck ++){
          this.testingFormGropup(indexMenuvalue).at(subcheck).patchValue({
              subMenuStatus : "Read"
            })
        }
      }else if(da.menuName == menuName && event.checked == false){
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

  


  tabChanged(event ){
    console.log('tabChangeEvent =>', event);
    
  }


  removeSharedUser(sharedUserEmail,sharedUserId ){
    
  console.log('getting documentId')
    this.projectService.removeProjectSharedUser(sharedUserEmail, sharedUserId, this.userDetails.id, this.documentId, this.projectId)
    .subscribe(data =>{
      console.log(data)
      if(data.success == true){
        console.log("getting success")
        this.modal.close(true);
        this.toastr.success('Updated Successfully', 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });

      }
    },
    (err) =>{
      console.log("Printing error message",err)
    }
    )
  }
  
  editAccess(data){
      
      this.inviteUser = this.builder.group({
        emailInviteUser : new FormControl(data.userEmail,Validators.required),
        allMenu : new FormControl(data.allMenu),
        temporaryClose : new FormControl(data.temporaryClose),
        menuArray : new FormArray([])
      })

      data.userMenuAccess.map(d =>{
        var tempArray = [];
          d.submenuArray.map(d2 =>{
            tempArray.push(this.builder.group({
              subMenuName : d2.subMenuName,
              subMenuStatus : d2.subMenuStatus
            }))
          })
        // }
        this.focus_dofFormArray().push(
          this.builder.group({
            menuName : d.menuName,
            menuStatus : d.menuStatus,
            submenuArray : new FormArray(tempArray)
          })
        )
      })
      this.inviteUser.controls['emailInviteUser'].disable();
      this.tabIndexValue = 1;
      this.saveType = "Edit";
      this.sharedGlobalUserId = data.sharedUser
  }

  addNewUser(){
    this.inviteUser = this.builder.group({
      emailInviteUser : new FormControl('',[Validators.required,Validators.email]),
      allMenu : new FormControl(false),
      temporaryClose : new FormControl(true),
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

    this.tabIndexValue = 1;
    this.saveType = "Save";
  }

  tempOf(sharedUserId,event){
    console.log("etting evenst",event)
    
    this.projectService.stopSharingTemp(this.documentId, sharedUserId, event.checked)
    .subscribe(data =>{
      console.log("printinv final output",data)
      this.modal.close(true);
      this.toastr.success('Updated Successfully', 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
      // this.toastr.success('Document Removed Successfully', 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });

    })
    // alert(sharedUserId)

  }

}
