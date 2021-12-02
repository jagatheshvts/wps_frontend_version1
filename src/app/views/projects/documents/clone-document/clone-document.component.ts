import { Component, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-clone-document',
  templateUrl: './clone-document.component.html',
  styleUrls: ['./clone-document.component.scss']
})
export class CloneDocumentComponent implements OnInit {

  constructor(
    private modalService: NgbActiveModal,
  ) { }

  ngOnInit(): void {
  }

  // CLOSE POPUP
  closePopup() {
    this.modalService.close();
  }
}
