import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProjectService } from '@app/shared/services/project.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { environment } from '@environments/environment';
import { connectableObservableDescriptor } from 'rxjs/internal/observable/ConnectableObservable';
@Component({
  selector: 'app-subscription-popup',
  templateUrl: './subscription-popup.component.html',
  styleUrls: ['./subscription-popup.component.scss']
})
export class SubscriptionPopupComponent implements OnInit {
  @Input() subscriptionUserData : any ;
  userDetails : any;
  constructor(
    private modal : NgbActiveModal,
    private projectService : ProjectService
  ) { }

  ngOnInit(): void {
    this.userDetails = JSON.parse(localStorage.getItem("user"));
    this.getPriceDetails();
  }
  close_popup(){

    this.modal.close(true);
    
  }

  subscriptionCardDetails : any;
  getPriceDetails(){
    this.projectService.getPriceDetails().subscribe(data =>{
      console.log("Printing details data",data)
      this.subscriptionCardDetails = data.responce.subscription_pricing_details;
      this.subscriptionCardDetails.splice(2,1);
      this.subscriptionCardDetails.splice(2,1);
      // this.subscriptionCardDetails.splice(0,1);
    })
  }
  paymentMethod(subscriptionType){
    // var productType = environment.stripeproducts.find(x => x.value === subscriptionType);
    // console.log("Printing productype",productType)
    // // return
    // this.projectService.createSubscription(this.userDetails.stripe_customer_id, productType.productId)
    // .subscribe( data =>{
    //   console.log("Priting responce", data)
    // },
    // err =>{
    //   console.log("Printing err => ", err)
    // });
    
  }

  upgrade(){
    this.projectService.upgrade().subscribe(data =>{
      console.log("Printing data final output",data)
    })
  }
}
