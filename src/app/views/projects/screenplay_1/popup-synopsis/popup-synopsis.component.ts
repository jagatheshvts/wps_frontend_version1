import { Component, OnInit } from '@angular/core';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-popup-synopsis',
  templateUrl: './popup-synopsis.component.html',
  styleUrls: ['./popup-synopsis.component.scss']
})
export class PopupSynopsisComponent implements OnInit {

  constructor(
    private modelservice:NgbActiveModal
  ) { }

  ngOnInit(): void {
  }
  close(){
    this.modelservice.close();
  }
}
