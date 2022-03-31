import { Component, OnInit } from '@angular/core';
import {  ViewChild, TemplateRef } from '@angular/core';

@Component({
  selector: 'app-business-settings',
  templateUrl: './business-settings.component.html',
  styleUrls: ['./business-settings.component.scss'],
  
})
export class BusinessSettingsComponent implements OnInit {


  @ViewChild('Shop')
  Shop: TemplateRef<any>;

  @ViewChild('Notification')
  Notification: TemplateRef<any>;

  @ViewChild('Review')
  Review: TemplateRef<any>;

  allTabs: any;

  ngOnInit(){
    this.allTabs = [
      {name: 'Shop', template: this.Shop},
      {name: 'Notification', template: this.Notification},
      {name: 'Review', template: this.Review}
  ];
  }


}
