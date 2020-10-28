import { Component, Input, OnInit, OnChanges } from '@angular/core';
import { BreakdownService } from '@app/shared/services/breakdown.service';

@Component({
  selector: 'app-shot-division-left',
  templateUrl: './shot-division-left.component.html',
  styleUrls: ['./shot-division-left.component.scss']
})
export class ShotDivisionLeftComponent implements OnInit, OnChanges {

  sceneInfo = '';
  @Input() selectedSceneID: String

  constructor(
    private breakdownService: BreakdownService,
  ) { }

  ngOnInit(): void {
  }

  ngOnChanges() {
    this.onFetchSceneNameList();
  }
  onFetchSceneNameList() {
    if (this.selectedSceneID) {
      this.breakdownService.FetchSceneInfobySceneId("5f70c1a22712e3252e8190be", "5f90df22e208ec2826f14df0", this.selectedSceneID)
        .subscribe((response: any) => {
          if (response) {
            this.sceneInfo = response['scenesList'][0]['scenesList'].htmlcontent;
          }
        })
    }
  }
}
