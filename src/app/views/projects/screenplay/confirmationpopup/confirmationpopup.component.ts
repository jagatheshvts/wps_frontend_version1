import { Component, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-confirmationpopup',
  templateUrl: './confirmationpopup.component.html',
  styleUrls: ['./confirmationpopup.component.scss']
})
export class ConfirmationpopupComponent implements OnInit {

  constructor(
    private modal : NgbActiveModal
  ) { }

  ngOnInit(): void {
  }
  // declineDelete(){
  //   this.modal.close(false);
  // }
  deleteCharacter(type){
    this.modal.close(type);

  }
}
