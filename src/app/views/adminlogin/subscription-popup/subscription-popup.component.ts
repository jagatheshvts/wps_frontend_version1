import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '@app/shared/services/auth.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-subscription-popup',
  templateUrl: './subscription-popup.component.html',
  styleUrls: ['./subscription-popup.component.scss']
})
export class SubscriptionPopupComponent implements OnInit {
  @Input() userId: any
  @Input() SubscriptionValidDate: any
  subscriptionAdd : FormGroup
  constructor(
    private modalActive : NgbActiveModal,
    private builder : FormBuilder,
    private authService : AuthService,
    private sweetPopup : ToastrService
  ) { }

  ngOnInit(): void {
    this.subscriptionAdd = this.builder.group({
      subscription : ['',[Validators.required]]

    })
  }

  close_popup(){
    this.modalActive.close(false);
  }
  subscriptionSelected = false;
  onSubmit(){
    if(this.subscriptionAdd.invalid ){
      this.subscriptionSelected = true;
      return;
    }

    var subscriptionDate = new Date(this.SubscriptionValidDate) ;
    console.log("testing",this.SubscriptionValidDate)

    if(this.subscriptionAdd.value.subscription =='oneMonth'){
       subscriptionDate.setMonth(subscriptionDate.getMonth() + 1)
    }
    else if(this.subscriptionAdd.value.subscription == 'threeMonths'){
       subscriptionDate.setMonth(subscriptionDate.getMonth() + 3)
      }
    else if(this.subscriptionAdd.value.subscription == 'sixMonths'){
       subscriptionDate.setMonth(subscriptionDate.getMonth() + 6)
      }
    else if(this.subscriptionAdd.value.subscription == 'oneYear'){  
      // alert(1)
      subscriptionDate.setFullYear(subscriptionDate.getFullYear() + 1)
    }

    this.authService.addSubscriptionAdmin(this.userId,subscriptionDate)
        .subscribe(data =>{
          console.log("Printing data",data)
          this.modalActive.close();
          this.sweetPopup.success("Success",'Subscription extended successfully!',{timeOut : 1000, closeButton: true, progressBar: true})
        })
  }

  radioGroup(){

    this.subscriptionSelected = false;
    // alert()
  }

}
