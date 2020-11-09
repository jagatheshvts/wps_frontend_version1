import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { BreakdownService } from '@app/shared/services/breakdown.service';
import { DomSanitizer } from '@angular/platform-browser';
import { AuthService } from '@app/shared/services/auth.service';

@Component({
  selector: 'app-shot-division-right',
  templateUrl: './shot-division-right.component.html',
  styleUrls: ['./shot-division-right.component.scss']
})
export class ShotDivisionRightComponent implements OnInit {

  show: boolean = false;

  project_id: string = "";
  document_id: string = "";
  screenplay_id: string = "";

  moduleInnerLoading: boolean = false;
  selectedSceneId: any;
  sluglinesList: any;

  allScenesList: any = [];

  selectedSceneDetails: any;
  selectedSceneList: any;

  selectedSlugline: any;
  selectedSluglineIndex: number;
  selectedSluglineContent: any = "";
  selectedSluglineCharacters: any;
  selectedSluglineElements: any;

  selectedTagCategory: any;
  tagAllCheckbox: boolean = false;
  popupSubmitDisableButton: boolean = true;
  removedHeaderHtml: string = "";
  taggingClass = '.sceneTaggingSelector';
  withTagging = true;
  canEdit = true;
  sceneWrapper: any;

  sceneNameList = [];
  sceneNameList1 = [];

  @Output() newItemEvent = new EventEmitter<string>();
  @Output() SlugLineid = new EventEmitter<string>();

  constructor(
    private BreakdownService: BreakdownService,
    private sanitized: DomSanitizer,
    private authService: AuthService,
  ) { }

  ngOnInit(): void {
    this.onFetchSceneNameList();
    this.GetBreakdownData();
  }

  onFetchSceneNameList() {
    this.BreakdownService.FetchSceneNameList("5f70c1a22712e3252e8190be", "5f90df22e208ec2826f14df0", '5f65f1dbd07bec2f09f10ac3')
      .subscribe((response: any) => {
        if (response) {
          this.sceneNameList = response['scenesList'][0]['scenesNameList'];
          console.log(response)
        }
      })
  }
  // onFetchInfo(selected) {
  //   this.newItemEvent.emit(selected.value);
  // }

  public sceneChange(selectedSceneId: any) {
    console.log("Scene changed==>", selectedSceneId);
    this.selectedSceneId = selectedSceneId;
    this.moduleInnerLoading = true;
    //To-do: call API to get scene details
    this.newItemEvent.emit(selectedSceneId);
    this.GetSceneInfo();
  }

  selectSlugLine(slugline_id: any) {
    this.SlugLineid.emit(slugline_id);
  }

  removeHeaderDiv(slugline_htmlcontent) {
    var parentObject = this;
    //Removing Header div from html content
    var el = document.createElement('div');
    el.innerHTML = this.selectedSlugline['slugline_htmlcontent'];
    el.querySelectorAll('div').forEach(function(item, index){
      if(item.className == "divblottype_0") {
        parentObject.removedHeaderHtml = item.outerHTML;
        item.parentNode.removeChild(item);
      }
    });
    //console.log(parentObject.removedHeaderHtml);
    return el.innerHTML;
    //Removing Header div from html content
  }

  GetBreakdownData() {
    const user = this.authService.userValue;
    let businessId = user.id;
    // this.BreakdownService.FetchSceneNameList(this.project_id, this.document_id, businessId)
    this.BreakdownService.FetchSceneNameList("5f70c1a22712e3252e8190be", "5f90df22e208ec2826f14df0", '5f65f1dbd07bec2f09f10ac3')
      .subscribe(
        data => {
          console.log('GetBreakdownData',data);
          if (data.success == true) {
            let count = data.scenesList.length;
            if(count>0){
              let dbScenesObject = data.scenesList[count - 1];
              var allScenesList;
              try {
                allScenesList = JSON.parse(dbScenesObject.scenesNameList);
              } catch (e) {
                allScenesList = dbScenesObject.scenesNameList;
              }

              for (let [key, sceneObject] of Object.entries(allScenesList)) {
                this.allScenesList.push({value: sceneObject['sceneId'], viewValue: sceneObject['sceneName']});
                if(!this.selectedSceneId) {
                  this.selectedSceneId = sceneObject['sceneId'];
                  //To-do: call API to get scene details
                  this.GetSceneInfo();
                }
                //console.log(sceneObject['sceneName'], sceneObject['sceneId']);
              }
            }

          }
        }
      );
  }

  GetSceneInfo() {
    const user = this.authService.userValue;
    let scene_id = this.selectedSceneId;
    this.BreakdownService.FetchSceneInfobySceneId("5f70c1a22712e3252e8190be", "5f90df22e208ec2826f14df0", scene_id)
      .subscribe(
        data => {
          console.log('GetSceneInfo',data);
          if (data.success == true) {
            let count = data.scenesList.length;
            if(count>0){
              let dbScenesObject = data.scenesList[count - 1];
              this.selectedSceneDetails = dbScenesObject;
              this.selectedSceneList = dbScenesObject.scenesList;
              this.screenplay_id = dbScenesObject._id;
              //console.log(this.selectedSceneDetails);
              this.sluglinesList = dbScenesObject.scenesList.scene_body;
              this.selectedSluglineIndex = 0;
              this.selectedSlugline = this.sluglinesList[this.selectedSluglineIndex];//Assign first slugline
              //console.log(this.selectedSlugline);
              //Removing Header div from html content
              this.selectedSluglineContent = this.removeHeaderDiv(this.selectedSlugline['slugline_htmlcontent']);
              //Removing Header div from html content
              this.selectedSluglineContent = this.sanitized.bypassSecurityTrustHtml(this.selectedSluglineContent);
              this.selectedSluglineCharacters = this.selectedSlugline['slugline_characters'];
              this.selectedSluglineElements = this.selectedSlugline['slugline_elements'];
              this.moduleInnerLoading = false;
            }
          }
        }
      );
  }
}
