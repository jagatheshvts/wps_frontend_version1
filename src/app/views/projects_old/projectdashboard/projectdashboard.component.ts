import { Component, OnInit } from '@angular/core';


@Component({
  selector: 'app-projectdashboard',
  templateUrl: './projectdashboard.component.html',
  styleUrls: ['./projectdashboard.component.scss']
})
export class ProjectdashboardComponent implements OnInit {

  projectDIV = false;
  ProjectDashboard = true;

  constructor() { }

  ngOnInit(): void {

  }

}
