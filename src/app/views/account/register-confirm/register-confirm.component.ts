import { Component, Input, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-register-confirm',
  templateUrl: './register-confirm.component.html',
  styleUrls: ['./register-confirm.component.scss']
})
export class RegisterConfirmComponent implements OnInit {
  @Input() mailId : any;
  constructor(
    private model : NgbActiveModal
  ) { }

  ngOnInit(): void {
  }

  close_popup(){
    this.model.close(true);
  }
}
