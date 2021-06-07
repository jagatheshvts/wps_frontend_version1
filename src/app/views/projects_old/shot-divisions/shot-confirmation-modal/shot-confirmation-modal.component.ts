import { Component, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-shot-confirmation-modal',
  templateUrl: './shot-confirmation-modal.component.html',
  styleUrls: ['./shot-confirmation-modal.component.scss']
})
export class ShotConfirmationModalComponent implements OnInit {

  constructor(
    private activeModal: NgbActiveModal,
    private toastr: ToastrService,
  ) { }

  closeResult = '';
  submitted = false;

  ngOnInit(): void {
  }

  close(mode) {
    this.submitted = true;// set false while you need open your model popup
    // do your more code
    if(mode == 'dismiss'){
    this.activeModal.close('close');
   }
   else if(mode == 'Delete'){
    this.toastr.success("Shot Deleted" ,'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
    this.activeModal.close("Delete");
   }
   return;
 }

}
