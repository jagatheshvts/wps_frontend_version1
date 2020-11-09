import { Component, Input, OnInit, OnChanges } from '@angular/core';
import { BreakdownService } from '@app/shared/services/breakdown.service';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-shot-division-left',
  templateUrl: './shot-division-left.component.html',
  styleUrls: ['./shot-division-left.component.scss']
})
export class ShotDivisionLeftComponent implements OnInit, OnChanges {

  sceneInfo = '';
  @Input() SceneID: String
  @Input() sluglineID: String

  selectedSceneDetails: any;
  selectedSceneList: any;
  removedHeaderHtml: string = "";
  selectedSlugline: any;
  selectedSluglineIndex: number;
  selectedSluglineContent: any = "";
  selectedSluglineCharacters: any;
  selectedSluglineElements: any;

  moduleInnerLoading: boolean = false;
  selectedSceneId: any;
  sluglinesList: any;

  allScenesList: any = [];
  screenplay_id: string = "";

  constructor(
    private BreakdownService: BreakdownService,
    private sanitized: DomSanitizer,
  ) { }

  ngOnInit(): void {
  }

  ngOnChanges() {
    this.onFetchSceneNameList();
  }

  onFetchSceneNameList() {
    if (this.SceneID) {
      // this.breakdownService.FetchSceneInfobySceneId("5f70c1a22712e3252e8190be", "5f90df22e208ec2826f14df0", this.selectedSceneID)
      //   .subscribe((response: any) => {
      this.BreakdownService.FetchSceneInfobySceneId("5f70c1a22712e3252e8190be", "5f90df22e208ec2826f14df0", this.SceneID)
      .subscribe(
        data => {
          //console.log('GetSceneInfo',data);
          console.log(data)
          // if (response) {
          //   this.sceneInfo = response['scenesList'][0]['scenesList'].htmlcontent;
          // }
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
              if (this.sluglineID) {
                var index = 0;
                for (let [key, slugline] of Object.entries(this.sluglinesList)) {
                  if(slugline['slugline_id'] == this.sluglineID) {
                    this.selectedSluglineIndex = index;
                    this.selectedSlugline = slugline;
                    console.log(this.selectedSlugline);
                    //Removing Header div from html content
                    this.selectedSluglineContent = this.removeHeaderDiv(this.selectedSlugline['slugline_htmlcontent']);
                    //Removing Header div from html content
                    this.selectedSluglineContent = this.sanitized.bypassSecurityTrustHtml(this.selectedSluglineContent);
                    this.selectedSluglineCharacters = this.selectedSlugline['slugline_characters'];
                    this.selectedSluglineElements = this.selectedSlugline['slugline_elements'];
                    this.moduleInnerLoading = false;
                  }
                  index++;
                };
              }
              this.selectedSluglineContent = this.removeHeaderDiv(this.selectedSlugline['slugline_htmlcontent']);
              //Removing Header div from html content
              this.selectedSluglineContent = this.sanitized.bypassSecurityTrustHtml(this.selectedSluglineContent);
              this.selectedSluglineCharacters = this.selectedSlugline['slugline_characters'];
              this.selectedSluglineElements = this.selectedSlugline['slugline_elements'];
              this.moduleInnerLoading = false;
            }
          }
        })
    }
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

  // selectSlugLine() {
  //   if (this.sluglineID) {
  //     var index = 0;
  //     for (let [key, slugline] of Object.entries(this.sluglinesList)) {
  //       if(slugline['slugline_id'] == this.sluglineID) {
  //         this.selectedSluglineIndex = index;
  //         this.selectedSlugline = slugline;
  //         console.log(this.selectedSlugline);
  //         //Removing Header div from html content
  //         this.selectedSluglineContent = this.removeHeaderDiv(this.selectedSlugline['slugline_htmlcontent']);
  //         //Removing Header div from html content
  //         this.selectedSluglineContent = this.sanitized.bypassSecurityTrustHtml(this.selectedSluglineContent);
  //         this.selectedSluglineCharacters = this.selectedSlugline['slugline_characters'];
  //         this.selectedSluglineElements = this.selectedSlugline['slugline_elements'];
  //         this.moduleInnerLoading = false;
  //       }
  //       index++;
  //     };
  //   }
  // }
}
