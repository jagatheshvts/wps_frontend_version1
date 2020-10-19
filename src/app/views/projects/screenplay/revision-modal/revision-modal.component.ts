import { Component, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-revision-modal',
  templateUrl: './revision-modal.component.html',
  styleUrls: ['./revision-modal.component.scss']
})
export class RevisionModalComponent implements OnInit {

  submitted = false;
  dialogueid: any;

  revisionlist = [

    { revision: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit', check : 'false' },
    { revision: 'Libero quis beatae officia saepe perferendis voluptatum minima eveniet', check : 'false'},
    { revision: 'voluptates dolorum, temporibus nisi maxime nesciunt totam', check : 'false'},
    { revision: 'repudiandae commodi sequi dolor quibusdam sunt.', check : 'false'},
    { revision: 'Content going to be Revise-2..!!', check : 'false'},
    { revision: 'Content going to be Revise-1..!!', check : 'false'}
];

  selectedindex = 0;
  selectedcontent = this.revisionlist[this.selectedindex].revision;

  enableDisableRule(event,index) {
    this.selectedindex = index;
    this.selectedcontent  = this.revisionlist[index].revision; 
    var revisioncheck = this.revisionlist[index].check;
    // console.log(revisioncheck);

    if( revisioncheck == "true"){
        this.revisionlist[index].check = 'false';
    }
    else {
        this.revisionlist[index].check = 'true';
    }

    // console.log(this.revisionlist[index].check);

}

  constructor(
    private activeModal: NgbActiveModal,
    private toastr: ToastrService,
  ) { }

  ngOnInit(): void {
    console.log(this.dialogueid)
  }


  close(){

    this.submitted = true;

    if(this.revisionlist[this.selectedindex].revision == this.selectedcontent){
      console.log("Updated Revision : ", this.selectedcontent);
      this.toastr.success("Revision Updated", 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
      this.activeModal.close("added");
    }
    else if(this.revisionlist[this.selectedindex].revision != this.selectedcontent) {
        console.log("Insert Revision :", this.selectedcontent);
        this.toastr.success("Revision Added", 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
        this.activeModal.close("added");
    }

}

}
