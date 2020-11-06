import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-shot-division',
  templateUrl: './shot-division.component.html',
  styleUrls: ['./shot-division.component.scss']
})
export class ShotDivisionComponent implements OnInit {

  sceneID;
  selectSlugLineID;
  constructor() { }

  ngOnInit(): void {
  }

  addItem(data) {
    this.sceneID = data;
  }

  selectSlugLine(data){
    this.selectSlugLineID = data;
    //console.log(this.selectSlugLineID);
  }

}
