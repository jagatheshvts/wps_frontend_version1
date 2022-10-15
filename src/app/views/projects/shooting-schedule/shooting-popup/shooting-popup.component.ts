import { Component, OnInit, Input } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import { BreakdownService } from '@app/shared/services/breakdown.service';
import { AuthService } from '@app/shared/services/auth.service';
import { ShotDivisonService } from '@app/shared/services/shotdivision.service';

@Component({
  selector: 'app-shooting-popup',
  templateUrl: './shooting-popup.component.html',
  styleUrls: ['./shooting-popup.component.scss']
})
export class ShootingPopupComponent implements OnInit {

  submitted = false;
  selectedSceneId: any;
  selectedSluglineElements: any;
  selectedSlugline: any;
  selectedSceneDetails: any;
  selectedSceneList: any;
  sluglinesList: any;
  selectedSluglineIndex: number;
  moduleInnerLoading: boolean = false;
  project_id: string = "";
  document_id: string = "";
  document_name: string = "";
  allScenesList: any = [];
  listviewlines: any;

  getColor(sequence) {
    (2)
    switch (sequence) {
      case 'morning':
        return '#ffffffe0';
      case 'afternoon':
        return '#f7faff';
      case 'evening':
        return '#edf7ff';
      case 'night':
        return '#dfecf7';
      case 'midnight':
        return '#c9d2da';
    }
  }

  constructor(
    private activeModal: NgbActiveModal,
    private toastr: ToastrService,
    private BreakdownService: BreakdownService,
    private authService: AuthService,
    private ShotDivisonService: ShotDivisonService,
  ) { }
  
  @Input() scene_id: any;
  @Input() slugline_id: any;
  @Input() SLdata: any;
  
  breakdownElement = true;
  ngOnInit(): void {
    console.log('this.SLdata',this.SLdata.shootlocation);
    this.selectedSlugline = [];
    this.project_id = localStorage.getItem('projectId');
    this.document_id = localStorage.getItem('documentId');
    this.document_name = localStorage.getItem('documentName');

    this.GetBreakdownData();
    this.GetSceneInfo();

    setTimeout(() => {
    }, 500);
      // this.selectSlugLine(this.slugline_id);
    

    console.log('scene_id :',this.scene_id, 'slugline_id :', this.slugline_id)
  }

  close(mode) {
    this.submitted = true;// set false while you need open your model popup
    // do your more code
    if(mode == 'dismiss'){
    this.activeModal.close('close');
   }
   else if(mode == 'Save'){
    this.toastr.success("Location Added" ,'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
    this.activeModal.close("save");
   }
   return;
 }

 GetBreakdownData() {
  const user = this.authService.userValue;
  let businessId = user.id;
  // let businessId ='5f65f1dbd07bec2f09f10ac3';  
  console.log(businessId);
  //let businessId ='Test17Oct2020';
  //"5f70c1a22712e3252e8190be", "5f7acfd016b3442212751351"
  //this.BreakdownService.FetchSceneNameList("5f70c1a22712e3252e8190be", "5f90df22e208ec2826f14df0", businessId)
  this.BreakdownService.FetchSceneNameList(this.project_id, this.document_id)
    // this.BreakdownService.FetchSceneNameList("5f72d12c758caa01ed17a35e", "5f87eaf8ae92932dd807e7e7", businessId)
    .subscribe(
      data => {
        console.log('GetBreakdownData', data);
        if (data.success == true) {
          let count = data.scenesList.length;
          if (count > 0) {
            let dbScenesObject = data.scenesList[count - 1];
            var allScenesList;
            try {
              allScenesList = JSON.parse(dbScenesObject.scenesNameList);
            } catch (e) {
              allScenesList = dbScenesObject.scenesNameList;
            }

            for (let [key, sceneObject] of Object.entries(allScenesList)) {
              this.allScenesList.push({ value: sceneObject['sceneId'], viewValue: sceneObject['sceneName'] });
              if (!this.selectedSceneId) {
                this.selectedSceneId = sceneObject['sceneId'];
                setTimeout(() => {
                  
                  this.GetSceneInfo();
                }, 200);
              }
            }
          }

        }
      }
    );

}

 GetSceneInfo() {
  const user = this.authService.userValue;
  let scene_id = this.scene_id;
  // if (index != 0) {
  //   this.testindex = index;
  // }
  this.BreakdownService.FetchSceneInfobySceneId(this.project_id, this.document_id, scene_id)
    //this.BreakdownService.FetchSceletneInfobySceneId("5f70c1a22712e3252e8190be", "5f90df22e208ec2826f14df0", scene_id)
    .subscribe(
      data => {
        console.log('GetSceneInfo', data);
        if (data.success == true) {
          let count = data.scenesList.length;
          if (count > 0) {
            let dbScenesObject = data.scenesList[count - 1];
            this.selectedSceneDetails = dbScenesObject;
            this.selectedSceneList = dbScenesObject.scenesList;
            //console.log(this.selectedSceneDetails);
            this.sluglinesList = dbScenesObject.scenesList.scene_body;
            console.log("this is element reference inside a beach in that element",this.sluglinesList)
            console.log("this is element reference inside a beach in that element",this.slugline_id)
            // if (this.testindex) {
              //   this.selectedSluglineIndex = this.testindex;
              // }
              // else{
                // if()
                this.sluglinesList.forEach(element => {
                  if(element.slugline_id == this.slugline_id){
                    this.selectedSluglineElements = element.slugline_elements;//Assign first slugline
                    console.log("inside a beach",this.selectedSlugline)
                  }
                });
                // this.selectedSluglineIndex = 0;
                // } 
                console.log("this is element reference inside a beach in that element1",this.selectedSlugline)
            //console.log(this.selectedSlugline);
            //Removing Header div from html content   
            // this.selectedSluglineContent = this.removeHeaderDiv(this.selectedSlugline['slugline_breakdown_htmlcontent']);
            // //Removing Header div from html content
            // this.selectedSluglineContent = this.sanitized.bypassSecurityTrustHtml(this.selectedSluglineContent);
            // this.selectedSluglineBreakdownReset = this.selectedSlugline['breakdown_reset'];
            // this.selectedSluglineCharacters = this.selectedSlugline['slugline_characters'];
            // this.selectedSluglineElements = this.selectedSlugline['slugline_elements'];
            console.log("this is selected inidex 2.0",this.selectedSluglineElements)
            // this.selectedSceneBody = this.selectedSceneBody['slugline_body']
            // this.selectedSluglineBody = this.selectedSlugline['slugline_body']
            // this.lineno = [];  // emptying ines array
            // for (var k = 0; k < this.selectedSluglineBody.length; k++) {

            //   let Divid = this.selectedSluglineBody[k].div_id;
            //   this.lineno.push({ id: Divid, content: this.selectedSluglineBody[k].content.en });
            //   console.log(this.lineno[k])
            this.findShotDivision();
            }
            //  console.log(this.lineno)
            // this.getLinesCount();

          }

          this.moduleInnerLoading = false;
        }
    //   }
     );
}

public selectSlugLine(slugline_id: any) {
  //this.choosenSlugLine = slugline_id;
  console.log('inside a beach')
  var index = 0;
  for (let [key, slugline] of Object.entries(this.sluglinesList)) {
    if (slugline['slugline_id'] == this.slugline_id) {
      this.selectedSluglineIndex = index;
      this.selectedSlugline = slugline;
      console.log(this.selectedSlugline);
      //Removing Header div from html content
      // this.selectedSluglineContent = this.removeHeaderDiv(this.selectedSlugline['slugline_breakdown_htmlcontent']);
      // //Removing Header div from html content
      // console.log(this.selectedSluglineContent);
      // this.selectedSluglineContent = this.sanitized.bypassSecurityTrustHtml(this.selectedSluglineContent);
      // this.selectedSluglineBreakdownReset = this.selectedSlugline['breakdown_reset'];
      // this.selectedSluglineCharacters = this.selectedSlugline['slugline_characters'];
      this.selectedSluglineElements = this.selectedSlugline['slugline_elements'];
      console.log("this is finial definition",this.selectedSluglineElements)
      this.moduleInnerLoading = false;
      //this.enableClickForTaggedElements();
    }
    index++;
  };
  // this.selectedSluglineBody = this.selectedSlugline['slugline_body'];  // to selectsluglinebody newly seleced sluglinebody
  // this.lineno = [];             // emptying ines array 
  // for (var k = 0; k < this.selectedSluglineBody.length; k++) {  // addng selected slugline lines into lines array 
  //   let Divid = this.selectedSluglineBody[k].div_id;
  //   this.lineno.push({ id: Divid, content: this.selectedSluglineBody[k].content.en });
  //   console.log(this.lineno[k])
  // }
  // this.findAssignLocation();
}

findShotDivision() {
  const user = this.authService.userValue;

  this.ShotDivisonService.findShotDivision(this.project_id, this.document_id, user.id, this.slugline_id, this.scene_id)
    .subscribe(
      data => {
        console.log('Get_SD_Info', data);
        // console.log(this.slugline_id,this.scene_id)
        if (data.shotDivisionList.length > 0) {
          this.listviewlines = data.shotDivisionList[0].shotList;
        }

          // console.log('Get_SD_Info', this.listviewlines);
          //this.len = this.listviewlines.length;
        // }
        //this.newShotCount = data.shotDivisionList[0];
      }
    );
}

}
