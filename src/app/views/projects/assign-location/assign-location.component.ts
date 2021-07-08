// import { Component, OnInit } from '@angular/core';
import { Component, OnInit, Input, ViewChild, ElementRef } from '@angular/core';
import { FormGroup, FormBuilder, FormArray, FormControl, Validators, ValidatorFn } from '@angular/forms';

@Component({
  selector: 'app-assign-location',
  templateUrl: './assign-location.component.html',
  styleUrls: ['./assign-location.component.scss']
})
export class AssignLocationComponent implements OnInit {

  LocationBtn = true;
  CreateLocationDiv = false;

  constructor() { }

  ngOnInit(): void {
  }

  ShowLocationDiv() {
    this.CreateLocationDiv = true;
    this.LocationBtn = false;
  }

  HideLocationDiv() {
    this.CreateLocationDiv = false;
    this.LocationBtn = true;
  }

}
