import { logging } from 'protractor';
import { Component, OnInit, Input, NgModule, ViewChild, ElementRef, Renderer2, ɵConsole, AfterViewInit, Attribute, ChangeDetectorRef, AfterViewChecked  } from '@angular/core';
import { FormGroup, FormBuilder, FormArray, FormControl, Validators, ValidatorFn } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { DomSanitizer } from '@angular/platform-browser';
import * as $ from 'jquery';
import { of } from 'rxjs';

//import { MatRadioChange } from '@angular/material';//from '@angular/material/dialog';
// let SDdata = [];
var ShotType = ''; var vfx = ''; var camera = ''; var equipments = ''; var lens = ''; var specialequipments = '';
let arr = [''];
let SDdata = [''];
let Ipvfx = [''];
let Ipcamera = [''];
let IpEquip = [''];
let Iplens = [''];
let IpSplequip = [''];
let IpShotType = [''];
let Ipmovement = [''];
//import * as popup from './assets/popup.json';

@Component({
  selector: 'app-shotpopup',
  templateUrl: './shotpopup.component.html',
  styleUrls: ['./shotpopup.component.scss']
})


export class ShotpopupComponent implements OnInit, AfterViewInit, AfterViewChecked {

  @ViewChild('Sound') Sound: ElementRef;
  @ViewChild('Lighting') Lighting: ElementRef;
  @ViewChild('shotsizedesc') shotsizedesc: ElementRef;
  @ViewChild('Subject') Subject: ElementRef;
  @ViewChild('custShotsize') custShotsize: ElementRef;
  @ViewChild('custShotType') custShotType: ElementRef;
  @ViewChild('custMovement') custMovement: ElementRef;
  @ViewChild('custvfx') custvfx: ElementRef;
  @ViewChild('custcamera') custcamera: ElementRef;
  @ViewChild('custequipments') custequipments: ElementRef;
  @ViewChild('custlens') custlens: ElementRef;
  @ViewChild('custframerate') custframerate: ElementRef;
  @ViewChild('custspecialequipments') custspecialequipments: ElementRef;
  @ViewChild('setShotsize') setShotsize: ElementRef;
  @ViewChild('inputshotsize') inputshotsize: ElementRef;
  @ViewChild('inputmovement') inputmovement: ElementRef;
  @ViewChild('inputframerate') inputframerate: ElementRef;
  @ViewChild('inputShotType') inputShotType: ElementRef;
  @ViewChild('inputvfx') inputvfx: ElementRef;
  @ViewChild('inputsplequip') inputsplequip: ElementRef;
  @ViewChild('inputLens') inputLens: ElementRef;
  @ViewChild('inputEquipment') inputEquipment: ElementRef;
  @ViewChild('inputcamera') inputcamera: ElementRef;
  @ViewChild('get_Focus_DOF') get_Focus_DOF: ElementRef;
  @ViewChild('pretime') pretime: ElementRef;
  @ViewChild('shottime') shottime: ElementRef;




  @Input() selectedText: any;
  @Input() DataMode: string;
  @Input() selectedSceneName: string;
  @Input() selectedSceneCount: string;
  @Input() SluglineHeading: string;


  popup: FormGroup;
  FormShotsize: FormGroup;
  FormShotType: FormGroup;
  FormMovement: FormGroup;
  Formvfx: FormGroup;
  Formspecialequipments: FormGroup;
  Formframerate: FormGroup;
  Formlens: FormGroup;
  Formequipments: FormGroup;
  Formcamera: FormGroup;
  Preptime: string;

  ShotType: any;
  Shotsize: any;

  showoptions: boolean = false;
  mediumshots: string;
  closeups: string;
  ShotDivData: any;
  allComplete: boolean = false;
  c_camera: boolean;
  currentCheckedValue = null;

  ShotSize_CloseUps = "";
  ShotSize_MediumShot = "";
  ShotSize_LongShot = "";
  shotsize_closeups = [];
  vfx_vfx_vfx = [];
  camera_arr = [];
  mechanism_arr = [];
  direction_arr = [];
  tracks_arr = [];
  angleofview_arr = [];
  primes_arr = [];
  specialequipments_arr = [];
  focus_dof_arr = [];
  cameraheight_arr = [];
  framing_arr = [];
  dutchangle_arr = [];
  Focus_DOF_arr = [];
  //ShotType_custom = [];

  //ShotType_custom: FormControl;

  // === VFX === //
  get vfxFormArray() { return this.Formvfx.controls.vfx_vfx as FormArray; }
  get cameraFormArray() { return this.Formcamera.controls.camera_camera as FormArray; }
  get mechanismFormArray() { return this.Formequipments.controls.equipments_mechanism as FormArray; }
  get directionFormArray() { return this.Formequipments.controls.equipments_direction as FormArray; }
  get tracksFormArray() { return this.Formequipments.controls.equipments_tracks as FormArray; }
  get angleofviewFormArray() { return this.Formlens.controls.lens_angleofview as FormArray; }
  get primesFormArray() { return this.Formlens.controls.lens_primes as FormArray; }
  get FormspecialequipmentsFormArray() { return this.Formspecialequipments.controls.specialequipments_specialequipments as FormArray; }
  get focus_dofFormArray() { return this.FormShotType.controls.ShotType_Focus_DOF as FormArray; }
  get cameraheightFormArray() { return this.FormShotType.controls.ShotType_cameraheight as FormArray; }
  get framingFormArray() { return this.FormShotType.controls.ShotType_framing as FormArray; }
  get dutchangleFormArray() { return this.FormShotType.controls.ShotType_dutchangle as FormArray; }

  shots: any[] = [
    { id: 1, shot: 'SD - A0.1.01', start: '0', end: '1', color: '#ff0066' },
    { id: 7, shot: 'SD - A0.1.7', start: '2', end: '48', color: '#996633' },
    { id: 2, shot: 'SD - A0.1.2', start: '3', end: '6', color: '#00ff00' },
  ];
  shotdivision: any[] = [{
    shotsize:
    {
      closeups: {
        title: "CLOSE_UPS",
        options: [
          { id: 0, name: "Close-up" },
          { id: 1, name: "Medium Close-up" },
          { id: 2, name: "Extreme Close-up" },
          { id: 3, name: "Wide Close-up" }
        ]
      },
      longshots: {
        title: "LONG SHOTS",
        options: [
          { id: 0, name: "Wide Shot" },
          { id: 1, name: "Extreme Wide Shot" },
          { id: 2, name: "Full Shot" },
          { id: 3, name: "Medium Full Shot" },
          { id: 4, name: "Long Shot" },
          { id: 5, name: "Extreme Long Shot" }
        ]
      },
      mediumshots: {
        title: "MEDIUM SHOTS",
        options: [
          { id: 0, name: "Medium Shot" },
          { id: 1, name: "Close Shot" },
          { id: 2, name: "Medium Close Shot" }
        ]
      },
      custom: ""
    },
    shottype:
    {
      cameraheight: {
        title: "CAMERA HEIGHT",
        options: [
          { id: 0, name: "Eye Level"},
          { id: 1, name: "Low Angle"},
          { id: 2, name: "High Angle"},
          { id: 3, name: "Overhead"},
          { id: 4, name: "Shoulder Level"},
          { id: 5, name: "Hip Level"},
          { id: 6, name: "Knee Level"},
          { id: 7, name: "Ground Level"}
        ]
      },
      framing: {
        title: "FRAMING",
        options: [
          { id: 0, name: "Single" },
          { id: 1, name: "Two Shot" },
          { id: 2, name: "Three Shot" },
          { id: 3, name: "Over-the-Shoulder" },
          { id: 4, name: "Over-the-Hip" },
          { id: 5, name: "Point of View" }
        ]
      },
      dutchangle: {
        title: "DUTCH ANGLE",
        options: [
          { id: 0, name: "Dutch (left)" },
          { id: 1, name: "Dutch (right)" }
        ]
      },
      focus_dof: {
        title: "FOCUS / DOF",
        options: [
          { id: 0, name: "Rack Focus" },
          { id: 1, name: "Shallow Focus" },
          { id: 2, name: "Deep Focus" },
          { id: 3, name: "Tilt-Shift" },
          { id: 4, name: "Zoom" }
        ]
      },
      custom: ""
    },
    movement:
    {
      cameramovement: {
        title: "CAMERA MOVEMENT",
        options: [
          { id: 0, name: "Static" },
          { id: 1, name: "Pan" },
          { id: 2, name: "Tilt" },
          { id: 3, name: "Swish Pan" },
          { id: 4, name: "Swish Tilt" },
          { id: 5, name: "Tracking" }
        ]
      }
    },
    vfx:
    {
      title: "VFX",
      options: [
        { id: 0, name: 'Motion Graphics' },
        { id: 1, name: 'Matte Painting' },
        { id: 2, name: 'Composite' }
      ]
    },
    camera:
    {
      title: "CAMERA",
      options: [
        { id: 0, name: "CAM A" },
        { id: 1, name: "CAM B" },
        { id: 2, name: "CAM C" },
        { id: 3, name: "CAM D" }
      ]
    },
    equipments:
    {
      mechanism: {
        title: "MECHANISM",
        options: [
          { id: 0, name: "Sticks" },
          { id: 1, name: "Hand Held" },
          { id: 2, name: "Gimbal" },
          { id: 3, name: "Jib" },
          { id: 4, name: "Dolly" },
          { id: 5, name: "Steadicam" },
          { id: 6, name: "Crane" }
        ]
      },
      direction: {
        title: "DIRECTION",
        options: [
          { id: 0, name: "Forward" },
          { id: 1, name: "Backward" },
          { id: 2, name: "Right" },
          { id: 3, name: "Up" },
          { id: 4, name: "Down" }
        ]
      },
      tracks: {
        title: "TRACKS",
        options: [
          { id: 0, name: "Straight" },
          { id: 1, name: "Circular" }
        ]
      }
    },
    lens:
    {
      angleofview: {
        title: "ANGLE OF VIEW",
        options: [
          { id: 0, name: "Normal" },
          { id: 1, name: "Telephoto" },
          { id: 2, name: "Wide Angle" },
          { id: 3, name: "Fish-eye" },
          { id: 4, name: "Zoom" }
        ]
      },
      primes: {
        title: "PRIMES",
        options: [
          { id: 0, name: "10mm" },
          { id: 1, name: "12mm" },
          { id: 2, name: "14mm" },
          { id: 3, name: "16mm" },
          { id: 4, name: "18mm" },
          { id: 5, name: "20mm" },
          { id: 6, name: "24mm" },
          { id: 7, name: "25mm" },
          { id: 8, name: "28mm" },
          { id: 9, name: "30mm" },
          { id: 10, name: "32mm" },
          { id: 11, name: "35mm" },
          { id: 12, name: "40mm" },
          { id: 13, name: "50mm" },
          { id: 14, name: "65mm" },
          { id: 15, name: "75mm" },
          { id: 16, name: "85mm" },
          { id: 17, name: "100mm" },
          { id: 18, name: "135mm" },
          { id: 19, name: "150mm" },
          { id: 20, name: "180mm" }]
      }
    },
    framerate:
    {
      title: "FRAME RATE",
      options: [
        { id: 0, name: "24 fps" },
        { id: 1, name: "23.98 fps" },
        { id: 2, name: "25 fps" },
        { id: 3, name: "30 fps" },
        { id: 4, name: "29.97 fps" },
        { id: 5, name: "48 fps" },
        { id: 6, name: "47.95 fps" },
        { id: 7, name: "50 fps" },
        { id: 8, name: "59.94 fps" },
        { id: 9, name: "60 fps" },
        { id: 10, name: "75 fps" },
        { id: 11, name: "100 fps" },
        { id: 12, name: "120 fps" },
        { id: 13, name: "240 fps" },
        { id: 14, name: "300 fps" }
      ]
    },
    specialequipments:
    {
      title: "SPECIAL EQUIPMENT",
      options: [
        { id: 0, name: "GoPro" },
        { id: 1, name: "Drone" },
        { id: 2, name: "High Speed" },
        { id: 3, name: "360° VR" },
        { id: 4, name: "Under-Water" },
        { id: 5, name: "Hand Cranked" },
        { id: 6, name: "3D" },
        { id: 7, name: "IMAX" }
      ]
    }
  }]
  constructor(private activeModal: NgbActiveModal, private sanitized: DomSanitizer, private FormBuilder: FormBuilder, private cdRef: ChangeDetectorRef,
    private ren: Renderer2) {


  }

  getvfx() { return this.shotdivision[0].vfx.options; }
  getcamera() { return this.shotdivision[0].camera.options; }
  getmechanism() { return this.shotdivision[0].equipments.mechanism.options; }
  getdirection() { return this.shotdivision[0].equipments.direction.options; }
  gettracks() { return this.shotdivision[0].equipments.tracks.options; }
  getangleofview() { return this.shotdivision[0].lens.angleofview.options; }
  getprimes() { return this.shotdivision[0].lens.primes.options; }
  getspecialequipments() { return this.shotdivision[0].specialequipments.options; }
  getShotType_cameraheight() { return this.shotdivision[0].shottype.cameraheight.options; }
  getShotType_framing() { return this.shotdivision[0].shottype.framing.options; }
  getShotType_dutchangle() { return this.shotdivision[0].shottype.dutchangle.options; }
  getShotType_Focus_DOF() { return this.shotdivision[0].shottype.focus_dof.options; }

  /* private addvfx() {
    debugger
    if(this.DataMode == 'Edit'){
      this.vfx_vfx_vfx.map((o, i) => {
        const control = new FormControl(this.vfx_vfx_vfx[i].name === 'Composite'); // if first item set to true, else false
        // (this.form.controls.orders as FormArray).push(control);
        // this.vfxFormArray.push(new FormControl(control));
        // this.Formvfx.controls.orders.push(control);
      (this.Formvfx.controls.vfx_vfx_vfx as FormArray).push(control);

      });
    }
    else{
      this.vfx_vfx_vfx.forEach(() => this.vfxFormArray.push(new FormControl(false)));
    }
  } */
  private addvfx() { this.vfx_vfx_vfx.forEach(() => this.vfxFormArray.push(new FormControl(false))); }
  private addcamera() { this.camera_arr.forEach(() => this.cameraFormArray.push(new FormControl(false))); }
  private addmechanism() { this.mechanism_arr.forEach(() => this.mechanismFormArray.push(new FormControl(false))); console.log(this.mechanism_arr) }
  private adddirection() { this.direction_arr.forEach(() => this.directionFormArray.push(new FormControl(false))); }
  private addtracks() { this.tracks_arr.forEach(() => this.tracksFormArray.push(new FormControl(false))); }
  private addangleofview() { this.angleofview_arr.forEach(() => this.angleofviewFormArray.push(new FormControl(false))); }
  private addprimes() { this.primes_arr.forEach(() => this.primesFormArray.push(new FormControl(false))); }
  private addspecialequipments() { this.specialequipments_arr.forEach(() => this.FormspecialequipmentsFormArray.push(new FormControl(false))); }
  private addShotType_cameraheight() { this.cameraheight_arr.forEach(() => this.cameraheightFormArray.push(new FormControl(false))); }
  private addShotType_framing() { this.framing_arr.forEach(() => this.framingFormArray.push(new FormControl(false))); console.log(this.framing_arr) }
  private addShotType_dutchangle() { this.dutchangle_arr.forEach(() => this.dutchangleFormArray.push(new FormControl(false))); }
  private addShotType_Focus_DOF() { this.focus_dof_arr.forEach(() => this.focus_dofFormArray.push(new FormControl(false))); }

  ngOnInit(): void {
    console.log(this.shotdivision[0].shottype.cameraheight.options)
    console.log("Printing DataMode: ", this.selectedText, this.DataMode);

    this.FormShotsize = this.FormBuilder.group({
      shotsize_closeups: [''],
      shotsize_mediumshots: [''],
      shotsize_longshots: [''],
      shotsize_custom: [''],


    });
    this.FormShotType = this.FormBuilder.group({
      ShotType_cameraheight: new FormArray([]),
      ShotType_framing: new FormArray([]),
      ShotType_dutchangle: new FormArray([]),
      ShotType_Focus_DOF: new FormArray([]),
      ShotType_custom: [''],

    });
    this.FormMovement = this.FormBuilder.group({
      Movement_cameramovement: [''],
      Movement_custom: ['']
    });
    this.Formvfx = this.FormBuilder.group({
      vfx_vfx: new FormArray([])
    });
    this.Formcamera = this.FormBuilder.group({
      camera_camera: new FormArray([])
    });
    this.Formequipments = this.FormBuilder.group({
      equipments_mechanism: new FormArray([]),
      equipments_direction: new FormArray([]),
      equipments_tracks: new FormArray([]),
    });
    this.Formlens = this.FormBuilder.group({
      lens_angleofview: new FormArray([]),
      lens_primes: new FormArray([])
    });
    this.Formframerate = this.FormBuilder.group({
      framerate_framerate: [''],
      framerate_custom: ['']

    });
    this.Formspecialequipments = this.FormBuilder.group({
      specialequipments_specialequipments: new FormArray([])
    });

    // === VFX === //
    of(this.getvfx()).subscribe(vfx => {
      this.vfx_vfx_vfx = vfx;
      this.addvfx();
    });
    // === CAMERA === //
    of(this.getcamera()).subscribe(camera => {
      this.camera_arr = camera;
      this.addcamera();
    });
    // === equipments (equipments_mechanism) === //
    of(this.getmechanism()).subscribe(mechanism => {
      this.mechanism_arr = mechanism;
      this.addmechanism();
    });
    // === equipments (equipments_direction) === //
    of(this.getdirection()).subscribe(direction => {
      this.direction_arr = direction;
      this.adddirection();
    });
    // === equipments (equipments_tracks) === //
    of(this.gettracks()).subscribe(tracks => {
      this.tracks_arr = tracks;
      this.addtracks();
    });
    // === lens (lens_angleofview) === //
    of(this.getangleofview()).subscribe(angleofview => {
      this.angleofview_arr = angleofview;
      this.addangleofview();
    });
    // === lens (lens_primes) === //
    of(this.getprimes()).subscribe(primes => {
      this.primes_arr = primes;
      this.addprimes();
    });
    // === specialequipments === //
    of(this.getspecialequipments()).subscribe(specialequipments => {
      this.specialequipments_arr = specialequipments;
      this.addspecialequipments();
    });
    of(this.getShotType_cameraheight()).subscribe(cameraheight => {
      this.cameraheight_arr = cameraheight;
      this.addShotType_cameraheight();
    });
    of(this.getShotType_framing()).subscribe(framing => {
      this.framing_arr = framing;
      this.addShotType_framing();
    });
    of(this.getShotType_dutchangle()).subscribe(ShotType_dutchangle => {
      this.dutchangle_arr = ShotType_dutchangle;
      this.addShotType_dutchangle();
    });
    of(this.getShotType_Focus_DOF()).subscribe(ShotType_Focus_DOF => {
      this.focus_dof_arr = ShotType_Focus_DOF;
      this.addShotType_Focus_DOF();
    });

   // this.populate(this.Preptime);
  }

//   populate(selector) {
//     var data = document.getElementById('Preptime');
//     var select = data;
//     var hours, minutes, ampm;
//     for(var i = 0; i <= 1450; i += 15){
//         hours = Math.floor(i / 60);
//         minutes = i % 60;
//         if (minutes < 10){
//             minutes = '0' + minutes; // adding leading zero
//         }
//         ampm = hours % 24 < 12 ? 'AM' : 'PM';
//         hours = hours % 12;
//         if (hours === 0){
//             hours = 12;
//         }
//         select.append($('<mat-option></mat-option>')
//             .attr('value', i)
//             .text(hours + ':' + minutes + ' ' + ampm));
//     }
// }


  triggerClickEvent() {
    let elem: HTMLElement;
    elem = this.shotsizedesc.nativeElement as HTMLElement;
    elem.click();
    elem.blur();
  }
  ngAfterViewInit() {
    IpShotType = [''];
    Ipvfx = [''];
    Ipcamera = [''];
    IpEquip = [''];
    Iplens = [''];
    IpSplequip = [''];
    if (this.DataMode == 'Edit') {
      setTimeout(x => this.triggerClickEvent(), 50);

      // console.log("Printing ShotDivision OnLoad: ",this.shotdivision[0].shotsize.closeups.options);
      let CloseUpsName = this.selectedText.shotType.shotsize.closeups.options[0];
      if(CloseUpsName != '') {
        let CloseUpsIndex = this.shotdivision[0].shotsize.closeups.options.findIndex(x => x.name === CloseUpsName);
        this.shotdivision[0].shotsize.closeups.options[CloseUpsIndex].checked = true; 
      }
      // console.log("Printing ShotDivision AfterLoad: ",this.shotdivision[0].shotsize.closeups.options);
      let LongshotsName = this.selectedText.shotType.shotsize.longshots.options[0];
      if(LongshotsName != '') {
        let LngShtIndx = this.shotdivision[0].shotsize.longshots.options.findIndex(x => x.name === LongshotsName);
        this.shotdivision[0].shotsize.longshots.options[LngShtIndx].checked = true; 
      }
      let MdmShtName = this.selectedText.shotType.shotsize.mediumshots.options[0];
      if(MdmShtName != '') {
        let MdmShtIndx = this.shotdivision[0].shotsize.mediumshots.options.findIndex(x => x.name === MdmShtName);
        this.shotdivision[0].shotsize.mediumshots.options[MdmShtIndx].checked = true; 
      }

      // MOVEMENT
      let Movement = this.selectedText.shotType.movement.cameramovement.options[0];
      if(Movement != '') {
        let MvmntIndx = this.shotdivision[0].movement.cameramovement.options.findIndex(x => x.name === Movement);
        this.shotdivision[0].movement.cameramovement.options[MvmntIndx].checked = true; 
      }

      // FRAME RATE
      let FrameRate = this.selectedText.shotType.framerate.framerate.options[0];
      if(FrameRate != '') {
        let FrmRtIndx = this.shotdivision[0].framerate.options.findIndex(x => x.name === FrameRate);
        this.shotdivision[0].framerate.options[FrmRtIndx].checked = true; 
      }

      let CamHtVal = [];  // SHOT TYPE - CAMERA HEIGHT
      let DutchVal = [];  // SHOT TYPE - DUTCH ANGLE
      let FocusVal = [];  // SHOT TYPE - FOCUS/DOF
      let FrmngVal = [];  // SHOT TYPE - FRAMING
      let VfxVxVal = [];  // CAMERA 
      let CamDrVal = [];  // CAMERA 
      let EqpMcVal = [];  // EQUIPMENT - MECHANISM 
      let EqpDrVal = [];  // EQUIPMENT - DIRECTION 
      let EqpTrVal = [];  // EQUIPMENT - TRACKS 
      let LnsVwVal = [];  // LENS - ANGLE OF VIEW 
      let LnsPrVal = [];  // LENS - PRIMES 
      let SpEqpVal = [];  // SPECIAL EQUIPMENTS
      
      //shotsize
      if(this.selectedText.shotType.shotsize.closeups.options[0] != '')
        this.inputshotsize.nativeElement.value = this.selectedText.shotType.shotsize.closeups.options[0];
      else if(this.selectedText.shotType.shotsize.mediumshots.options[0] != '')
        this.inputshotsize.nativeElement.value = this.selectedText.shotType.shotsize.mediumshots.options[0];
      else if(this.selectedText.shotType.shotsize.longshots.options[0] != '')
        this.inputshotsize.nativeElement.value = this.selectedText.shotType.shotsize.longshots.options[0];

      //shottype
      this.selectedText.shotType.shottype.cameraheight.options[0].forEach(function (value, index) { 
        IpShotType.push(value); 
        CamHtVal.push(value);
      });
      this.selectedText.shotType.shottype.dutchangle.options[0].forEach(function (value, index) {
         IpShotType.push(value); 
         DutchVal.push(value);
      });
      this.selectedText.shotType.shottype.focus_dof.options[0].forEach(function (value, index) { 
        IpShotType.push(value); 
        FocusVal.push(value);
      });
      this.selectedText.shotType.shottype.framing.options[0].forEach(function (value, index) { 
        IpShotType.push(value); 
        FrmngVal.push(value);
      });
      this.inputShotType.nativeElement.value = IpShotType.join(" / ")
      //movement
      this.inputmovement.nativeElement.value = this.selectedText.shotType.movement.cameramovement.options[0];
      //framerate
      this.inputframerate.nativeElement.value = this.selectedText.shotType.framerate.framerate.options[0];
      //vfx
      this.selectedText.shotType.vfx.vfx.options[0].forEach(function (value, index) { 
        Ipvfx.push(value); 
        VfxVxVal.push(value);
      });
      this.inputvfx.nativeElement.value = Ipvfx.join(" / ");
      
      console.log("Printing Selected Camera Options: ",this.selectedText.shotType.camera.camera.options[0])
      //camera
      this.selectedText.shotType.camera.camera.options[0].forEach(function (value, index) { 
        Ipcamera.push(value); 
        CamDrVal.push(value);
      });
      this.inputcamera.nativeElement.value = Ipcamera.join(" / ");
      //Equipment
      this.selectedText.shotType.equipments.direction.options[0].forEach(function (value, index) { 
        IpEquip.push(value); 
        EqpDrVal.push(value);
      });
      this.selectedText.shotType.equipments.mechanism.options[0].forEach(function (value, index) { 
        IpEquip.push(value); 
        EqpMcVal.push(value);
      });
      this.selectedText.shotType.equipments.tracks.options[0].forEach(function (value, index) { 
        IpEquip.push(value); 
        EqpTrVal.push(value);
      });
      this.inputEquipment.nativeElement.value = IpEquip.join(" / ");
      //Lens
      this.selectedText.shotType.lens.angleofview.options[0].forEach(function (value, index) { 
        Iplens.push(value); 
        LnsVwVal.push(value);
      });
      this.selectedText.shotType.lens.primes.options[0].forEach(function (value, index) { 
        Iplens.push(value); 
        LnsPrVal.push(value);
      });
      this.inputLens.nativeElement.value = Iplens.join(" / ");
      //splequip
      this.selectedText.shotType.specialequipments.options[0].forEach(function (value, index) { 
        IpSplequip.push(value); 
        SpEqpVal.push(value);
      });
      this.inputsplequip.nativeElement.value = IpSplequip.join(" / ");

      this.Sound.nativeElement.value = this.selectedText.shotType.Sound;
      this.Lighting.nativeElement.value = this.selectedText.shotType.Lighting;
      this.Subject.nativeElement.value = this.selectedText.shotType.Subject;
      this.shotsizedesc.nativeElement.value = this.selectedText.shotType.ShotDescription;
      this.pretime.nativeElement.value = this.selectedText.shotType.preptime;
      this.shottime.nativeElement.value = this.selectedText.shotType.shottime;


      // SHOT TYPE -- [CAMERA HEIGHT - CHECKBOX]
      for(let cmh = 0; cmh < CamHtVal.length; cmh++) {
        let ShTypeCamIndx = this.shotdivision[0].shottype.cameraheight.options.findIndex(x => x.name === CamHtVal[cmh]);
        this.shotdivision[0].shottype.cameraheight.options[ShTypeCamIndx].checked = true;
      }
      
      // SHOT TYPE -- [DUTCH ANGLE - CHECKBOX]
      for(let dtc = 0; dtc < DutchVal.length; dtc++) {
        let ShTypeDtcIndx = this.shotdivision[0].shottype.dutchangle.options.findIndex(x => x.name === DutchVal[dtc]);
        this.shotdivision[0].shottype.dutchangle.options[ShTypeDtcIndx].checked = true;
      }
      
      // SHOT TYPE -- [FOCUS/DOF -- CHECKBOX]
      for(let foc = 0; foc < FocusVal.length; foc++) {
        let ShTypeFocIndx = this.shotdivision[0].shottype.focus_dof.options.findIndex(x => x.name === FocusVal[foc]);
        this.shotdivision[0].shottype.focus_dof.options[ShTypeFocIndx].checked = true;
      }
      
      // SHOT TYPE -- [FRAMING -- CHECKBOX]
      for(let frm = 0; frm < FrmngVal.length; frm++) {
        let ShTypeFrmgIndx = this.shotdivision[0].shottype.framing.options.findIndex(x => x.name === FrmngVal[frm]);
        this.shotdivision[0].shottype.framing.options[ShTypeFrmgIndx].checked = true;
      }
      
      // VFX -- [VFX - CHECKBOX]
      for(let vfx = 0; vfx < VfxVxVal.length; vfx++) {
        let VfxIndx = this.shotdivision[0].vfx.options.findIndex(x => x.name === VfxVxVal[vfx]);
        this.shotdivision[0].vfx.options[VfxIndx].checked = true;
      }
            
      // CAMERA -- [CAMERA - CHECKBOX]
      for(let cmr = 0; cmr < CamDrVal.length; cmr++) {
        let CameraIndx = this.shotdivision[0].camera.options.findIndex(x => x.name === CamDrVal[cmr]);
        this.shotdivision[0].camera.options[CameraIndx].checked = true;
      }
      
      // EQUIPMENT -- [MECHANISM - CHECKBOX]
      for(let mch = 0; mch < EqpMcVal.length; mch++) {
        let EqpMchIndx = this.shotdivision[0].equipments.mechanism.options.findIndex(x => x.name === EqpMcVal[mch]);
        this.shotdivision[0].equipments.mechanism.options[EqpMchIndx].checked = true;
      }
      
      // EQUIPMENT -- [DIRECTION - CHECKBOX]
      for(let dr = 0; dr < EqpDrVal.length; dr++) {
        let EqpDrIndx = this.shotdivision[0].equipments.direction.options.findIndex(x => x.name === EqpDrVal[dr]);
        this.shotdivision[0].equipments.direction.options[EqpDrIndx].checked = true;
      }
      
      // EQUIPMENT -- [TRACKS - CHECKBOX]
      for(let trk = 0; trk < EqpTrVal.length; trk++) {
        let EqpTrkIndx = this.shotdivision[0].equipments.tracks.options.findIndex(x => x.name === EqpTrVal[trk]);
        this.shotdivision[0].equipments.tracks.options[EqpTrkIndx].checked = true;
      }
      
      // LENS -- [ANGLE OF VIEW - CHECKBOX]
      for(let vw = 0; vw < LnsVwVal.length; vw++) {
        let LnsViewIndx = this.shotdivision[0].lens.angleofview.options.findIndex(x => x.name === LnsVwVal[vw]);
        this.shotdivision[0].lens.angleofview.options[LnsViewIndx].checked = true;
      }
      
      // LENS -- [PRIMES - CHECKBOX]
      for(let prm = 0; prm < LnsPrVal.length; prm++) {
        let LnsPrimesIndx = this.shotdivision[0].lens.primes.options.findIndex(x => x.name === LnsPrVal[prm]);
        this.shotdivision[0].lens.primes.options[LnsPrimesIndx].checked = true;
      }
      
      // SPECIAL EQUIPMENT -- [SPECIAL EQUIPMENT - CHECKBOX]
      for(let spleqp = 0; spleqp < SpEqpVal.length; spleqp++) {
        let SplEqpIndx = this.shotdivision[0].specialequipments.options.findIndex(x => x.name === SpEqpVal[spleqp]);
        this.shotdivision[0].specialequipments.options[SplEqpIndx].checked = true;
      }

    }
  }

  ngAfterViewChecked() {
    this.cdRef.detectChanges();
  }
  
  loadEditData(EditData) {
    alert(EditData.shotType.shotsize.closeups.options[0]);
    this.inputshotsize.nativeElement.value(EditData.shotType.shotsize.closeups.options[0]);

  }
  focusinput(event, content) {


    var arrlist = ['Shotsize','ShotType','Movement','vfx','camera','equipments','lens','framerate','specialequipments'];
    var values = "";
    // var i = 0;
    // let shotTitle = [];
    // var el = document.createElement('div');
    if (content == 'Shotsize') { $('.Shotsize').css('display', 'block'); }
    else if (content == 'ShotType') { $('.ShotType').css({ 'display': 'block', 'width': '60%' }); }
    else if (content == 'Movement') { $('.Movement').css({ 'display': 'block' }); }
    else if (content == 'vfx') { $('.vfx').css({ 'display': 'block' }); }
    else if (content == 'camera') { $('.camera').css({ 'display': 'block' }); }
    else if (content == 'equipments') { $('.equipments').css({ 'display': 'block' }); }
    else if (content == 'lens') { $('.lens').css({ 'display': 'block', 'width': '63%' }); }
    else if (content == 'framerate') { $('.framerate').css({ 'display': 'block', 'width': '54%' }); }
    else if (content == 'specialequipments') { $('.specialequipments').css({ 'display': 'block', 'width': '39%' }); }

    for (var i = 0; i < arrlist.length; i++) {
      values = arrlist[i];

      if(content != values){
        console.log(values,'-',content);
        $('.'+values).css('display', 'none');
      }
    }
    // for (i = 0; i < this.shots.length; i++) {
    //   var div = "<div class='cs_title' id='" + i + "' (click)='HighlightSD(" + i + ")'>" + this.shots[i].shot + "</div>";

    //   shotTitle.push(div);
    // }
    // console.log(shotTitle.toString())
    // el.innerHTML = shotTitle.toString();



  }


  // onBlurMethod(event, content){

  //   if (content == 'Shotsize') { $('.Shotsize').css('display', 'none'); }
  //   else if (content == 'ShotType') { $('.ShotType').css({ 'display': 'none', 'width': '60%' }); }
  //   else if (content == 'Movement') { $('.Movement').css({ 'display': 'none' }); }
  //   else if (content == 'vfx') { $('.vfx').css({ 'display': 'none' }); }
  //   else if (content == 'camera') { $('.camera').css({ 'display': 'none' }); }
  //   else if (content == 'equipments') { $('.equipments').css({ 'display': 'none' }); }
  //   else if (content == 'lens') { $('.lens').css({ 'display': 'none', 'width': '63%' }); }
  //   else if (content == 'framerate') { $('.framerate').css({ 'display': 'none', 'width': '54%' }); }
  //   else if (content == 'specialequipments') { $('.specialequipments').css({ 'display': 'none', 'width': '39%' }); }

  // }


  closepop(content) {
    if (content == 'Shotsize') {

      $('.Shotsize').css('display', 'none');

    }
    else if (content == 'ShotType') { $('.ShotType').css('display', 'none'); }
    else if (content == 'Movement') { $('.Movement').css('display', 'none'); }
    else if (content == 'vfx') { $('.vfx').css({ 'display': 'none' }); }
    else if (content == 'camera') { $('.camera').css({ 'display': 'none' }); }
    else if (content == 'equipments') { $('.equipments').css({ 'display': 'none' }); }
    else if (content == 'lens') { $('.lens').css({ 'display': 'none' }); }
    else if (content == 'framerate') { $('.framerate').css({ 'display': 'none' }); }
    else if (content == 'specialequipments') { $('.specialequipments').css({ 'display': 'none' }); }
  }

  changecamera(event, classnam) {
    console.log(event.checked);
    console.log((<HTMLInputElement>document.getElementById(classnam)).value);
    var name = (<HTMLInputElement>document.getElementById(classnam)).value;
    if (event.checked == true && name != "") {

    }
  }

  changecust(event, classnam) {

    var name = (<HTMLInputElement>document.getElementById(classnam)).value;
    if (event.checked == true && name != "undefined" && name != "") {



      if (classnam == 'custShotType') {
        ShotType = name;
      }
      else if (classnam == 'custvfx') {
        vfx = name
      }
      else if (classnam == 'custcamera') {
        camera = name
      }
      else if (classnam == 'custequipments') {
        equipments = name
      }
      else if (classnam == 'custlens') {
        lens = name
      }
      else if (classnam == 'custspecialequipments') {
        specialequipments = name
      }


    }
  }



  submitclose() {
    
    if (this.DataMode == 'Edit') {
      // EDIT EXISTING SHOT
      let InpCamera = [];
      let InpFraming = [];
      let InpDutchAng = [];
      let InpFocus = [];
      let InpVFX = [];
      let InpCam = [];
      let InpEqpMech = [];
      let InpEqpDir = [];
      let InpEqpTrack = [];
      let InpLnsVw = [];
      let InpLnsPrm = [];
      let InpSplEqp = [];

      let CloseUps = this.selectedText.shotType.shotsize.closeups.options[0];
      let Longshots = this.selectedText.shotType.shotsize.longshots.options[0];
      let Mediumshots = this.selectedText.shotType.shotsize.mediumshots.options[0];
      let Customshots = this.selectedText.shotType.shotsize.custom[0];
      let MovementSht = this.selectedText.shotType.movement.cameramovement.options[0];
      let FrameRate = this.selectedText.shotType.framerate.framerate.options[0];
      let ShotSound = this.selectedText.shotType.Sound;
      let ShotLight = this.selectedText.shotType.Lighting;
      let ShotSubj = this.selectedText.shotType.Subject;
      let ShotDescr = this.selectedText.shotType.ShotDescription;
      let ShotPrepTime = this.selectedText.shotType.preptime;
      let ShotTime = this.selectedText.shotType.shottime;
      
      this.selectedText.shotType.shottype.cameraheight.options[0].forEach(function (value, index) { InpCamera.push(value); });  
      
      
      // SHOT SIZE -- CLOSE-UPS
      if(this.ShotSize_CloseUps != '') {
        CloseUps = this.ShotSize_CloseUps;
        Mediumshots = '';
        Longshots = '';
      }
      
      // SHOT SIZE -- LONG SHOTS
      if(this.ShotSize_LongShot != '') {
        Longshots = this.ShotSize_LongShot;
        CloseUps = '';
        Mediumshots = '';
      }
      
      // SHOT SIZE -- MEDIUM SHOTS
      if(this.ShotSize_MediumShot != '') {
        Mediumshots = this.ShotSize_MediumShot;
        CloseUps = '';
        Longshots = '';
      }
      
      // SHOT SIZE -- CUSTOM SHOTS
      if(this.FormShotsize.value.shotsize_custom != '') 
        Customshots = this.FormShotsize.value.shotsize_custom;

      
      // MOVEMENT
      if(this.FormMovement.value.Movement_cameramovement != '') 
        MovementSht = this.FormMovement.value.Movement_cameramovement;
      
      // FRAMERATE
      if(this.FormMovement.value.Movement_cameramovement != '') 
        FrameRate = this.Formframerate.value.framerate_framerate;
      
      // SHOT DESCRIPTION
      if(this.shotsizedesc.nativeElement.value != '') 
        ShotDescr = this.shotsizedesc.nativeElement.value;
      
        // SUBJECT
      if(this.Subject.nativeElement.value != '') 
        ShotSubj = this.Subject.nativeElement.value;

      // SOUND
      if(this.Sound.nativeElement.value != '') 
        ShotSound = this.Sound.nativeElement.value;

      // LIGHTING
      if(this.Lighting.nativeElement.value != '') 
        ShotLight = this.Lighting.nativeElement.value;

      // PREPRATION TIME
      if(this.pretime.nativeElement.value != '') 
        ShotPrepTime = this.pretime.nativeElement.value;

      // SHOT TIME
      if(this.shottime.nativeElement.value != '') 
        ShotTime = this.shottime.nativeElement.value;
        

      // SHOT TYPE -- CAMERA HEIGHT
      const shottypeCameraheight = this.FormShotType.value.ShotType_cameraheight
        .map((checked, i) => checked ? this.cameraheight_arr[i].name : null)
        .filter(v => v !== null);
      let FinshottypeCameraheight = shottypeCameraheight.concat(InpCamera);           // MERGE TWO ARRAYS
      FinshottypeCameraheight = [...new Set([...shottypeCameraheight,...InpCamera])]; // MERGE & REMOVES DUPLICATES
      
      // SHOT TYPE -- FRAMING
      const shottypeFraming = this.FormShotType.value.ShotType_framing
        .map((checked, i) => checked ? this.framing_arr[i].name : null)
        .filter(v => v !== null);
      let FinshottypeFraming = shottypeFraming.concat(InpFraming);           // MERGE TWO ARRAYS
      FinshottypeFraming = [...new Set([...shottypeFraming,...InpFraming])]; // MERGE & REMOVES DUPLICATES

      // SHOT TYPE -- DUTCH ANGLE
      const shottypeDutchangle = this.FormShotType.value.ShotType_dutchangle
        .map((checked, i) => checked ? this.dutchangle_arr[i].name : null)
        .filter(v => v !== null);
      let FinshottypeDutchAng = shottypeDutchangle.concat(InpDutchAng);           // MERGE TWO ARRAYS
      FinshottypeDutchAng = [...new Set([...shottypeDutchangle,...InpDutchAng])]; // MERGE & REMOVES DUPLICATES

      // SHOT TYPE -- FOCUS
      const shottypeFocusDof = this.FormShotType.value.ShotType_Focus_DOF
        .map((checked, i) => checked ? this.focus_dof_arr[i].name : null)
        .filter(v => v !== null);
      let FinshottypeFocus = shottypeFocusDof.concat(InpFocus);           // MERGE TWO ARRAYS
      FinshottypeFocus = [...new Set([...shottypeFocusDof,...InpFocus])]; // MERGE & REMOVES DUPLICATES


      // VFX
      const FormVFX = this.Formvfx.value.vfx_vfx
        .map((checked, i) => checked ? this.vfx_vfx_vfx[i].name : null)
        .filter(v => v !== null);
      let FinVFX = FormVFX.concat(InpVFX);           // MERGE TWO ARRAYS
      FinVFX = [...new Set([...FormVFX,...InpVFX])]; // MERGE & REMOVES DUPLICATES
      
      // CAM A, CAM B..
      const FormCamera = this.Formcamera.value.camera_camera
        .map((checked, i) => checked ? this.camera_arr[i].name : null)
        .filter(v => v !== null);
      let FinCamera = FormCamera.concat(InpCam);           // MERGE TWO ARRAYS
      FinCamera = [...new Set([...FormCamera,...InpCam])]; // MERGE & REMOVES DUPLICATES

      
      // EQUIPMENTS -- MECHANISM
      const equipmentsMechanism = this.Formequipments.value.equipments_mechanism
        .map((checked, i) => checked ? this.mechanism_arr[i].name : null)
        .filter(v => v !== null);
      let FinEqpMech = equipmentsMechanism.concat(InpEqpMech);           // MERGE TWO ARRAYS
      FinEqpMech = [...new Set([...equipmentsMechanism,...InpEqpMech])]; // MERGE & REMOVES DUPLICATES

      // EQUIPMENTS -- DIRECTION
      const equipmentsDirection = this.Formequipments.value.equipments_direction
        .map((checked, i) => checked ? this.direction_arr[i].name : null)
        .filter(v => v !== null);
      let FinEqpDir = equipmentsDirection.concat(InpEqpDir);           // MERGE TWO ARRAYS
      FinEqpDir = [...new Set([...equipmentsDirection,...InpEqpDir])]; // MERGE & REMOVES DUPLICATES

      // EQUIPMENTS -- TRACKS
      const equipmentsTracks = this.Formequipments.value.equipments_tracks
        .map((checked, i) => checked ? this.tracks_arr[i].name : null)
        .filter(v => v !== null);
      let FinEqpTrack = equipmentsTracks.concat(InpEqpTrack);           // MERGE TWO ARRAYS
      FinEqpTrack = [...new Set([...equipmentsTracks,...InpEqpTrack])]; // MERGE & REMOVES DUPLICATES

      
      // LENS -- ANGLE OF VIEW
      const lensAngleofview = this.Formlens.value.lens_angleofview
        .map((checked, i) => checked ? this.angleofview_arr[i].name : null)
        .filter(v => v !== null);
      let FinLensView = lensAngleofview.concat(InpLnsVw);           // MERGE TWO ARRAYS
      FinLensView = [...new Set([...lensAngleofview,...InpLnsVw])]; // MERGE & REMOVES DUPLICATES

      // LENS -- PRIMES
      const lensPrimes = this.Formlens.value.lens_primes
        .map((checked, i) => checked ? this.primes_arr[i].name : null)
        .filter(v => v !== null);
      let FinLensPrime = lensPrimes.concat(InpLnsPrm);           // MERGE TWO ARRAYS
      FinLensPrime = [...new Set([...lensPrimes,...InpLnsPrm])]; // MERGE & REMOVES DUPLICATES

      // SPECIAL EQUIPMENT
      const specialEquipments = this.Formspecialequipments.value.specialequipments_specialequipments
        .map((checked, i) => checked ? this.specialequipments_arr[i].name : null)
        .filter(v => v !== null);
      let FinSplEqp = specialEquipments.concat(InpSplEqp);           // MERGE TWO ARRAYS
      FinSplEqp = [...new Set([...specialEquipments,...InpSplEqp])]; // MERGE & REMOVES DUPLICATES

      // UPDATING THE SHOT TYPE
      let updshotdivision = [{

        shotsize: {
          closeups: {
            title: "CLOSE_UPS",
            options: [CloseUps]
          },
          longshots: {
            title: "LONG SHOTS",
            options: [Longshots]
          },
          mediumshots: {
            title: "MEDIUM SHOTS",
            options: [Mediumshots]
          },
          custom: [Customshots]
        },
        shottype: {
          cameraheight: {
            title: "CAMERA HEIGHT",
            options: [FinshottypeCameraheight]
          },
          framing: {
            title: "FRAMING",
            options: [FinshottypeFraming]
          },
          dutchangle: {
            title: "DUTCH ANGLE",
            options: [FinshottypeDutchAng]
          },
          focus_dof: {
            title: "FOCUS / DOF",
            options: [FinshottypeFocus]
          },
          custom: ''
        },
        movement:
        {
          cameramovement: {
            title: "CAMERA MOVEMENT",
            options: [MovementSht]
          },
          custom: [this.FormMovement.value.Movement_custom]
        },
        vfx:
        {
          vfx: {
            title: "VFX",
            options: [FinVFX]
          },
          custom: ''
        },
        camera:
        {
          camera: {
            title: "CAMERA",
            options: [FinCamera]
          },
          custom: ''
        },
        equipments:
        {
          mechanism: {
            title: "MECHANISM",
            options: [FinEqpMech]
          },
          direction: {
            title: "DIRECTION",
            options: [FinEqpDir]
          },
          tracks: {
            title: "TRACKS",
            options: [FinEqpTrack]
          },
          custom: ''
        },
        lens:
        {
          angleofview: {
            title: "ANGLE OF VIEW",
            options: [FinLensView]
          },
          primes: {
            title: "PRIMES",
            options: [FinLensPrime]
          }
        },
        framerate:
        {
          framerate: {
            title: "FRAME RATE",
            options: [FrameRate]
          },
          custom: [this.Formframerate.value.framerate_custom]
        },
        specialequipments:
        {
          title: "SPECIAL EQUIPMENT",
          options: [FinSplEqp]
        },
        ShotDescription: ShotDescr,
        Subject: ShotSubj,
        Sound: ShotSound,
        Lighting: ShotLight,
        preptime: ShotPrepTime,
        shottime: ShotTime
      }];

      console.log("Printing Final ShotDivision: ", updshotdivision);
      this.activeModal.close(updshotdivision);

    } else {
      
      // ADD NEW SHOT
      const Formvfx = this.Formvfx.value.vfx_vfx
      .map((checked, i) => checked ? this.vfx_vfx_vfx[i].name : null)
      .filter(v => v !== null);

      const Formcamera = this.Formcamera.value.camera_camera
        .map((checked, i) => checked ? this.camera_arr[i].name : null)
        .filter(v => v !== null);

      const equipments_mechanism = this.Formequipments.value.equipments_mechanism
        .map((checked, i) => checked ? this.mechanism_arr[i].name : null)
        .filter(v => v !== null);
      const equipments_direction = this.Formequipments.value.equipments_direction
        .map((checked, i) => checked ? this.direction_arr[i].name : null)
        .filter(v => v !== null);

      const equipments_tracks = this.Formequipments.value.equipments_tracks
        .map((checked, i) => checked ? this.tracks_arr[i].name : null)
        .filter(v => v !== null);

      const lens_angleofview = this.Formlens.value.lens_angleofview
        .map((checked, i) => checked ? this.angleofview_arr[i].name : null)
        .filter(v => v !== null);
      const lens_primes = this.Formlens.value.lens_primes
        .map((checked, i) => checked ? this.primes_arr[i].name : null)
        .filter(v => v !== null);

      const specialequipments_specialequipments = this.Formspecialequipments.value.specialequipments_specialequipments
        .map((checked, i) => checked ? this.specialequipments_arr[i].name : null)
        .filter(v => v !== null);

      const shottype_cameraheight = this.FormShotType.value.ShotType_cameraheight
        .map((checked, i) => checked ? this.cameraheight_arr[i].name : null)
        .filter(v => v !== null);
      const shottype_framing = this.FormShotType.value.ShotType_framing
        .map((checked, i) => checked ? this.framing_arr[i].name : null)
        .filter(v => v !== null);
      const shottype_dutchangle = this.FormShotType.value.ShotType_dutchangle
        .map((checked, i) => checked ? this.dutchangle_arr[i].name : null)
        .filter(v => v !== null);
      const shottype_focus_dof = this.FormShotType.value.ShotType_Focus_DOF
        .map((checked, i) => checked ? this.focus_dof_arr[i].name : null)
        .filter(v => v !== null);


      console.log(ShotType, vfx, camera, equipments, lens, specialequipments);

      let ShotData = []
      ShotData.push(
        { key: 'ShotType_cameraheight', value: shottype_cameraheight },
        { key: 'shottype_framing', value: shottype_framing },
        { key: 'shottype_dutchangle', value: shottype_dutchangle },
        { key: 'shottype_focus_dof', value: shottype_focus_dof },
        { key: 'FormShotsize', value: this.FormShotsize.value },
        { key: 'FormMovement', value: this.FormMovement.value },
        { key: 'Formframerate', value: this.Formframerate.value },
        { key: 'Formvfx', value: Formvfx },
        { key: 'Formcamera', value: Formcamera },
        { key: 'equipments_mechanism', value: equipments_mechanism },
        { key: 'equipments_direction', value: equipments_direction },
        { key: 'equipments_tracks', value: equipments_tracks },
        { key: 'lens_angleofview', value: lens_angleofview },
        { key: 'lens_primes', value: lens_primes },
        { key: 'specialequipments', value: specialequipments_specialequipments },
        { key: 'Shot Description', value: this.shotsizedesc.nativeElement.value },
        { key: 'Subject', value: this.Subject.nativeElement.value },
        { key: 'Sound', value: this.Sound.nativeElement.value },
        { key: 'Lighting', value: this.Lighting.nativeElement.value },
        { key: 'preptime', value: this.pretime.nativeElement.value },
        { key: 'shottime', value: this.shottime.nativeElement.value },

      );


      let shotdivision = [{

        shotsize: {
          closeups: {
            title: "CLOSE_UPS",
            options: [this.ShotSize_CloseUps]
            // options: [this.FormShotsize.value.shotsize_closeups]
          },
          longshots: {
            title: "LONG SHOTS",
            options: [this.ShotSize_LongShot]
            // options: [this.FormShotsize.value.shotsize_longshots]
          },
          mediumshots: {
            title: "MEDIUM SHOTS",
            options: [this.ShotSize_MediumShot]
            // options: [this.FormShotsize.value.shotsize_mediumshots]
          },
          custom: [this.FormShotsize.value.shotsize_custom]
        },
        shottype: {
          cameraheight: {
            title: "CAMERA HEIGHT",
            options: [shottype_cameraheight]
          },
          framing: {
            title: "FRAMING",
            options: [shottype_framing]
          },
          dutchangle: {
            title: "DUTCH ANGLE",
            options: [shottype_dutchangle]
          },
          focus_dof: {
            title: "FOCUS / DOF",
            options: [shottype_focus_dof]
          },
          custom: ''
        },
        movement:
        {
          cameramovement: {
            title: "CAMERA MOVEMENT",
            options: [this.FormMovement.value.Movement_cameramovement]
          },
          custom: [this.FormMovement.value.Movement_custom]
        },
        vfx:
        {
          vfx: {
            title: "VFX",
            options: [Formvfx]
          },
          custom: ''
        },
        camera:
        {
          camera: {
            title: "CAMERA",
            options: [Formcamera]
          },
          custom: ''
        },
        equipments:
        {
          mechanism: {
            title: "MECHANISM",
            options: [equipments_mechanism]
          },
          direction: {
            title: "DIRECTION",
            options: [equipments_direction]
          },
          tracks: {
            title: "TRACKS",
            options: [equipments_tracks]
          },
          custom: ''
        },
        lens:
        {
          angleofview: {
            title: "ANGLE OF VIEW",
            options: [lens_angleofview]
          },
          primes: {
            title: "PRIMES",
            options: [lens_primes]
          }
        },
        framerate:
        {
          framerate: {
            title: "FRAME RATE",
            options: [this.Formframerate.value.framerate_framerate]
          },
          custom: [this.Formframerate.value.framerate_custom]
        },
        specialequipments:
        {
          title: "SPECIAL EQUIPMENT",
          options: [specialequipments_specialequipments]
        },
        ShotDescription: this.shotsizedesc.nativeElement.value,
        Subject: this.Subject.nativeElement.value,
        Sound: this.Sound.nativeElement.value,
        Lighting: this.Lighting.nativeElement.value,
        preptime: this.pretime.nativeElement.value,
        shottime: this.shottime.nativeElement.value

      }];
      let pushing = [];
      pushing.push(shotdivision);

      // console.log('ShotData', ShotData)

      var passData = shotdivision;
      this.activeModal.close(passData);
    }


    
  }


  checkState(el, type) {
    //ONLY CSS ADDING BY HARI
    let shottype = [];
    console.log('el.value',el.value);
    
    if (type == 'Shotsize_CloseUps') {
      this.ShotSize_MediumShot = "";
      this.ShotSize_LongShot = "";
      this.ShotSize_CloseUps = el.value;

      this.inputshotsize.nativeElement.value = el.value;
      $('.Shotsize').css({ 'display': 'none' });
    } else if (type == 'Shotsize_MediumShots') {
      this.ShotSize_CloseUps = "";
      this.ShotSize_LongShot = "";
      this.ShotSize_MediumShot = el.value;
      
      this.inputshotsize.nativeElement.value = el.value;
      $('.Shotsize').css({ 'display': 'none' });
    } else if (type == 'Shotsize_LongShots') {
      this.ShotSize_CloseUps = "";
      this.ShotSize_MediumShot = "";
      this.ShotSize_LongShot = el.value;
      
      this.inputshotsize.nativeElement.value = el.value;
      $('.Shotsize').css({ 'display': 'none' });
    }
    // if (type == 'Shotsize') {
      //   this.inputshotsize.nativeElement.value = el.value;
      // }
      if (type == 'movement') {
        this.inputmovement.nativeElement.value = el.value;
        $('.Movement').css({ 'display': 'none' });
      }
      if (type == 'framerate') {
        this.inputframerate.nativeElement.value = el.value;
        $('.framerate').css({ 'display': 'none' });
    }

    setTimeout(() => {
      if (this.currentCheckedValue && this.currentCheckedValue === el.value) {
        console.log(el.value)
        el.checked = false;
        this.ren.removeClass(el['_elementRef'].nativeElement, 'cdk-focused');
        this.ren.removeClass(el['_elementRef'].nativeElement, 'cdk-program-focused');
        this.currentCheckedValue = null;
      } else {
        this.currentCheckedValue = el.value
        console.log(el.value)
      }
    })

  }

  onCheckboxChagen(event, type) {

    if (type == 'ShotType') {

      if (event.checked) { IpShotType.push(event.value); }
      if (!event.checked) {
        let index = IpShotType.indexOf(event.value);
        if (index > -1) { IpShotType.splice(index, 1); }
      }
      // var uniqueNames = [];
      // $.each(this.IpShotType, function (i, el) {
      //   if ($.inArray(el, uniqueNames) === -1) uniqueNames.push(el);
      // });

      this.inputShotType.nativeElement.value = IpShotType.join(" / ")
      console.log('this.inputShotType.nativeElement.value',this.inputShotType.nativeElement.value)
      console.log('this.inputShotType.nativeElement.value',event)
    }
    if (type == 'vfx') {
      if (event.checked) { Ipvfx.push(event.value); }
      if (!event.checked) {
        let index = Ipvfx.indexOf(event.value);
        if (index > -1) { Ipvfx.splice(index, 1); }
      }
      this.inputvfx.nativeElement.value = Ipvfx.join(" / ")
    }

    console.log(this.inputvfx.nativeElement.value);
    
    if (type == 'camera') {
      if (event.checked) { Ipcamera.push(event.value); }
      if (!event.checked) {
        let index = Ipcamera.indexOf(event.value);
        if (index > -1) { Ipcamera.splice(index, 1); }
      }
      this.inputcamera.nativeElement.value = Ipcamera.join(" / ")
    }
    if (type == 'equipments') {
      if (event.checked) { IpEquip.push(event.value); }
      if (!event.checked) {
        let index = IpEquip.indexOf(event.value);
        if (index > -1) { IpEquip.splice(index, 1); }
      }
      this.inputEquipment.nativeElement.value = IpEquip.join(" / ")
    }
    if (type == 'lens') {
      if (event.checked) { Iplens.push(event.value); }
      if (!event.checked) {
        let index = Iplens.indexOf(event.value);
        if (index > -1) { Iplens.splice(index, 1); }
      }
      this.inputLens.nativeElement.value = Iplens.join(" / ")
    }
    if (type == 'specialequipments') {
      if (event.checked) { IpSplequip.push(event.value); }
      if (!event.checked) {
        let index = IpSplequip.indexOf(event.value);
        if (index > -1) { IpSplequip.splice(index, 1); }
      }
      this.inputsplequip.nativeElement.value = IpSplequip.join(" / ")
    }


    console.log(SDdata);
  }

  onKey(get, id) { get.value = $('#' + id).val(); get.disabled = false; }
  focus(get, id) {
    if ($('#' + id).val() == '') {
      get.disabled = true;
      get.checked = false;
    }
  }

  ChangeEvents(){
    console.log("Printing details")
    $('.Shotsize').css({'display':'none'})
  }

  radioChange(event) {
    // var obj = this.someName.filter(x => x.id == data.id)[0];
    console.log(event);
    // obj.selected = event.value;
    // console.log(this.finalArray.some(x => x.id == data.id))
    // if (!this.finalArray.some(x => x.id == data.id)) {
    //   this.finalArray.push(obj);
    // }
  }

  // onCheckChange(event, formname){
  //   console.log(event.checked,event)
  //   const formArray: FormArray = this.FormShotType.get('ShotType_cameraheight') as FormArray;

  //   /* Selected */
  //   if(event.checked){
  //     // Add a new control in the arrayForm
  //     // formArray.push(new FormControl(event.source.value));

  //     formArray.push(new FormControl(false));
  //   }
  //   /* unselected */
  //   else{
  //     // find the unselected element
  //     let i: number = 0;

  //     formArray.controls.forEach((ctrl: FormControl) => {
  //       if(ctrl.value == event.source.value) {
  //         // Remove the unselected element from the arrayForm
  //         formArray.removeAt(i);
  //         return;
  //       }

  //       i++;
  //     });
  //   }

  // }








}

function minSelectedCheckboxes(min = 1) {
  const validator: ValidatorFn = (formArray: FormArray) => {
    const totalSelected = formArray.controls
      .map(control => control.value)
      .reduce((prev, next) => next ? prev + next : prev, 0);
    return totalSelected >= min ? null : { required: true };
  };
  return validator;
}
