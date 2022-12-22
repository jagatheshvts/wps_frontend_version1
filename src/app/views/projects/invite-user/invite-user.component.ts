import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { AccountService } from '@app/shared/services/account.service';
import { ProjectService } from '@app/shared/services/project.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { concatMapTo } from 'rxjs/operators';
import { InviteUserPopupComponent } from './invite-user-popup/invite-user-popup.component'
@Component({
  selector: 'app-invite-user',
  templateUrl: './invite-user.component.html',
  styleUrls: ['./invite-user.component.scss']
})
export class InviteUserComponent implements OnInit {
  //THIS FULL COMPONENT WORKING BY HARI

  // toppings = new FormControl();
  inviteUserDetails:FormGroup;
  accessProjects:FormGroup;

  // toppingList: string[] = ['Extra cheese', 'Mushroom', 'Onion', 'Pepperoni', 'Sausage', 'Tomato'];

  // toppings = new FormControl();
  // UserFormControl: FormGroup;
  // invite:Invite;
  // invite1:Invite1;
  // FormControlUserName = new FormControl();
  UserData: any = [];
  public value: boolean = true;
  public testValue = { value: true };
  // UserFormData: FormGroup;
  // UserProjectAcces:FormGroup;
  InviteUser:any=[];
  projects : any=[];
  getAllMyProjectUsersOnly : any=[];
  getAllMyProjectUsersOnlyDatas : any=[];
  currentUserProjects : any=[];
  curselectpro : any=[];
  curselectpro_unic : any=[];
  // nameOfNames:any[]=['mani','hari','karthi'];
  // nameOfProjects:any[]=['pro1','pro2','pro3'];
  array:any[];
  sharedUsers :any;
  afterButtonClickCreateUserValidation:any;
  selectedAllProjects:any;
  
  users:any=[];
  modalReference: any;

  userDetails: any = [];
  CurrSelectedProjects: any = [];
  // var input_values={
  //   email:this.inviteUserDetails.value.email,
  //   username:this.inviteUserDetails.value.userName,
  //   lastname:this.inviteUserDetails.value.lastname,
  //   userMobile:this.inviteUserDetails.value.userMobile,
  //   selectedProjects:this.inviteUserDetails.value.selected_projects
  // }
  email:boolean=false;
  userName:boolean=false;
  lastname:boolean=false;
  userMobile:boolean=false;
  selected_projects:boolean=false;
  alreadyUser:boolean=false;
  sharedUsersVals: boolean=false;

  constructor(
    private modalService: NgbModal,
    private accountService: AccountService,
    private formBuilder: FormBuilder,
    private projectService: ProjectService,
  ) { }

  ngOnInit(): void {
    // this.inviteUserDetails = new FormGroup
    this.inviteUserDetails = new FormGroup({
      email: new FormControl('', [Validators.required]),
      userName: new FormControl('', [Validators.required]),
      lastname: new FormControl('', [Validators.required]),
      userMobile: new FormControl('', [Validators.required]),
      selected_projects: new FormControl('', [Validators.required])

    });
    
    let UserData = localStorage.getItem('user');
    this.userDetails = JSON.parse(UserData);
    
    
    this.getAllProjects();
    this.getAllMyProjectUsers();
    this.getMyProjectsThisUser();
    
        this.accessProjects=new FormGroup({
          selectAccessProjects : new FormControl([])
        })
  }
    
  

  // GET ALL PROJECTS
  getAllProjects() {
    
    this.projectService.getMyProjects()
    .subscribe(
      data => {
        if(data.success == true) {
          this.projects = data.response;
         
        }
        console.log("Printing User Projects: ", this.projects);
      }
    );
  }
  // GET ALL PROJECTS [FOR THIS USER]
  getMyProjectsThisUser(){
    this.projectService.getMyProjectsThisUser()
    .subscribe(
      data => {
        // console.log("this is add user reference",data.response)
        this.currentUserProjects= data.response;
      }
    )
  }
//GET PROJECT ACCES USERS
getAllMyProjectUsers() {
        this.projectService.getMyProjectUsers(this.userDetails.id)
        .subscribe(
          data => {
            this.sharedUsers = data.response;     
            // console.log("Printing User sharedUsers: ", this.sharedUsers.invited_users);
            if(this.sharedUsers.invited_users.length != 0){
              this.sharedUsersVals=true;
              this.getAllMyProjectUsersOnly =  this.sharedUsers.invited_users
            }
            return false
            this.sharedUsers.invited_users.forEach(
               (currentValue, userIndx) => {
                    this.projectService.getAllMyProjectUsersActive(currentValue.email)
                    .subscribe(
                          data =>{
                            if(data.success){
                              var setOfUserData = {
                                user_details: data.response,
                                selcted_projects:currentValue,
                              }
                              this.getAllMyProjectUsersOnly.push(setOfUserData);
                            }
                          }
                          );
                        }
                        );
                        
              
          //  console.log("Printing Selected Projects: ", this.getAllMyProjectUsersOnly);
          }
        
      );
}
  // OPEN USER MODAL POPUP
  openUserModal(TemplateName) {
    const modelReferenceInvitePopup = this.modalService.open(InviteUserPopupComponent,{
        ariaLabelledBy: "modal-basic-title",
        windowClass:'popup',
        // backdrop:'static',
        size: "md",
        // keyboard:false
      })
      modelReferenceInvitePopup.componentInstance.currentUserProjects = this.currentUserProjects;
      modelReferenceInvitePopup.componentInstance.sharedUsers = this.sharedUsers;

    return false;

    this.modalReference = this.modalService.open(TemplateName);
    
  }
  // click(){
  //   console.log("this is access projects from invite user",this.accessProjects.value.selectAccessProjects)
  // }

  openPopup(TemplateName,projectList) {
   this.modalReference=this.modalService.open(TemplateName);
    this.projectService.getMyProjectsThisUser()
    .subscribe(
              data => {
               
                this.curselectpro_unic=[];
                projectList.forEach( (value1) => {
                  data.response.forEach( (value2) => {
                      if(value1==value2._id){
                        value2.isSelected = true;
                      }
                  });
                });
                this.curselectpro_unic.push(data.response);
                this.curselectpro_unic=data.response;
      }
    )
  }
  // CREATE NEW USER
  createUser() {
        if(this.inviteUserDetails.valid)
        {   
          this.email=false;
          this.userName=false;
          this.lastname=false;
          this.userMobile=false;
          this.selected_projects=false;

            var input_values={
              email:this.inviteUserDetails.value.email,
              username:this.inviteUserDetails.value.userName,
              lastname:this.inviteUserDetails.value.lastname,
              userMobile:this.inviteUserDetails.value.userMobile,
              selectedProjects:this.inviteUserDetails.value.selected_projects
            }
            // console.log("this is form value",input_values)
            var savedDetails = {
            
              userName:this.inviteUserDetails.value.userName,
            
              email: this.inviteUserDetails.value.email,
            
              project_list:this.inviteUserDetails.value.selected_projects

            }
            // console.log("manida",savedDetails);
            
            var requestDetails={
              first_name:this.inviteUserDetails.value.userName,
              last_name:this.inviteUserDetails.value.lastname,
              email:this.inviteUserDetails.value.email,
              mobile:this.inviteUserDetails.value.userMobile
            }
              // return false;
            // this.projectService.InvitingNewUser(this.userDetails.id,input_values,savedDetails,requestDetails)
            // .subscribe(
            //     response => {
            //         // console.log(response.response);
            //         this.modalReference.close("add");
            //     },
            //     error => {
            //       // console.log("Error: from hari works ", error);
            //     }); 
        }else{
          this.afterButtonClickCreateUserValidation=true;
          if(this.inviteUserDetails.value.email==''){
            this.email=true;
          }
          if(this.inviteUserDetails.value.userName==''){
            this.userName=true;
          }
          if(this.inviteUserDetails.value.lastname==''){
            this.lastname=true;
          }
          if(this.inviteUserDetails.value.userMobile==''){
            this.userMobile=true;
          }
          if(this.inviteUserDetails.value.selected_projects==''){
            this.selected_projects=true;
          }
        }


  }
getvalues(){
  let alreadyUser=false;
  this.getAllMyProjectUsersOnly.forEach(element => {
    if(element.user_details.email == this.inviteUserDetails.value.email){
         alreadyUser=true;
         this.alreadyUser=true;
        
    }
  });
  if(alreadyUser){
    // console.log("this is inside a set value 1")
    this.inviteUserDetails.setValue({
      userName:'',
      userMobile:'',
      lastname:'',
      email:this.inviteUserDetails.value.email,
      selected_projects:''
    })
  }
  
  
  if(!alreadyUser){
    // console.log("this is inside a set value 2")
    this.projectService.getThisUser(this.inviteUserDetails.value.email)
    .subscribe(
        responseData => {
              if(responseData)
            {
              // console.log("first_name",responseData.response);
              this.inviteUserDetails.setValue({
                userName:responseData.response.first_name,
                userMobile:responseData.response.mobile,
                lastname:responseData.response.last_name,
                email:responseData.response.email,
                selected_projects:''

              })
            
            }
            this.alreadyUser=false;
        },
        error => {
            // console.log("this is blur error",error)
              this.inviteUserDetails.setValue({
                userName:'',
                userMobile:'',
                lastname:'',
                email:this.inviteUserDetails.value.email,
                selected_projects:''

              })
              this.alreadyUser=false;

        }); 
  }
}

  usernameChanged(evenet){
    if(this.afterButtonClickCreateUserValidation){
      if(evenet != ''){ 
        this.userName=false;
      }else{
        this.userName=true;
      }
    }
  }    
                                                       
  lastnameChanged(evenet){
    if(this.afterButtonClickCreateUserValidation){ 
      if(evenet != ''){ 
        this.lastname=false;
      }else{
        this.lastname=true;
      }
    }
  }

  userMobileChanged(evenet){
    if(this.afterButtonClickCreateUserValidation){
      if(evenet != ''){
        this.userMobile=false;
      }else{
        this.userMobile=true;
      }
    }
  }

  selected_projectsChanged(evenet){
    console.log("Printine")
    if(this.afterButtonClickCreateUserValidation){
      if(evenet != ''){
        this.selected_projects=false;
      }else{
        this.selected_projects=true;
      }
    }
  }
  selectAllOption(selectallproject){
    if(selectallproject){
      // console.log("this is checked from all acces projects true");
      this.selectedAllProjects=true;
    }else{
    // console.log("this is checked from all acces projects false");
    this.selectedAllProjects=false;
    }
  }

  editProjects(userId, userEmail, sharedProjectEmail ){
    // alert(userId)
    const modelReferenceEditPopup = this.modalService.open(InviteUserPopupComponent,{
      ariaLabelledBy: "modal-basic-title",
      windowClass:'popup',
      // backdrop:'static',
      size: "md",
      // keyboard:false
    })
    modelReferenceEditPopup.componentInstance.currentUserProjects = this.currentUserProjects;
    modelReferenceEditPopup.componentInstance.sharedUsers = this.sharedUsers;
    modelReferenceEditPopup.componentInstance.editEmail = userEmail;
    modelReferenceEditPopup.componentInstance.sharedProjectEmail = sharedProjectEmail;
  }

}
