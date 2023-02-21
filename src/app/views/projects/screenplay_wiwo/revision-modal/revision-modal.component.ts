import { Component, OnInit, Input, ViewChild } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import { ProjectService } from '@app/shared/services/project.service';
import { AuthService } from '@app/shared//services/auth.service';
import { StoryeditorComponent } from '../storyeditor.component';

@Component({
  selector: 'app-revision-modal',
  templateUrl: './revision-modal.component.html',
  styleUrls: ['./revision-modal.component.scss']
})
export class RevisionModalComponent implements OnInit {
  @ViewChild(StoryeditorComponent, { static: false }) editorComponentInstance: StoryeditorComponent;

  submitted = false;
  dialogueid: any;
  loading = false;
  moduleInnerLoading: boolean = false;
  dbRevisionObject = {};

  businessId: string;
  documentId: string;
  productId: string;
  projectId: string;
  sluglineId: string;
  divId: string;
  revisiondata: any;
  sluglineDivList: [{}];
  revisionContent = [];
  currentElementHTML: string;
  selectedRevisionId: string;
  oldSelectedContent : any;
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

  @Input() cursorSelection: any;

  ngOnInit(): void {
    console.log("Printing Div Ids",this.divId)
    const user = this.authService.userValue;
    let businessId = user.id ;
    this.businessId = businessId;
    this.fetchRevision();
  }
    
  updateText() {
    this.submitted = true;
    //No need to assign revision id - to insert/update in revision table
    this.sluglineDivList = [
      {
        "div_id": this.divId,
        "type": "action",
        "lang": "en",
        "charset": "utf8",
        "dir": "ltr",
        "omitted": false,
        "locked": false,
        "content": {
            "en": this.selectedcontent
        }
      }
    ];

    console.log("Updated Revision ID: ", this.selectedRevision_id);    
    if(this.selectedRevision_id!=undefined)  {
      //if revision id exists, update in DB & editor
      console.log("update Revision text:", this.selectedcontent);        
        this.projectService.updateRevisionByDiv(this.sluglineId, this.sluglineDivList, this.selectedRevision_id)
        .subscribe(
            data => {
                console.log(data);
                if(data.success == true) {
                    this.toastr.success("Revision Updated", 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
                    var returnObject = {"selectedContent": this.selectedcontent, "selectedRevisionId": this.selectedRevision_id, "sluglineId": this.sluglineId, "divId": this.divId, "action": "updateRevision"};
                    // this.editorComponentInstance.editorInstance.quillEditor.setSelection(100);
                    // document.querySelector('#'+this.divId).scrollIntoView();
                    // this.activeModal.close(returnObject);
                    this.activeModal.close(returnObject);
                }
                this.loading = false;
            },
            error => {
                this.loading = false;
            });
    } else {
      //update in editor only
      this.toastr.success("Revision Updated", 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
      var returnObject = {"selectedContent": this.selectedcontent, "selectedRevisionId": "", "sluglineId": this.sluglineId, "divId": this.divId, "action": "updateText"};
      this.activeModal.close(returnObject);
    }
    

    //need to ask vimal sir, regarding to update content in revision collections
  }

  updateRevision() {

    this.submitted = true;
    //No need to assign revision id - to insert/update in revision table
    this.sluglineDivList = [
      {
        "div_id": this.divId,
        "type": "action",
        "lang": "en",
        "charset": "utf8",
        "dir": "ltr",
        "omitted": false,
        "locked": false,
        "content": {
            "en": this.selectedcontent
        }
      }
    ];
    console.log("Prinitng revition content Details",this.revisionContent);
    console.log("Printing text",this.selectedcontent);
    console.log("Printing inside a looping",this.oldSelectedContent);
    // return false;
    if(this.revisionContent.length > 0) {
      if(this.revisionContent[this.selectedindex].revisionContent == this.selectedcontent){
        //If user selecting content from revision list, update revision id in screenplay collection and update content in editor
        console.log("Updated Revision ID: ", this.selectedRevision_id);     
        this.toastr.success("Revision Updated", 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
        var returnObject = {"selectedContent": this.selectedcontent, "selectedRevisionId": this.selectedRevision_id, "sluglineId": this.sluglineId, "divId": this.divId, "action": "updateRevision"};
        this.activeModal.close(returnObject);
        //this.sluglineDivList[0]["revision"] = this.selectedRevision_id;
        //console.log(this.sluglineDivList);
      }
      else if(this.revisionContent[this.selectedindex].revisionContent != this.selectedcontent) {
          //If user changed content after selecting from revision list, insert content as new and update new revision id in screenplay collection and update content in editor
          console.log("Insert Revision Content:", this.selectedcontent);        
          this.projectService.saveRevision(this.projectId, this.documentId, this.sluglineId, this.divId, this.sluglineDivList)
          .subscribe(
              data => {
                  console.log(data);
                  if(data.success == true) {
                      this.toastr.success("Revision Added", 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
                      var returnObject = {"selectedContent": this.selectedcontent, "selectedRevisionId": data.revisionId, "sluglineId": this.sluglineId, "divId": this.divId, "action": "updateRevision"};
                      this.activeModal.close(returnObject);
                  }
                  this.loading = false;
              },
              error => {
                  this.loading = false;
              });
      }
    } else {
      //No revision list, insert content as new and update new revision id in screenplay collection and update content in editor
      console.log("New Insert Revision Content:",this.selectedcontent);      
      console.log("New Insert Second Data",this.sluglineDivList);      
      if(this.oldSelectedContent != this.selectedcontent){
        var sluglineDivList1 = 
          {
            "div_id": this.divId,
            "type": "action",
            "lang": "en",
            "charset": "utf8",
            "dir": "ltr",
            "omitted": false,
            "locked": false,
            "content": {
                "en": this.oldSelectedContent
            }
          }
        
        this.sluglineDivList.push(sluglineDivList1)
      }
      console.log("Printig Old Data",this.sluglineDivList)
      // return false;  
          this.projectService.saveRevision(this.projectId, this.documentId, this.sluglineId, this.divId, this.sluglineDivList)
          .subscribe(
              data => {
                  console.log(data);
                  if(data.success == true) {
                      this.toastr.success("Revision Added", 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
                      var returnObject = {"selectedContent": this.selectedcontent, "selectedRevisionId": data.revisionId, "sluglineId": this.sluglineId, "divId": this.divId, "action": "updateRevision"};
                      this.activeModal.close(returnObject);
                  }
                  this.loading = false;
              },
              error => {
                  this.loading = false;
              });
    }
}

fetchRevision() {
  
    /*this.businessId = "5f685db7ef722d1e4cea86a0";
    this.documentId = "5f840571abc8312eed2112f6";
    this.productId = "5f840530abc8312eed2112f5";
    this.slugline_id = "0efe13d1-2fb0-4135-96c1-986b05055174";
    this.div_id = "5e23d269-b64e-48e9-9952-c93e0ec6c698";*/

    this.moduleInnerLoading = true;
    // const user = this.authService.userValue;
    // let businessId = user.id;
    console.log("Printing div Id",this.divId);
    console.log("Slugline Id",this.sluglineId);
    console.log("Project Id",this.projectId);
    this.projectService.fetchRevision(this.projectId, this.documentId, this.sluglineId, this.divId)
    .subscribe(
      data => {
        console.log("Prinitng data via",data);
        if(data.success == true) {
          let count = data.revisionListByDiv.length;
          if(count > 0) {
            for (let index = 0; index < data.revisionListByDiv.length; index++) {

              let dbRevisionObject = data.revisionListByDiv[index];
              let sluglineDivList;
              try {
                sluglineDivList = JSON.parse(dbRevisionObject.sluglineDivList);
              } catch (e) {
                sluglineDivList = dbRevisionObject.sluglineDivList;      
              }
              this.dbRevisionObject = dbRevisionObject;
              //console.log(sluglineDivList);
              this.revisiondata = "";
              for (let [key, revisionObject] of Object.entries(sluglineDivList)) {
                //console.log(revisionObject);
                if(revisionObject['content']['en']!=undefined) {
                    this.revisiondata = revisionObject['content']['en'];
                    var checked = false;
                    console.log(this.selectedRevisionId);
                    console.log(dbRevisionObject._id);
                    if(this.selectedRevisionId == dbRevisionObject._id) {
                      this.selectedRevision_id = this.selectedRevisionId;
                      checked = true;
                      this.selectedcontent = revisionObject['content']['en'];
                      this.oldSelectedContent = revisionObject['content']['en'];
                      this.selectedindex = index;
                    }
                    this.revisionContent.push (
                      {
                        revisionContent: this.revisiondata,
                        check: checked,
                        revision_id: dbRevisionObject._id
                      });
                    //console.log(this.revisionContent);
                  }
                }
                
              }

            } else {
              this.selectedcontent = this.currentElementHTML;
              this.oldSelectedContent = this.currentElementHTML
            }
        }

        this.loading = true;
        this.moduleInnerLoading = false;
      }
    );
  }

  closeRevision() {
    this.activeModal.dismiss();
  }

  clearText() {
    this.selectedcontent = "";
  }
}
