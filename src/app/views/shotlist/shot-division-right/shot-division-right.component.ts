import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { BreakdownService } from '@app/shared/services/breakdown.service';

@Component({
  selector: 'app-shot-division-right',
  templateUrl: './shot-division-right.component.html',
  styleUrls: ['./shot-division-right.component.scss']
})
export class ShotDivisionRightComponent implements OnInit {

  sceneNameList = [];
  sceneNameList1 = [];

  @Output() newItemEvent = new EventEmitter<string>();

  constructor(
    private breakdownService: BreakdownService,

  ) { }

  ngOnInit(): void {
    this.onFetchSceneNameList();
  }

  onFetchSceneNameList() {
    this.breakdownService.FetchSceneNameList("5f70c1a22712e3252e8190be", "5f90df22e208ec2826f14df0", '5f65f1dbd07bec2f09f10ac3')
      .subscribe((response: any) => {
        if (response) {
          this.sceneNameList = response['scenesList'][0]['scenesNameList'];
        }
      })
  }
  onFetchInfo(selected) {
    this.newItemEvent.emit(selected.value);
  }
}
