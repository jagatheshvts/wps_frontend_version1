import { Component, OnInit } from '@angular/core';
import { NgbModal,ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { FormControl,Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { NavigationService, IMenuItem, IChildItem } from '@app/shared/services/navigation.service';
import { ProjectService } from '@app/shared/services/project.service';
import * as $ from 'jquery';

@Component({
  selector: 'app-business-settings',
  templateUrl: './business-settings.component.html',
  styleUrls: ['./business-settings.component.scss']
})
export class BusinessSettingsComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
