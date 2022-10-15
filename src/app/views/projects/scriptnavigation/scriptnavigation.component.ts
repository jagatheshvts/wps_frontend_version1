import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-scriptnavigation',
  templateUrl: './scriptnavigation.component.html',
  styleUrls: ['./scriptnavigation.component.scss']
})
export class ScriptnavigationComponent implements OnInit {

  constructor() { }
  project_id: any;
  document_id : any;
  ngOnInit(): void {
    this.project_id = localStorage.getItem('projectId');
    this.document_id=localStorage.getItem('documentId');
    // var url2 = "http://localhost:4200/#/projects/"
    // var host = window.location.host;
    // console.log("Printing hosting tecnologis",host)
    var url2 = "https://writeplanshoot.com/#/projects/"
    var url =url2+this.project_id + '/documents/' + this.document_id + '/screenplay'
    // console.log("Get Url",window.location.href)
    console.log("Get Url",url)
    window.location.href = url;
  }

}
