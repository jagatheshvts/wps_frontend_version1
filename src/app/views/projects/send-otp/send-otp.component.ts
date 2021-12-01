import { Component, OnInit, Input } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-send-otp',
  templateUrl: './send-otp.component.html',
  styleUrls: ['./send-otp.component.scss']
})
export class SendOtpComponent implements OnInit {

  @Input() titleTxt: any;
  @Input() displayTxt: any;

  constructor(
    private modalService: NgbActiveModal, 
  ) { }

  ngOnInit(): void {
  }

  // SUBMIT POPUP
  submitPopup(){
    var passData = {
      SubmitStatus: true
    };
    this.modalService.close(passData);
  }

  // CLOSE POPUP
  closePopup() {
    this.modalService.close();
  }

}
