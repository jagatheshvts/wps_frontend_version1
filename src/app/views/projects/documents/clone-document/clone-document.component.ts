import { Component, OnInit, Input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ProjectService } from '@app/shared/services/project.service';
import { ToastrService } from 'ngx-toastr';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-clone-document',
  templateUrl: './clone-document.component.html',
  styleUrls: ['./clone-document.component.scss']
})
export class CloneDocumentComponent implements OnInit {

  constructor(
    private datePipe: DatePipe,
    private modalService: NgbActiveModal,
    private projectService: ProjectService, 
    private toastr: ToastrService,
  ) { }

  @Input() projectId: any;
  @Input() documentId: any;
  @Input() userId: any;

  scenesObject: any = [];
  selectAppearence :FormGroup
  ngOnInit(): void {
    this.selectAppearence = new FormGroup({
      selected_selectAppearence : new FormControl ('',Validators.required) 
    })
  }
  toppingList = ['Shotlist','Breakdown','Schooting Schedule']
  // CLONE DOCUMENT
  moduleInnerLoading:boolean=false;
  cloneDocument(cloneType) {

  // this.moduleInnerLoading = true;
  // return false;
    var date = new Date();
    let createdDate = this.datePipe.transform(date, "yyyy-MM-dd");
    console.log("selected Drop Dowm",this.selectAppearence.value.selected_selectAppearence);
    var values=this.selectAppearence.value.selected_selectAppearence.includes('Shotlist')
    console.log("array values inside a loop",values)
    // return false;
    if(cloneType == 'script_only') {
      this.projectService.cloneDocumentOnly(this.projectId, this.documentId, this.userId, cloneType).subscribe((responseData) => {
        // this.moduleInnerLoading = true;
        // console.log("Printing Document Response Data: ", responseData.documentResult.scenesList);
        const ClonnedDocId = responseData.documentResult._id;
        this.scenesObject = responseData.documentResult.scenesList;
        console.log('Printing Cloned data ',ClonnedDocId);
        console.log('Printing Cloned data ',responseData);
        // return false;
        // console.log("Printing Return Scene Object: ", this.scenesObject);
          // COPY ONLY DOCUMENT
          this.scenesObject.forEach((SceneData,ScIndx) => {
            this.scenesObject[ScIndx]['elements'] = [];
            SceneData.scene_body.forEach((SluglineData,SlIndx) => {
              // CLEARING ALL BREAK DOWN ELEMENTS
              this.scenesObject[ScIndx]['scene_body'][SlIndx]['slugline_elements'] = [];
              this.scenesObject[ScIndx]['scene_body'][SlIndx]['slugline_elements_data'] = [];
              this.scenesObject[ScIndx]['scene_body'][SlIndx]['slugline_elements_disp'] = [];
              this.scenesObject[ScIndx]['scene_body'][SlIndx]['slugline_breakdown_htmlcontent'] = SluglineData.slugline_htmlcontent;
              this.scenesObject[ScIndx]['scene_body'][SlIndx]['slugline_shotdivisions_htmlcontent'] = SluglineData.slugline_htmlcontent; 
            });
          });

          this.projectService.updateScripts(this.projectId, ClonnedDocId, this.scenesObject)
          .subscribe(
            data => {
              if (data.success == true) {
                this.toastr.success("Document Cloned Successfully!", 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
                const passData = 1;
                // this.moduleInnerLoading = false;
                this.modalService.close(passData);
              }
            }
          );

        });
      }
     else if(cloneType == 'includes_breakdowns') {
       if(this.selectAppearence.valid){
        //  this.moduleInnerLoading = true;
        this.projectService.cloneDocumentOnly(this.projectId, this.documentId, this.userId, cloneType).subscribe((responseData) => {
          // this.moduleInnerLoading = true;
          // console.log("Printing Document Response Data: ", responseData.documentResult.scenesList);
          const ClonnedDocId = responseData.documentResult._id;
          this.scenesObject = responseData.documentResult.scenesList;
          console.log('Printing Cloned data ',ClonnedDocId);
          console.log('Printing Cloned data ',responseData);
          // return false;
          // console.log("Printing Return Scene Object: ", this.scenesObject);
            // COPY DOCUMENT, BREAKDOWN, SHOTLIST, SHOOTING SCHEDULE, CALL SHEET
          var values=this.selectAppearence.value.selected_selectAppearence.includes('Shotlist')
          console.log("array values inside a loop",values)
            // return false;

              this.scenesObject.forEach((SceneData,ScIndx) => {
                this.scenesObject[ScIndx]['elements'] = [];
                SceneData.scene_body.forEach((SluglineData,SlIndx) => {
                  // CLEARING ALL BREAK DOWN ELEMENTS
                  this.scenesObject[ScIndx]['scene_body'][SlIndx]['slugline_elements'] = [];
                  this.scenesObject[ScIndx]['scene_body'][SlIndx]['slugline_elements_data'] = [];
                  this.scenesObject[ScIndx]['scene_body'][SlIndx]['slugline_elements_disp'] = [];
                  this.scenesObject[ScIndx]['scene_body'][SlIndx]['slugline_breakdown_htmlcontent'] = SluglineData.slugline_htmlcontent;
                  this.scenesObject[ScIndx]['scene_body'][SlIndx]['slugline_shotdivisions_htmlcontent'] = SluglineData.slugline_htmlcontent; 
                });
              });

              var values=this.selectAppearence.value.selected_selectAppearence.includes('Breakdown')
              
              // if(values == false){
              //   this.projectService.updateScripts(this.projectId, ClonnedDocId, this.scenesObject)
              //   .subscribe(
              //     data => {
              //       if (data.success == true) {
              //         this.toastr.success("Document Cloned Successfully!", 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
              //         const passData = 1;
              //         this.modalService.close(passData);
              //       }
              //     }
              //   );
              // }


              this.projectService.cloneShootingSchedule(this.projectId, this.documentId, this.userId, ClonnedDocId,this.selectAppearence.value.selected_selectAppearence,this.scenesObject)
              .subscribe(
                data => {
                  if (data.success == true) {
                    this.toastr.success("Document Cloned Successfully!", 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
                    const passData = 1;
                    // this.moduleInnerLoading = false;
                    this.modalService.close(passData);
                  }
                }
              );
            });
      }
    }
  }

  // CLOSE POPUP
  closePopup() {
    this.modalService.close();
  }
}
