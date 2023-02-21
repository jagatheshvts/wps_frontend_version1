import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-subscription-popup',
  templateUrl: './subscription-popup.component.html',
  styleUrls: ['./subscription-popup.component.scss']
})
export class SubscriptionPopupComponent implements OnInit {

  constructor(
    private modal : NgbActiveModal
  ) { }

  ngOnInit(): void {
  }
  close_popup(){

    this.modal.close(true);
    
  }

  paymentMethod(){
    
  }
}
