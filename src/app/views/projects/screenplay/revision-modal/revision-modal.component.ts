import { Component, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import { ProjectService } from '@app/shared/services/project.service';
import { AuthService } from '@app/shared//services/auth.service';

@Component({
  selector: 'app-revision-modal',
  templateUrl: './revision-modal.component.html',
  styleUrls: ['./revision-modal.component.scss']
})
export class RevisionModalComponent implements OnInit {

  submitted = false;
  dialogueid: any;
  loading = false;
  moduleInnerLoading: boolean = false;
  revisionListByDiv_id : string = "";
  dbRevisionObject = {};

  businessId: string;
  documentId: string;
  productId: string;
  slugline_id: string;
  div_id: string;
  revisiondata: any;
  sluglineDivList: [{}];
  revisionContent = [];

//   revisionlist = [

//     { revision: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit', check : 'false' },
//     { revision: 'Libero quis beatae officia saepe perferendis voluptatum minima eveniet', check : 'false'},
//     { revision: 'voluptates dolorum, temporibus nisi maxime nesciunt totam', check : 'false'},
//     { revision: 'repudiandae commodi sequi dolor quibusdam sunt.', check : 'false'},
//     { revision: 'Content going to be Revise-2..!!', check : 'false'},
//     { revision: 'Content going to be Revise-1..!!', check : 'false'}
// ];

  selectedindex = 0;
  selectedcontent = this.revisionContent[this.selectedindex];
  selectedRevision_id: string;

  enableDisableRule(event,index) {
    this.selectedindex = index;
    this.selectedRevision_id = this.revisionContent[index].revision_id;
    this.selectedcontent  = this.revisionContent[index].revisionContent; 
    var revisioncheck = this.revisionContent[index].check;
    // console.log(revisioncheck);

    if( revisioncheck == "true"){
        this.revisionContent[index].check = 'false';
    }
    else {
        this.revisionContent[index].check = 'true';
    }

    // console.log(this.revisionlist[index].check);

}

  constructor(
    private activeModal: NgbActiveModal,
    private toastr: ToastrService,
    private projectService: ProjectService,
    private authService: AuthService,
  ) { }

  ngOnInit(): void {
    console.log(this.dialogueid)
    this.fetchRevision();
  }

  close(){

    this.fetchRevision();

    this.businessId = "5f685db7ef722d1e4cea86a0";
    this.documentId = "5f840571abc8312eed2112f6";
    this.productId = "5f840530abc8312eed2112f5";
    this.slugline_id = "0efe13d1-2fb0-4135-96c1-986b05055174";
    this.div_id = "5e23d269-b64e-48e9-9952-c93e0ec6c698";
    
    this.submitted = true;

    this.sluglineDivList = [
      {
        "div_id": "5e23d269-b64e-48e9-9952-c93e0ec6c698",
        "type": "action",
        "lang": "en",
        "charset": "utf8",
        "dir": "ltr",
        "omitted": false,
        "locked": false,
        "revision": this.revisionListByDiv_id,
        "content": {
            "en": this.selectedcontent
        }
      }
  ];

    if(this.revisionContent[this.selectedindex].revisionContent == this.selectedcontent){
      console.log("Updated Revision : ", this.selectedcontent);     
      this.toastr.success("Revision Updated", 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
      this.activeModal.close("added");
      this.sluglineDivList[0]["revision"] = this.selectedRevision_id;
      console.log(this.sluglineDivList);
    }

    else if(this.revisionContent[this.selectedindex].revisionContent != this.selectedcontent) {
        console.log("Insert Revision :", this.selectedcontent);
        
        this.projectService.saveRevision(this.productId, this.documentId, this.businessId, this.slugline_id, this.div_id, this.sluglineDivList)
        .subscribe(
            data => {
                console.log(data);
                if(data.success == true) {
                    this.toastr.success("Revision Added", 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
                    this.activeModal.close("added");
                    //  if (this.sluglineDivList[0].hasOwnProperty("revision")) {
                    //   this.sluglineDivList[0]["revision"] = data.revisionId;
                    //   } else {
                    //   var tempObject = {"revision": data.revisionId};
                    //   this.sluglineDivList[0].push(tempObject);
                    //   }
                    this.sluglineDivList[0]["revision"] = data.revisionId;
                    console.log(this.sluglineDivList)
                }
                this.loading = false;
            },
            error => {
                this.loading = false;
            });
    }

}

fetchRevision() {
  
  this.businessId = "5f685db7ef722d1e4cea86a0";
  this.documentId = "5f840571abc8312eed2112f6";
  this.productId = "5f840530abc8312eed2112f5";
  this.slugline_id = "0efe13d1-2fb0-4135-96c1-986b05055174";
  this.div_id = "5e23d269-b64e-48e9-9952-c93e0ec6c698";

  this.moduleInnerLoading = true;
  // const user = this.authService.userValue;
  // let businessId = user.id;
  this.projectService.fetchRevision(this.productId, this.documentId, this.businessId, this.slugline_id, this.div_id)
  .subscribe(
    data => {
      console.log(data);
      if(data.success == true) {
        let count = data.revisionListByDiv.length;
        if(count > 0) {
          for (let index = 0; index < data.revisionListByDiv.length; index++) {

            let dbRevisionObject = data.revisionListByDiv[index];
            let sluglineDivList;
            this.revisionListByDiv_id = dbRevisionObject._id;//revisionByDiv - autoincrement id
            try {
              sluglineDivList = JSON.parse(dbRevisionObject.sluglineDivList);
            } catch (e) {
              sluglineDivList = dbRevisionObject.sluglineDivList;      
            }
            this.dbRevisionObject = dbRevisionObject;
            //console.log(sluglineDivList);
             this.revisiondata = "";
             for (let [key, revisionObject] of Object.entries(sluglineDivList)) {
              if(revisionObject['content']['en']!=undefined) {
                  this.revisiondata = revisionObject['content']['en'];
                  this.revisionContent.push (
                    {
                      revisionContent: this.revisiondata,
                      check: "false",
                      revision_id: this.revisionListByDiv_id
                    });
                  //console.log(this.revisionContent);
                }
              }
              this.selectedcontent = this.revisionContent[this.selectedindex].revisionContent;
            }

          }
      }

      this.loading = true;
      this.moduleInnerLoading = false;
    }
  );
}

}
