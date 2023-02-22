import { Component, OnInit } from '@angular/core';
import { NavigationService } from '@app/shared/services/navigation.service';
import { ProjectService } from '@app/shared/services/project.service';
import { MatTableDataSource } from '@angular/material/table';
import { AuthService } from '@app/shared/services/auth.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { SubscriptionPopupComponent } from './subscription-popup/subscription-popup.component';
import { ToastrService } from 'ngx-toastr';
import { EmailregisterComponent } from './emailregister/emailregister.component';
import { PopuptemplatesComponent } from './popuptemplates/popuptemplates.component';
// import { Ng2SearchPipeModule } from 'ng2-search-filter';
@Component({
  selector: 'app-adminlogin',
  templateUrl: './adminlogin.component.html',
  styleUrls: ['./adminlogin.component.scss']
})
export class AdminloginComponent implements OnInit {
  userDetails: any;
  searchtext:any;

  

 

  constructor(
    private navigationservice:NavigationService,
    private projectservice:ProjectService,
    private authService : AuthService,
    private modal : NgbModal,
    private sweetPopup : ToastrService
  ) { }

  
  displayedColumns: string[] = ['Email', 'Name', 'Mobile', 'Status','ResetLink'];
  dataSource :  MatTableDataSource<any>;

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.userDetails.filter = filterValue.trim().toLowerCase();
    console.log("printing value",filterValue)
    console.log("printing value",this.userDetails.filter)
  }


  ngOnInit(): void {
    console.log("this is login data");
    this.navigationservice.publishNavigationChange(null,null);
    this.getAllUsersFromAdminLogin();

    console.log("this is data of userdetails",this.userDetails)

  }

  getAllUsersFromAdminLogin(){
    this.projectservice.getAllUsersFromAdminLogin()
    .subscribe(
      data =>{
        console.log("this is get all users",data.response)
        this.userDetails=data.response
        this.dataSource = new MatTableDataSource(this.userDetails)
        
        
      }
    )
  }
  moduleInnerLoading = false;
  sendLink(user){
    this.moduleInnerLoading = true
    this.authService.sendResetLinkViaAdmin(user)
    .subscribe(data =>{
          console.log("printing enterd data",data)
          this.moduleInnerLoading = false;
          // this.sweetPopup.success()
          this.sweetPopup.success("Success",'Reset link send successfully!',{timeOut : 1000, closeButton: true, progressBar: true})
    },
    err => {
      console.log("printing err",err)

    })
  }
  sendOtp(user){
    
    // alert(userEmail)
  }
  addSubscription(userId,SubscriptionValidDate) {
    console.log('validate date',SubscriptionValidDate)
    const modalPopuoOne = this.modal.open(SubscriptionPopupComponent,{
      ariaLabelledBy: "modal-basic-title",
      size: "md",
    })
    modalPopuoOne.componentInstance.userId = userId;
    modalPopuoOne.componentInstance.SubscriptionValidDate = SubscriptionValidDate;
    return false;
    

  }

  popuptemplate(){
    this.modal.open(PopuptemplatesComponent,{
      ariaLabelledBy:"modal-basic-title",
      size: "lg",
   
    })
   

  }


}
