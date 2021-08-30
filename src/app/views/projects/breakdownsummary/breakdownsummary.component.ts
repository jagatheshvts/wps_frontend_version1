import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { NgbModal, ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import {ShareService} from '../../../share.service';
import { ProjectService } from '@app/shared/services/project.service';
import { BreakdownService } from '@app/shared/services/breakdown.service';
import { AuthService } from '@app/shared/services/auth.service';
import { EncrDecrService } from '@app/shared/services/encrypt.service';
// import { Router, ActivatedRoute } from '@angular/router';
import { environment } from '../../../../environments/environment';
import { DomSanitizer } from '@angular/platform-browser';
import { Router, ActivatedRoute } from '@angular/router';
import { debug } from 'console';
import {ThemePalette} from '@angular/material/core';
import jspdf from 'jspdf';
import html2canvas from 'html2canvas';

@Component({
  selector: 'app-breakdownsummary',
  templateUrl: './breakdownsummary.component.html',
  styleUrls: ['./breakdownsummary.component.scss']
})
export class BreakdownsummaryComponent implements OnInit {

  @ViewChild('myCanvas')
  myCanvas: ElementRef<HTMLCanvasElement>;

  @ViewChild('rightCanvas')
  rightCanvas: ElementRef<HTMLCanvasElement>;

  public context: CanvasRenderingContext2D;
  public context1: CanvasRenderingContext2D;


  @ViewChild('subpage')
  subpage: ElementRef; 

  popupOpened: boolean = false;

  title = 'story-writing';
  dbScenesObject: any;
  project_id: string = "";
  document_id: string = "";
  document_name: string = "";
  screenplay_id: string = "";
  loadEditor: boolean = false;
  userChanged: boolean = false;
  editorContent: string = "";
  charactersarr :any;
  moduleInnerLoading: boolean = false;

  summarray :any = [];
  infarray :any = [];
  selectedIndex: number;
  scenePageBreak: boolean=false
  sluglinePageBreak: boolean=false
  elements: boolean=false
  sceneInfo: boolean=false
  notes: boolean=false
  sl_scripts: boolean=true
  elm_extras: boolean=true
  elm_stunts: boolean=true
  elm_costumes: boolean=true
  elm_vechicles: boolean=true
  elm_props: boolean=true
  elm_makeup: boolean=true
  elm_sound: boolean=true
  elm_effects: boolean=true
  elm_equipment: boolean=true
  elm_dressing: boolean=true
  createdDate : any;
  documentName: any;
  sceneCount: any;
  scenesList: any;
  slugline_notes: any = [];
  slugline_synopsis: any = [];

  selectAllSlugline: boolean=true;
  ignoreSlugline: boolean=false;
  AllSluglines: any = [];
  // CheckedSlugline: boolean=true;

  el_extras :any = [];
  el_stunts :any = [];
  el_costumes :any = [];
  el_vechicles :any = [];
  el_props :any = [];
  el_makeup :any = [];
  el_sound :any = [];
  el_music :any = [];
  el_specialeffects :any = [];
  el_specialequipments :any = [];
  el_setdressing :any = [];
  SetDressing :any = [];

  ChkScDtl: any;
  ChkCstMem: any;
  ChkScNts: any;
  ChkScBrk: any;
  ChkSlBrk: any;
  ChkSlScrp: any;
//   scenesList:[
//       {
//         scenesList: [
//             {
//                 scene_id: "2924e13f-330d-438a-98f3-24f260f6bd02",
//                 locations: [
//                     "six people united and try to take revenge",
//                     "on the way find the president"
//                 ],
//                 characters: [
//                     "mat",
//                     "john",
//                     "frank",
//                     "kim"
//                 ],
//                 elements: [
//                     {
//                         castmembers: [
//                             "mat",
//                             "john"
//                         ]
//                     },
//                     {
//                         "props": [
//                             "take",
//                             "building",
//                             "acid"
//                         ]
//                     },
//                     {
//                         "extras": [
//                             "injuries"
//                         ]
//                     },
//                     {
//                         "stunts": [
//                             "bomb"
//                         ]
//                     }
//                 ],
//                 scene_heading: {
//                     div_id: "2924e13f-330d-438a-98f3-24f260f6bd02",
//                     class_name: "divblottype_6",
//                     offset_height: 48,
//                     type: "scenetitle",
//                     numbering: "1",
//                     "content": {
//                         "en": "six extreme and dangerous and talented people united"
//                     }
//                 },
//                 "scene_body": [
//                     {
//                         "slugline_id": "97f0c4fd-20de-4530-a40e-eab250694ff0",
//                         "slugline_locations": [
//                             "six people united and try to take revenge"
//                         ],
//                         "slugline_characters": [
//                             "mat",
//                             "john",
//                             "frank"
//                         ],
//                         "slugline_elements": [
//                             {
//                                 "props": [
//                                     "building",
//                                     "acid"
//                                 ]
//                             },
//                             {
//                                 "stunts": [
//                                     "bomb"
//                                 ]
//                             }
//                         ],
//                         "slugline_elements_data": [
//                             {
//                                 "count": "1",
//                                 "name": "building",
//                                 "position": {
//                                     "length": 8,
//                                     "divId": "d4949984-3c41-4c38-ba0d-0d1b8eb7990e",
//                                     "offset": 33,
//                                     "variant": "building"
//                                 },
//                                 "id": "tag_c44f6800-0487-4938-9919-c3b8943aa837",
//                                 "selectedCategory": {
//                                     "id": 3,
//                                     "name": "Props",
//                                     "color": "#CE5E43"
//                                 }
//                             },
//                             {
//                                 "count": "1",
//                                 "name": "acid",
//                                 "position": {
//                                     "length": 4,
//                                     "divId": "0272abdb-463c-4600-80d0-4626a69d3fae",
//                                     "offset": 136,
//                                     "variant": "acid"
//                                 },
//                                 "id": "tag_00fe681a-31ae-4565-8b45-ffd433869456",
//                                 "selectedCategory": {
//                                     "id": 3,
//                                     "name": "Props",
//                                     "color": "#CE5E43"
//                                 }
//                             },
//                             {
//                                 "count": "1",
//                                 "name": "bomb",
//                                 "position": {
//                                     "length": 4,
//                                     "divId": "0272abdb-463c-4600-80d0-4626a69d3fae",
//                                     "offset": 153,
//                                     "variant": "bomb"
//                                 },
//                                 "id": "tag_1ed08de7-f03d-4614-807e-8a545663c2fe",
//                                 "selectedCategory": {
//                                     "id": 8,
//                                     "name": "Stunts",
//                                     "color": "#F22348"
//                                 }
//                             }
//                         ],
//                         "slugline_heading": {
//                             "div_id": "97f0c4fd-20de-4530-a40e-eab250694ff0",
//                             "class_name": "divblottype_0",
//                             "offset_height": 48,
//                             "numbering": "1",
//                             "content": {
//                                 "en": "EXT. SIX PEOPLE UNITED AND TRY TO TAKE REVENGE - day"
//                             },
//                             "context": {
//                                 "en": "EXT."
//                             },
//                             "setting": {
//                                 "en": "SIX PEOPLE UNITED AND TRY TO TAKE REVENGE"
//                             },
//                             "sequence": {
//                                 "en": "day"
//                             }
//                         },
//                         "slugline_body": [
//                             {
//                                 "div_id": "0272abdb-463c-4600-80d0-4626a69d3fae",
//                                 "class_name": "divblottype_1",
//                                 "offset_height": 64,
//                                 "type": "action",
//                                 "lang": "en",
//                                 "charset": "utf8",
//                                 "dir": "ltr",
//                                 "omitted": false,
//                                 "locked": false,
//                                 "revision": "",
//                                 "content": {
//                                     "en": "six highly skilled people got united and trying to take revenge on president of small african country and the people got killed bcoz of acid attacck and bomb attack"
//                                 }
//                             },
//                             {
//                                 "div_id": "060df44d-7d68-4963-84dc-a2932edbc3e5",
//                                 "class_name": "divblottype_2",
//                                 "offset_height": 32,
//                                 "type": "character",
//                                 "lang": "en",
//                                 "charset": "utf8",
//                                 "dir": "ltr",
//                                 "omitted": false,
//                                 "locked": false,
//                                 "revision": "",
//                                 "content": {
//                                     "en": "mat"
//                                 }
//                             },
//                             {
//                                 "div_id": "f9e2c9ed-1b39-4de3-8776-1289f82b1954",
//                                 "class_name": "divblottype_4",
//                                 "offset_height": 16,
//                                 "type": "dialogue",
//                                 "lang": "en",
//                                 "charset": "utf8",
//                                 "dir": "ltr",
//                                 "omitted": false,
//                                 "locked": false,
//                                 "revision": "",
//                                 "content": {
//                                     "en": "the leader he is trying to take"
//                                 }
//                             },
//                             {
//                                 "div_id": "02ace677-8f27-4948-bc40-eff28da1377b",
//                                 "class_name": "divblottype_2",
//                                 "offset_height": 32,
//                                 "type": "character",
//                                 "lang": "en",
//                                 "charset": "utf8",
//                                 "dir": "ltr",
//                                 "omitted": false,
//                                 "locked": false,
//                                 "revision": "",
//                                 "content": {
//                                     "en": "john"
//                                 }
//                             },
//                             {
//                                 "div_id": "70fbfc2e-9f18-4c67-a1d6-421c2bec19f4",
//                                 "class_name": "divblottype_4",
//                                 "offset_height": 48,
//                                 "type": "dialogue",
//                                 "lang": "en",
//                                 "charset": "utf8",
//                                 "dir": "ltr",
//                                 "omitted": false,
//                                 "locked": false,
//                                 "revision": "",
//                                 "content": {
//                                     "en": "he is right hand to leader and very genuine to his leader he say what ever leader order him"
//                                 }
//                             },
//                             {
//                                 "div_id": "dd181878-bd9e-4564-8dc0-35158496b6f3",
//                                 "class_name": "divblottype_2",
//                                 "offset_height": 32,
//                                 "type": "character",
//                                 "lang": "en",
//                                 "charset": "utf8",
//                                 "dir": "ltr",
//                                 "omitted": false,
//                                 "locked": false,
//                                 "revision": "",
//                                 "content": {
//                                     "en": "frank"
//                                 }
//                             },
//                             {
//                                 "div_id": "fa5bb8af-c123-4513-95ed-7205f61bc54d",
//                                 "class_name": "divblottype_4",
//                                 "offset_height": 48,
//                                 "type": "dialogue",
//                                 "lang": "en",
//                                 "charset": "utf8",
//                                 "dir": "ltr",
//                                 "omitted": false,
//                                 "locked": false,
//                                 "revision": "",
//                                 "content": {
//                                     "en": "he is the best shooter in whole america and to replace lost member alpha brought to team"
//                                 }
//                             },
//                             {
//                                 "div_id": "d4949984-3c41-4c38-ba0d-0d1b8eb7990e",
//                                 "class_name": "divblottype_7",
//                                 "offset_height": 64,
//                                 "type": "note",
//                                 "lang": "en",
//                                 "charset": "utf8",
//                                 "dir": "ltr",
//                                 "omitted": false,
//                                 "locked": false,
//                                 "revision": "",
//                                 "content": {
//                                     "en": "this scene should shoot at empty building and need to shoot in top angle"
//                                 }
//                             }
//                         ],
//                         "slugline_htmlcontent": "<div class=\"divblottype_0\" id=\"97f0c4fd-20de-4530-a40e-eab250694ff0\" data-block=\"slugline\" data-slugline=\"1\" data-sceneslugnumber=\"1.1\">EXT. SIX PEOPLE UNITED AND TRY TO TAKE REVENGE - day</div><div class=\"divblottype_1\" id=\"0272abdb-463c-4600-80d0-4626a69d3fae\" data-block=\"action\">six highly skilled people got united and trying to take revenge on president of small african country and the people got killed bcoz of acid attacck and bomb attack</div><div class=\"divblottype_2\" id=\"060df44d-7d68-4963-84dc-a2932edbc3e5\" data-block=\"character\">mat</div><div class=\"divblottype_4\" id=\"f9e2c9ed-1b39-4de3-8776-1289f82b1954\" data-block=\"dialogue\">the leader he is trying to take</div><div class=\"divblottype_2\" id=\"02ace677-8f27-4948-bc40-eff28da1377b\" data-block=\"character\">john</div><div class=\"divblottype_4\" id=\"70fbfc2e-9f18-4c67-a1d6-421c2bec19f4\" data-block=\"dialogue\">he is right hand to leader and very genuine to his leader he say what ever leader order him</div><div class=\"divblottype_2\" id=\"dd181878-bd9e-4564-8dc0-35158496b6f3\" data-block=\"character\">frank</div><div class=\"divblottype_4\" id=\"fa5bb8af-c123-4513-95ed-7205f61bc54d\" data-block=\"dialogue\">he is the best shooter in whole america and to replace lost member alpha brought to team</div><div class=\"divblottype_7\" id=\"d4949984-3c41-4c38-ba0d-0d1b8eb7990e\" data-block=\"note\">this scene should shoot at empty building and need to shoot in top angle</div>",
//                         "slugline_breakdown_htmlcontent": "<div class=\"divblottype_0\" id=\"97f0c4fd-20de-4530-a40e-eab250694ff0\" data-block=\"slugline\" data-slugline=\"1\" data-sceneslugnumber=\"1.1\">EXT. SIX PEOPLE UNITED AND TRY TO TAKE REVENGE - day</div><div class=\"divblottype_1\" id=\"0272abdb-463c-4600-80d0-4626a69d3fae\" data-block=\"action\">six highly skilled people got united and trying to take revenge on president of small african country and the people got killed bcoz of <span class=\"with-highlight\" id=\"tag_00fe681a-31ae-4565-8b45-ffd433869456\" data-color=\"#CE5E43\" style=\"color: rgb(206, 94, 67); cursor: pointer;\">acid</span> attacck and <span class=\"with-highlight\" id=\"tag_1ed08de7-f03d-4614-807e-8a545663c2fe\" data-color=\"#F22348\" style=\"color: rgb(242, 35, 72); cursor: pointer;\">bomb</span> attack</div><div class=\"divblottype_2\" id=\"060df44d-7d68-4963-84dc-a2932edbc3e5\" data-block=\"character\">mat</div><div class=\"divblottype_4\" id=\"f9e2c9ed-1b39-4de3-8776-1289f82b1954\" data-block=\"dialogue\">the leader he is trying to take</div><div class=\"divblottype_2\" id=\"02ace677-8f27-4948-bc40-eff28da1377b\" data-block=\"character\">john</div><div class=\"divblottype_4\" id=\"70fbfc2e-9f18-4c67-a1d6-421c2bec19f4\" data-block=\"dialogue\">he is right hand to leader and very genuine to his leader he say what ever leader order him</div><div class=\"divblottype_2\" id=\"dd181878-bd9e-4564-8dc0-35158496b6f3\" data-block=\"character\">frank</div><div class=\"divblottype_4\" id=\"fa5bb8af-c123-4513-95ed-7205f61bc54d\" data-block=\"dialogue\">he is the best shooter in whole america and to replace lost member alpha brought to team</div><div class=\"divblottype_7\" id=\"d4949984-3c41-4c38-ba0d-0d1b8eb7990e\" data-block=\"note\">this scene should shoot at empty <span class=\"with-highlight\" id=\"tag_c44f6800-0487-4938-9919-c3b8943aa837\" data-color=\"#CE5E43\" style=\"color: rgb(206, 94, 67); cursor: pointer;\">building</span> and need to shoot in top angle</div>",
//                         "breakdown_reset": "N"
//                     },
//                     {
//                         "slugline_id": "8c4dc959-03be-44a8-a6c7-20ef1fe7614b",
//                         "slugline_locations": [
//                             "on the way find the president"
//                         ],
//                         "slugline_characters": [
//                             "john",
//                             "kim"
//                         ],
//                         "slugline_elements": [],
//                         "slugline_elements_data": [],
//                         "slugline_heading": {
//                             "div_id": "8c4dc959-03be-44a8-a6c7-20ef1fe7614b",
//                             "class_name": "divblottype_0",
//                             "offset_height": 48,
//                             "numbering": "2",
//                             "content": {
//                                 "en": "INT. ON THE WAY FIND THE PRESIDENT - night"
//                             },
//                             "context": {
//                                 "en": "INT."
//                             },
//                             "setting": {
//                                 "en": "ON THE WAY FIND THE PRESIDENT"
//                             },
//                             "sequence": {
//                                 "en": "night"
//                             }
//                         },
//                         "slugline_body": [
//                             {
//                                 "div_id": "33a83a11-16e6-47ab-acac-1ae9e9f0fe67",
//                                 "class_name": "divblottype_1",
//                                 "offset_height": 80,
//                                 "type": "action",
//                                 "lang": "en",
//                                 "charset": "utf8",
//                                 "dir": "ltr",
//                                 "omitted": false,
//                                 "locked": false,
//                                 "revision": "",
//                                 "content": {
//                                     "en": "one the team member got killed in car crash and in back his wife were is there got saved from the crash and team dumped his body in ocean because there or on high alert in the country"
//                                 }
//                             },
//                             {
//                                 "div_id": "30a4e404-9c32-40cd-9129-4f138db89341",
//                                 "class_name": "divblottype_2",
//                                 "offset_height": 32,
//                                 "type": "character",
//                                 "lang": "en",
//                                 "charset": "utf8",
//                                 "dir": "ltr",
//                                 "omitted": false,
//                                 "locked": false,
//                                 "revision": "",
//                                 "content": {
//                                     "en": "JOHN"
//                                 }
//                             },
//                             {
//                                 "div_id": "c74a3a00-483c-4fe9-b5f5-7d9e2e0dc395",
//                                 "class_name": "divblottype_4",
//                                 "offset_height": 32,
//                                 "type": "dialogue",
//                                 "lang": "en",
//                                 "charset": "utf8",
//                                 "dir": "ltr",
//                                 "omitted": false,
//                                 "locked": false,
//                                 "revision": "",
//                                 "content": {
//                                     "en": "the was driving the car suddenly a van came he hit the van"
//                                 }
//                             },
//                             {
//                                 "div_id": "6a798a89-9734-469c-9fc8-b5e445ca7788",
//                                 "class_name": "divblottype_2",
//                                 "offset_height": 32,
//                                 "type": "character",
//                                 "lang": "en",
//                                 "charset": "utf8",
//                                 "dir": "ltr",
//                                 "omitted": false,
//                                 "locked": false,
//                                 "revision": "",
//                                 "content": {
//                                     "en": "kim"
//                                 }
//                             },
//                             {
//                                 "div_id": "e3c09d52-054f-46c7-bea6-e91322187d33",
//                                 "class_name": "divblottype_4",
//                                 "offset_height": 32,
//                                 "type": "dialogue",
//                                 "lang": "en",
//                                 "charset": "utf8",
//                                 "dir": "ltr",
//                                 "omitted": false,
//                                 "locked": false,
//                                 "revision": "",
//                                 "content": {
//                                     "en": "who is sitting beside jim got saved with minor injuries"
//                                 }
//                             }
//                         ],
//                         "slugline_htmlcontent": "<div class=\"divblottype_0\" id=\"8c4dc959-03be-44a8-a6c7-20ef1fe7614b\" data-block=\"slugline\" data-slugline=\"2\" data-sceneslugnumber=\"1.2\">INT. ON THE WAY FIND THE PRESIDENT - night</div><div class=\"divblottype_1\" id=\"33a83a11-16e6-47ab-acac-1ae9e9f0fe67\" data-block=\"action\">one the team member got killed in car crash and in back his wife were is there got saved from the crash and team dumped his body in ocean because there or on high alert in the country</div><div class=\"divblottype_2\" id=\"30a4e404-9c32-40cd-9129-4f138db89341\" data-block=\"character\">JOHN</div><div class=\"divblottype_4\" id=\"c74a3a00-483c-4fe9-b5f5-7d9e2e0dc395\" data-block=\"dialogue\">the was driving the car suddenly a van came he hit the van</div><div class=\"divblottype_2\" id=\"6a798a89-9734-469c-9fc8-b5e445ca7788\" data-block=\"character\">kim</div><div class=\"divblottype_4\" id=\"e3c09d52-054f-46c7-bea6-e91322187d33\" data-block=\"dialogue\">who is sitting beside jim got saved with minor injuries</div>",
//                         "slugline_breakdown_htmlcontent": "<div class=\"divblottype_0\" id=\"8c4dc959-03be-44a8-a6c7-20ef1fe7614b\" data-block=\"slugline\" data-sceneslugnumber=\"1.2\" data-slugline=\"2\">INT. ON THE WAY FIND THE PRESIDENT - night</div><div class=\"divblottype_1\" id=\"33a83a11-16e6-47ab-acac-1ae9e9f0fe67\" data-block=\"action\">one the team member got killed in car crash and in back his wife were is there got saved from the crash and team dumped his body in ocean because there or on high alert in the country</div><div class=\"divblottype_2\" id=\"30a4e404-9c32-40cd-9129-4f138db89341\" data-block=\"character\">JOHN</div><div class=\"divblottype_4\" id=\"c74a3a00-483c-4fe9-b5f5-7d9e2e0dc395\" data-block=\"dialogue\">the was driving the car suddenly a van came he hit the van</div><div class=\"divblottype_2\" id=\"6a798a89-9734-469c-9fc8-b5e445ca7788\" data-block=\"character\">kim</div><div class=\"divblottype_4\" id=\"e3c09d52-054f-46c7-bea6-e91322187d33\" data-block=\"dialogue\">who is sitting beside jim got saved with minor injuries</div>",
//                         "breakdown_reset": "N"
//                     }
//                 ],
//                 "htmlcontent": "<div class=\"divblottype_6\" id=\"2924e13f-330d-438a-98f3-24f260f6bd02\" data-block=\"scenetitle\" data-scenetitle=\"1\">six extreme and dangerous and talented people united</div><div class=\"divblottype_0\" id=\"97f0c4fd-20de-4530-a40e-eab250694ff0\" data-block=\"slugline\" data-slugline=\"1\" data-sceneslugnumber=\"1.1\">EXT. SIX PEOPLE UNITED AND TRY TO TAKE REVENGE - day</div><div class=\"divblottype_1\" id=\"0272abdb-463c-4600-80d0-4626a69d3fae\" data-block=\"action\">six highly skilled people got united and trying to take revenge on president of small african country and the people got killed bcoz of acid attacck and bomb attack</div><div class=\"divblottype_2\" id=\"060df44d-7d68-4963-84dc-a2932edbc3e5\" data-block=\"character\">mat</div><div class=\"divblottype_4\" id=\"f9e2c9ed-1b39-4de3-8776-1289f82b1954\" data-block=\"dialogue\">the leader he is trying to take</div><div class=\"divblottype_2\" id=\"02ace677-8f27-4948-bc40-eff28da1377b\" data-block=\"character\">john</div><div class=\"divblottype_4\" id=\"70fbfc2e-9f18-4c67-a1d6-421c2bec19f4\" data-block=\"dialogue\">he is right hand to leader and very genuine to his leader he say what ever leader order him</div><div class=\"divblottype_2\" id=\"dd181878-bd9e-4564-8dc0-35158496b6f3\" data-block=\"character\">frank</div><div class=\"divblottype_4\" id=\"fa5bb8af-c123-4513-95ed-7205f61bc54d\" data-block=\"dialogue\">he is the best shooter in whole america and to replace lost member alpha brought to team</div><div class=\"divblottype_7\" id=\"d4949984-3c41-4c38-ba0d-0d1b8eb7990e\" data-block=\"note\">this scene should shoot at empty building and need to shoot in top angle</div><div class=\"divblottype_0\" id=\"8c4dc959-03be-44a8-a6c7-20ef1fe7614b\" data-block=\"slugline\" data-slugline=\"2\" data-sceneslugnumber=\"1.2\">INT. ON THE WAY FIND THE PRESIDENT - night</div><div class=\"divblottype_1\" id=\"33a83a11-16e6-47ab-acac-1ae9e9f0fe67\" data-block=\"action\">one the team member got killed in car crash and in back his wife were is there got saved from the crash and team dumped his body in ocean because there or on high alert in the country</div><div class=\"divblottype_2\" id=\"30a4e404-9c32-40cd-9129-4f138db89341\" data-block=\"character\">JOHN</div><div class=\"divblottype_4\" id=\"c74a3a00-483c-4fe9-b5f5-7d9e2e0dc395\" data-block=\"dialogue\">the was driving the car suddenly a van came he hit the van</div><div class=\"divblottype_2\" id=\"6a798a89-9734-469c-9fc8-b5e445ca7788\" data-block=\"character\">kim</div><div class=\"divblottype_4\" id=\"e3c09d52-054f-46c7-bea6-e91322187d33\" data-block=\"dialogue\">who is sitting beside jim got saved with minor injuries</div>"
//             }
//         ],
//         _id: "5fdd9bebd248125bd8caea3f",
//         userId: "5fdd95e4d248125bd8caea3d",
//         projectId: "5fdd9bdcd248125bd8caea3e",
//         documentname: "6 underground",
//         created_at: "2020-12-19T06:21:31.315Z",
//         updated_at: "2020-12-19T06:21:31.315Z",
//         __v: 0,
//         script_created_at: "2020-12-19",
//         script_created_by: "5fdd95e4d248125bd8caea3d"
//       }
//   ]

        // scenesList: [
        //     {
        //         scenesList: [
        //             {
        //                 scene_id: "2924e13f-330d-438a-98f3-24f260f6bd02",
        //                 locations: [
        //                     "six people united and try to take revenge",
        //                     "on the way find the president"
        //                 ],
        //                 characters: [
        //                     "mat",
        //                     "john",
        //                     "frank",
        //                     "kim"
        //                 ],
        //                 elements: [
        //                     {
        //                         castmembers: [
        //                             "mat",
        //                             "john"
        //                         ]
        //                     },
        //                     {
        //                         props: [
        //                             "take",
        //                             "building",
        //                             "acid"
        //                         ]
        //                     },
        //                     {
        //                         extras: [
        //                             "injuries"
        //                         ]
        //                     },
        //                     {
        //                         stunts: [
        //                             "bomb"
        //                         ]
        //                     }
        //                 ],
        //                 scene_heading: {
        //                     div_id: "2924e13f-330d-438a-98f3-24f260f6bd02",
        //                     class_name: "divblottype_6",
        //                     offset_height: 48,
        //                     type: "scenetitle",
        //                     numbering: "1",
        //                     content: {
        //                         en: "six extreme and dangerous and talented people united"
        //                     }
        //                 },
        //                 scene_body: [
        //                     {
        //                         slugline_id: "97f0c4fd-20de-4530-a40e-eab250694ff0",
        //                         slugline_locations: [
        //                             "six people united and try to take revenge"
        //                         ],
        //                         slugline_characters: [
        //                             "mat",
        //                             "john",
        //                             "frank"
        //                         ],
        //                         slugline_elements: [
        //                             {
        //                                 props: [
        //                                     "building",
        //                                     "acid"
        //                                 ]
        //                             },
        //                             {
        //                                 stunts: [
        //                                     "bomb"
        //                                 ]
        //                             }
        //                         ],
        //                         slugline_elements_data: [
        //                             {
        //                                 count: "1",
        //                                 name: "building",
        //                                 position: {
        //                                     length: 8,
        //                                     divId: "d4949984-3c41-4c38-ba0d-0d1b8eb7990e",
        //                                     offset: 33,
        //                                     variant: "building"
        //                                 },
        //                                 id: "tag_c44f6800-0487-4938-9919-c3b8943aa837",
        //                                 selectedCategory: {
        //                                     id: 3,
        //                                     name: "Props",
        //                                     color: "#CE5E43"
        //                                 }
        //                             },
        //                             {
        //                                 "count": "1",
        //                                 "name": "acid",
        //                                 "position": {
        //                                     "length": 4,
        //                                     "divId": "0272abdb-463c-4600-80d0-4626a69d3fae",
        //                                     "offset": 136,
        //                                     "variant": "acid"
        //                                 },
        //                                 "id": "tag_00fe681a-31ae-4565-8b45-ffd433869456",
        //                                 "selectedCategory": {
        //                                     "id": 3,
        //                                     "name": "Props",
        //                                     "color": "#CE5E43"
        //                                 }
        //                             },
        //                             {
        //                                 "count": "1",
        //                                 "name": "bomb",
        //                                 "position": {
        //                                     "length": 4,
        //                                     "divId": "0272abdb-463c-4600-80d0-4626a69d3fae",
        //                                     "offset": 153,
        //                                     "variant": "bomb"
        //                                 },
        //                                 "id": "tag_1ed08de7-f03d-4614-807e-8a545663c2fe",
        //                                 "selectedCategory": {
        //                                     "id": 8,
        //                                     "name": "Stunts",
        //                                     "color": "#F22348"
        //                                 }
        //                             }
        //                         ],
        //                         "slugline_heading": {
        //                             "div_id": "97f0c4fd-20de-4530-a40e-eab250694ff0",
        //                             "class_name": "divblottype_0",
        //                             "offset_height": 48,
        //                             "numbering": "1",
        //                             "content": {
        //                                 "en": "EXT. SIX PEOPLE UNITED AND TRY TO TAKE REVENGE - day"
        //                             },
        //                             "context": {
        //                                 "en": "EXT."
        //                             },
        //                             "setting": {
        //                                 "en": "SIX PEOPLE UNITED AND TRY TO TAKE REVENGE"
        //                             },
        //                             "sequence": {
        //                                 "en": "day"
        //                             }
        //                         },
        //                         "slugline_body": [
        //                             {
        //                                 "div_id": "0272abdb-463c-4600-80d0-4626a69d3fae",
        //                                 "class_name": "divblottype_1",
        //                                 "offset_height": 64,
        //                                 "type": "action",
        //                                 "lang": "en",
        //                                 "charset": "utf8",
        //                                 "dir": "ltr",
        //                                 "omitted": false,
        //                                 "locked": false,
        //                                 "revision": "",
        //                                 "content": {
        //                                     "en": "six highly skilled people got united and trying to take revenge on president of small african country and the people got killed bcoz of acid attacck and bomb attack"
        //                                 }
        //                             },
        //                             {
        //                                 "div_id": "060df44d-7d68-4963-84dc-a2932edbc3e5",
        //                                 "class_name": "divblottype_2",
        //                                 "offset_height": 32,
        //                                 "type": "character",
        //                                 "lang": "en",
        //                                 "charset": "utf8",
        //                                 "dir": "ltr",
        //                                 "omitted": false,
        //                                 "locked": false,
        //                                 "revision": "",
        //                                 "content": {
        //                                     "en": "mat"
        //                                 }
        //                             },
        //                             {
        //                                 "div_id": "f9e2c9ed-1b39-4de3-8776-1289f82b1954",
        //                                 "class_name": "divblottype_4",
        //                                 "offset_height": 16,
        //                                 "type": "dialogue",
        //                                 "lang": "en",
        //                                 "charset": "utf8",
        //                                 "dir": "ltr",
        //                                 "omitted": false,
        //                                 "locked": false,
        //                                 "revision": "",
        //                                 "content": {
        //                                     "en": "the leader he is trying to take"
        //                                 }
        //                             },
        //                             {
        //                                 "div_id": "02ace677-8f27-4948-bc40-eff28da1377b",
        //                                 "class_name": "divblottype_2",
        //                                 "offset_height": 32,
        //                                 "type": "character",
        //                                 "lang": "en",
        //                                 "charset": "utf8",
        //                                 "dir": "ltr",
        //                                 "omitted": false,
        //                                 "locked": false,
        //                                 "revision": "",
        //                                 "content": {
        //                                     "en": "john"
        //                                 }
        //                             },
        //                             {
        //                                 "div_id": "70fbfc2e-9f18-4c67-a1d6-421c2bec19f4",
        //                                 "class_name": "divblottype_4",
        //                                 "offset_height": 48,
        //                                 "type": "dialogue",
        //                                 "lang": "en",
        //                                 "charset": "utf8",
        //                                 "dir": "ltr",
        //                                 "omitted": false,
        //                                 "locked": false,
        //                                 "revision": "",
        //                                 "content": {
        //                                     "en": "he is right hand to leader and very genuine to his leader he say what ever leader order him"
        //                                 }
        //                             },
        //                             {
        //                                 "div_id": "dd181878-bd9e-4564-8dc0-35158496b6f3",
        //                                 "class_name": "divblottype_2",
        //                                 "offset_height": 32,
        //                                 "type": "character",
        //                                 "lang": "en",
        //                                 "charset": "utf8",
        //                                 "dir": "ltr",
        //                                 "omitted": false,
        //                                 "locked": false,
        //                                 "revision": "",
        //                                 "content": {
        //                                     "en": "frank"
        //                                 }
        //                             },
        //                             {
        //                                 "div_id": "fa5bb8af-c123-4513-95ed-7205f61bc54d",
        //                                 "class_name": "divblottype_4",
        //                                 "offset_height": 48,
        //                                 "type": "dialogue",
        //                                 "lang": "en",
        //                                 "charset": "utf8",
        //                                 "dir": "ltr",
        //                                 "omitted": false,
        //                                 "locked": false,
        //                                 "revision": "",
        //                                 "content": {
        //                                     "en": "he is the best shooter in whole america and to replace lost member alpha brought to team"
        //                                 }
        //                             },
        //                             {
        //                                 "div_id": "d4949984-3c41-4c38-ba0d-0d1b8eb7990e",
        //                                 "class_name": "divblottype_7",
        //                                 "offset_height": 64,
        //                                 "type": "note",
        //                                 "lang": "en",
        //                                 "charset": "utf8",
        //                                 "dir": "ltr",
        //                                 "omitted": false,
        //                                 "locked": false,
        //                                 "revision": "",
        //                                 "content": {
        //                                     "en": "this scene should shoot at empty building and need to shoot in top angle"
        //                                 }
        //                             }
        //                         ],
        //                         "slugline_htmlcontent": "<div class=\"divblottype_0\" id=\"97f0c4fd-20de-4530-a40e-eab250694ff0\" data-block=\"slugline\" data-slugline=\"1\" data-sceneslugnumber=\"1.1\">EXT. SIX PEOPLE UNITED AND TRY TO TAKE REVENGE - day</div><div class=\"divblottype_1\" id=\"0272abdb-463c-4600-80d0-4626a69d3fae\" data-block=\"action\">six highly skilled people got united and trying to take revenge on president of small african country and the people got killed bcoz of acid attacck and bomb attack</div><div class=\"divblottype_2\" id=\"060df44d-7d68-4963-84dc-a2932edbc3e5\" data-block=\"character\">mat</div><div class=\"divblottype_4\" id=\"f9e2c9ed-1b39-4de3-8776-1289f82b1954\" data-block=\"dialogue\">the leader he is trying to take</div><div class=\"divblottype_2\" id=\"02ace677-8f27-4948-bc40-eff28da1377b\" data-block=\"character\">john</div><div class=\"divblottype_4\" id=\"70fbfc2e-9f18-4c67-a1d6-421c2bec19f4\" data-block=\"dialogue\">he is right hand to leader and very genuine to his leader he say what ever leader order him</div><div class=\"divblottype_2\" id=\"dd181878-bd9e-4564-8dc0-35158496b6f3\" data-block=\"character\">frank</div><div class=\"divblottype_4\" id=\"fa5bb8af-c123-4513-95ed-7205f61bc54d\" data-block=\"dialogue\">he is the best shooter in whole america and to replace lost member alpha brought to team</div><div class=\"divblottype_7\" id=\"d4949984-3c41-4c38-ba0d-0d1b8eb7990e\" data-block=\"note\">this scene should shoot at empty building and need to shoot in top angle</div>",
        //                         "slugline_breakdown_htmlcontent": "<div class=\"divblottype_0\" id=\"97f0c4fd-20de-4530-a40e-eab250694ff0\" data-block=\"slugline\" data-slugline=\"1\" data-sceneslugnumber=\"1.1\">EXT. SIX PEOPLE UNITED AND TRY TO TAKE REVENGE - day</div><div class=\"divblottype_1\" id=\"0272abdb-463c-4600-80d0-4626a69d3fae\" data-block=\"action\">six highly skilled people got united and trying to take revenge on president of small african country and the people got killed bcoz of <span class=\"with-highlight\" id=\"tag_00fe681a-31ae-4565-8b45-ffd433869456\" data-color=\"#CE5E43\" style=\"color: rgb(206, 94, 67); cursor: pointer;\">acid</span> attacck and <span class=\"with-highlight\" id=\"tag_1ed08de7-f03d-4614-807e-8a545663c2fe\" data-color=\"#F22348\" style=\"color: rgb(242, 35, 72); cursor: pointer;\">bomb</span> attack</div><div class=\"divblottype_2\" id=\"060df44d-7d68-4963-84dc-a2932edbc3e5\" data-block=\"character\">mat</div><div class=\"divblottype_4\" id=\"f9e2c9ed-1b39-4de3-8776-1289f82b1954\" data-block=\"dialogue\">the leader he is trying to take</div><div class=\"divblottype_2\" id=\"02ace677-8f27-4948-bc40-eff28da1377b\" data-block=\"character\">john</div><div class=\"divblottype_4\" id=\"70fbfc2e-9f18-4c67-a1d6-421c2bec19f4\" data-block=\"dialogue\">he is right hand to leader and very genuine to his leader he say what ever leader order him</div><div class=\"divblottype_2\" id=\"dd181878-bd9e-4564-8dc0-35158496b6f3\" data-block=\"character\">frank</div><div class=\"divblottype_4\" id=\"fa5bb8af-c123-4513-95ed-7205f61bc54d\" data-block=\"dialogue\">he is the best shooter in whole america and to replace lost member alpha brought to team</div><div class=\"divblottype_7\" id=\"d4949984-3c41-4c38-ba0d-0d1b8eb7990e\" data-block=\"note\">this scene should shoot at empty <span class=\"with-highlight\" id=\"tag_c44f6800-0487-4938-9919-c3b8943aa837\" data-color=\"#CE5E43\" style=\"color: rgb(206, 94, 67); cursor: pointer;\">building</span> and need to shoot in top angle</div>",
        //                         "breakdown_reset": "N"
        //                     },
        //                     {
        //                         "slugline_id": "8c4dc959-03be-44a8-a6c7-20ef1fe7614b",
        //                         "slugline_locations": [
        //                             "on the way find the president"
        //                         ],
        //                         "slugline_characters": [
        //                             "john",
        //                             "kim"
        //                         ],
        //                         "slugline_elements": [],
        //                         "slugline_elements_data": [],
        //                         "slugline_heading": {
        //                             "div_id": "8c4dc959-03be-44a8-a6c7-20ef1fe7614b",
        //                             "class_name": "divblottype_0",
        //                             "offset_height": 48,
        //                             "numbering": "2",
        //                             "content": {
        //                                 "en": "INT. ON THE WAY FIND THE PRESIDENT - night"
        //                             },
        //                             "context": {
        //                                 "en": "INT."
        //                             },
        //                             "setting": {
        //                                 "en": "ON THE WAY FIND THE PRESIDENT"
        //                             },
        //                             "sequence": {
        //                                 "en": "night"
        //                             }
        //                         },
        //                         "slugline_body": [
        //                             {
        //                                 "div_id": "33a83a11-16e6-47ab-acac-1ae9e9f0fe67",
        //                                 "class_name": "divblottype_1",
        //                                 "offset_height": 80,
        //                                 "type": "action",
        //                                 "lang": "en",
        //                                 "charset": "utf8",
        //                                 "dir": "ltr",
        //                                 "omitted": false,
        //                                 "locked": false,
        //                                 "revision": "",
        //                                 "content": {
        //                                     "en": "one the team member got killed in car crash and in back his wife were is there got saved from the crash and team dumped his body in ocean because there or on high alert in the country"
        //                                 }
        //                             },
        //                             {
        //                                 "div_id": "30a4e404-9c32-40cd-9129-4f138db89341",
        //                                 "class_name": "divblottype_2",
        //                                 "offset_height": 32,
        //                                 "type": "character",
        //                                 "lang": "en",
        //                                 "charset": "utf8",
        //                                 "dir": "ltr",
        //                                 "omitted": false,
        //                                 "locked": false,
        //                                 "revision": "",
        //                                 "content": {
        //                                     "en": "JOHN"
        //                                 }
        //                             },
        //                             {
        //                                 "div_id": "c74a3a00-483c-4fe9-b5f5-7d9e2e0dc395",
        //                                 "class_name": "divblottype_4",
        //                                 "offset_height": 32,
        //                                 "type": "dialogue",
        //                                 "lang": "en",
        //                                 "charset": "utf8",
        //                                 "dir": "ltr",
        //                                 "omitted": false,
        //                                 "locked": false,
        //                                 "revision": "",
        //                                 "content": {
        //                                     "en": "the was driving the car suddenly a van came he hit the van"
        //                                 }
        //                             },
        //                             {
        //                                 "div_id": "6a798a89-9734-469c-9fc8-b5e445ca7788",
        //                                 "class_name": "divblottype_2",
        //                                 "offset_height": 32,
        //                                 "type": "character",
        //                                 "lang": "en",
        //                                 "charset": "utf8",
        //                                 "dir": "ltr",
        //                                 omitted: false,
        //                                 locked: false,
        //                                 revision: "",
        //                                 content: {
        //                                     en: "kim"
        //                                 }
        //                             },
        //                             {
        //                                 div_id: "e3c09d52-054f-46c7-bea6-e91322187d33",
        //                                 class_name: "divblottype_4",
        //                                 offset_height: 32,
        //                                 type: "dialogue",
        //                                 lang: "en",
        //                                 charset: "utf8",
        //                                 dir: "ltr",
        //                                 omitted: false,
        //                                 locked: false,
        //                                 revision: "",
        //                                 content: {
        //                                     en: "who is sitting beside jim got saved with minor injuries"
        //                                 }
        //                             }
        //                         ],
        //                         slugline_htmlcontent: "<div class=\"divblottype_0\" id=\"8c4dc959-03be-44a8-a6c7-20ef1fe7614b\" data-block=\"slugline\" data-slugline=\"2\" data-sceneslugnumber=\"1.2\">INT. ON THE WAY FIND THE PRESIDENT - night</div><div class=\"divblottype_1\" id=\"33a83a11-16e6-47ab-acac-1ae9e9f0fe67\" data-block=\"action\">one the team member got killed in car crash and in back his wife were is there got saved from the crash and team dumped his body in ocean because there or on high alert in the country</div><div class=\"divblottype_2\" id=\"30a4e404-9c32-40cd-9129-4f138db89341\" data-block=\"character\">JOHN</div><div class=\"divblottype_4\" id=\"c74a3a00-483c-4fe9-b5f5-7d9e2e0dc395\" data-block=\"dialogue\">the was driving the car suddenly a van came he hit the van</div><div class=\"divblottype_2\" id=\"6a798a89-9734-469c-9fc8-b5e445ca7788\" data-block=\"character\">kim</div><div class=\"divblottype_4\" id=\"e3c09d52-054f-46c7-bea6-e91322187d33\" data-block=\"dialogue\">who is sitting beside jim got saved with minor injuries</div>",
        //                         slugline_breakdown_htmlcontent: "<div class=\"divblottype_0\" id=\"8c4dc959-03be-44a8-a6c7-20ef1fe7614b\" data-block=\"slugline\" data-sceneslugnumber=\"1.2\" data-slugline=\"2\">INT. ON THE WAY FIND THE PRESIDENT - night</div><div class=\"divblottype_1\" id=\"33a83a11-16e6-47ab-acac-1ae9e9f0fe67\" data-block=\"action\">one the team member got killed in car crash and in back his wife were is there got saved from the crash and team dumped his body in ocean because there or on high alert in the country</div><div class=\"divblottype_2\" id=\"30a4e404-9c32-40cd-9129-4f138db89341\" data-block=\"character\">JOHN</div><div class=\"divblottype_4\" id=\"c74a3a00-483c-4fe9-b5f5-7d9e2e0dc395\" data-block=\"dialogue\">the was driving the car suddenly a van came he hit the van</div><div class=\"divblottype_2\" id=\"6a798a89-9734-469c-9fc8-b5e445ca7788\" data-block=\"character\">kim</div><div class=\"divblottype_4\" id=\"e3c09d52-054f-46c7-bea6-e91322187d33\" data-block=\"dialogue\">who is sitting beside jim got saved with minor injuries</div>",
        //                         breakdown_reset: "N"
        //                     }
        //                 ],
        //                 htmlcontent: "<div class=\"divblottype_6\" id=\"2924e13f-330d-438a-98f3-24f260f6bd02\" data-block=\"scenetitle\" data-scenetitle=\"1\">six extreme and dangerous and talented people united</div><div class=\"divblottype_0\" id=\"97f0c4fd-20de-4530-a40e-eab250694ff0\" data-block=\"slugline\" data-slugline=\"1\" data-sceneslugnumber=\"1.1\">EXT. SIX PEOPLE UNITED AND TRY TO TAKE REVENGE - day</div><div class=\"divblottype_1\" id=\"0272abdb-463c-4600-80d0-4626a69d3fae\" data-block=\"action\">six highly skilled people got united and trying to take revenge on president of small african country and the people got killed bcoz of acid attacck and bomb attack</div><div class=\"divblottype_2\" id=\"060df44d-7d68-4963-84dc-a2932edbc3e5\" data-block=\"character\">mat</div><div class=\"divblottype_4\" id=\"f9e2c9ed-1b39-4de3-8776-1289f82b1954\" data-block=\"dialogue\">the leader he is trying to take</div><div class=\"divblottype_2\" id=\"02ace677-8f27-4948-bc40-eff28da1377b\" data-block=\"character\">john</div><div class=\"divblottype_4\" id=\"70fbfc2e-9f18-4c67-a1d6-421c2bec19f4\" data-block=\"dialogue\">he is right hand to leader and very genuine to his leader he say what ever leader order him</div><div class=\"divblottype_2\" id=\"dd181878-bd9e-4564-8dc0-35158496b6f3\" data-block=\"character\">frank</div><div class=\"divblottype_4\" id=\"fa5bb8af-c123-4513-95ed-7205f61bc54d\" data-block=\"dialogue\">he is the best shooter in whole america and to replace lost member alpha brought to team</div><div class=\"divblottype_7\" id=\"d4949984-3c41-4c38-ba0d-0d1b8eb7990e\" data-block=\"note\">this scene should shoot at empty building and need to shoot in top angle</div><div class=\"divblottype_0\" id=\"8c4dc959-03be-44a8-a6c7-20ef1fe7614b\" data-block=\"slugline\" data-slugline=\"2\" data-sceneslugnumber=\"1.2\">INT. ON THE WAY FIND THE PRESIDENT - night</div><div class=\"divblottype_1\" id=\"33a83a11-16e6-47ab-acac-1ae9e9f0fe67\" data-block=\"action\">one the team member got killed in car crash and in back his wife were is there got saved from the crash and team dumped his body in ocean because there or on high alert in the country</div><div class=\"divblottype_2\" id=\"30a4e404-9c32-40cd-9129-4f138db89341\" data-block=\"character\">JOHN</div><div class=\"divblottype_4\" id=\"c74a3a00-483c-4fe9-b5f5-7d9e2e0dc395\" data-block=\"dialogue\">the was driving the car suddenly a van came he hit the van</div><div class=\"divblottype_2\" id=\"6a798a89-9734-469c-9fc8-b5e445ca7788\" data-block=\"character\">kim</div><div class=\"divblottype_4\" id=\"e3c09d52-054f-46c7-bea6-e91322187d33\" data-block=\"dialogue\">who is sitting beside jim got saved with minor injuries</div>"
        //             }
        //         ],
        //         _id: "5fdd9bebd248125bd8caea3f",
        //         userId: "5fdd95e4d248125bd8caea3d",
        //         projectId: "5fdd9bdcd248125bd8caea3e",
        //         documentname: "6 underground",
        //         created_at: "2020-12-19T06:21:31.315Z",
        //         updated_at: "2020-12-19T06:21:31.315Z",
        //         __v: 0,
        //         script_created_at: "2020-12-19",
        //         script_created_by: "5fdd95e4d248125bd8caea3d"
        //     }
        // ]

  constructor(
    private modalService: NgbModal,
    private share: ShareService,
    private authService: AuthService,
    private projectService: ProjectService,
    private sanitized: DomSanitizer,
    private EncryptService: EncrDecrService,
    private Activatedroute:ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.Activatedroute.paramMap.subscribe(params => { 
      // this.project_id = params.get('project_id'); 
      // this.document_id = params.get('document_id'); 
      this.project_id = localStorage.getItem('projectId');
      this.document_id = localStorage.getItem('documentId');
      this.document_name = localStorage.getItem('documentName');
      this.fetchScenes();
    });

    /*
    var encrypted = this.EncryptService.set(environment.wpsEncryptKey, 'password@123456');
    var decrypted = this.EncryptService.get(environment.wpsEncryptKey, encrypted);

    console.log('Encrypted :' + encrypted);
    console.log('Decrypted :' + decrypted);
    */

    // TO MAKE ALL FILTERS CHECKED BY DEFAULT 
    this.ChkScDtl = true;
    this.ChkCstMem = true;
    this.ChkScNts = true;
    this.ChkScBrk = true;
    this.ChkSlBrk = true;
    this.ChkSlScrp = false;
    this.sceneDetails();
    this.sceneElements();
    this.sceneNotes();
    this.sceneBreak();
    this.sluglineBreak();
    this.sluglineScripts();

    // // this.summarray = this.sluglineList; 
    // this.infarray = this.scenesList;
    // this.charactersarr = this.scenesList[0].scenesList[0].scene_body[0].slugline_characters;
    // // this.charactersarr = this.scenesList[0].characters;

    // // console.log(this.summarray);
    // console.log(this.charactersarr[0]);
    // console.log(this.scenesList);
  }

  sceneBreak()
    {
      this.scenePageBreak=!this.scenePageBreak
    }
    
    sluglineBreak()
    {
      this.sluglinePageBreak=!this.sluglinePageBreak
    }

    sceneElements()
    {
      this.elements=!this.elements
    }
    
    sluglineScripts()
    {
      this.sl_scripts=!this.sl_scripts
    }

    sceneDetails()
    {
      this.sceneInfo=!this.sceneInfo;
    }
    sceneNotes()
    {
      this.notes=!this.notes
    }

    scrolltoslugline(el:HTMLElement){
      el.scrollIntoView()
    }
    
    public setRow(_slugline: number) {
      document.querySelector('#slugline_'+_slugline).scrollIntoView();
      this.selectedIndex = _slugline;
    }

    generatePDF() {

      var data = document.getElementById('print_script');
      html2canvas(data).then(canvas => {
  
        var margin = 2;
        var imgWidth = 213 - 2 * margin;
  
        var pageHeight = 295;
        var imgHeight = ((canvas.height * imgWidth / canvas.width));
        console.log(canvas.height, canvas.width, imgHeight);
        var heightLeft = imgHeight;
  
        const contentDataURL = canvas.toDataURL('image/png')
        let pdf = new jspdf('p', 'mm', 'letter');
        var position = 0;
  
  
        pdf.addImage(contentDataURL, 'PNG', margin, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
  
        while (heightLeft >= 0) {
          position = heightLeft - imgHeight;
          pdf.addPage();
  
          pdf.addImage(contentDataURL, 'PNG', margin, position, imgWidth, imgHeight);
  
          heightLeft -= pageHeight;
        }
  
        pdf.save('newPDF.pdf');
      });
  
    }
    
    // onPrint(){
    //   window.print();
    // }
    

  closeResult = '';

  // public  getSlugLines() : any 
  // {
  //   // this.fetchScenes();
  //     return this.scenesList[0].scenesList[0].scene_body;
       
  // }

  open(sharewindow) {

    this.modalService.open(sharewindow, { ariaLabelledBy: 'modal-basic-title' }).result.then((result) => {

      this.closeResult = `Closed with: ${result}`;
    },

      (reason) => {

        this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;

      });
  }


  private getDismissReason(reason: any): string {

    if (reason === ModalDismissReasons.ESC) {

      return 'by pressing ESC';
    }
    else if (reason === ModalDismissReasons.BACKDROP_CLICK) {

      return 'by clicking on a backdrop';
    }
    else {

      return `with: ${reason}`;
    }
  }


  fetchScenes() {
    this.moduleInnerLoading = true;
    const user = this.authService.userValue;
    let businessId = user.id;
   this.projectService.fetchScenes(this.project_id, this.document_id)
    .subscribe(
      data => {
        //console.log(data);
        if(data.success == true) {
          let count = data.scenesList.length;
          if(count > 0) {
            let dbScenesObject = data.scenesList[count-1];
            let scenesList;
            this.screenplay_id = dbScenesObject._id;//screenplay - autoincrement id
            try {
              scenesList = JSON.parse(dbScenesObject.scenesList);
            } catch (e) {
              scenesList = dbScenesObject.scenesList;      
            }
            this.dbScenesObject = dbScenesObject;
            this.scenesList = scenesList;
            console.log('Printing Scenes List: ',scenesList);
            this.createdDate = this.dbScenesObject.created_at;  
            this.documentName = this.dbScenesObject.documentname; 
            this.sceneCount = this.scenesList.length;
            
            this.AllSluglines = [];
            for(let SceneObject of this.scenesList) {
              let SceneBody = SceneObject.scene_body;
              var sl_key = 0;
              let Slugline_Notes = [];
              for(let Sluglines of SceneBody) {
                // Define All Sluglines here globaly
                Sluglines.checked = true;
                this.AllSluglines.push(Sluglines);
                
                
                for(let SluglineBody of Sluglines.slugline_body) {
                  
                  

                  if(SluglineBody.type == "note"){
                    // let Slugline_Notes = SluglineBody.content.en;
                    
                    // var encrypted = this.EncryptService.set(environment.wpsEncryptKey, 'password@123456');
                    var Decrypted_Slugline_Notes = this.EncryptService.get(environment.wpsEncryptKey, SluglineBody.content.en);
                    /* This piece of code is been commented as sl_key is mismatching*/
                    // this.slugline_notes[sl_key] = Decrypted_Slugline_Notes;
                    Sluglines.Notes = Decrypted_Slugline_Notes;
                    
                    /* Sample Push of Slugline Notes to be displayed -- Not used this method since we have achieved in for loop itself using sl_key as above */
                    // Slugline_Notes.push({
                      //   'keyId': sl_key,
                    //   'notes': Decrypted_Slugline_Notes
                    // });
                    
                    
                  }
                  if(SluglineBody.type == "synopsis"){
                    var Decrypted_Slugline_Synopsis = this.EncryptService.get(environment.wpsEncryptKey, SluglineBody.content.en);
                    /* This piece of code is been commented as sl_key is mismatching*/
                    // this.slugline_synopsis[sl_key] = Decrypted_Slugline_Synopsis; 
                    Sluglines.Synopsis = Decrypted_Slugline_Synopsis;
                  }
                }
                sl_key++;
              }
              // console.log('Printing Slugline_Notes: ',Slugline_Notes);
              /* Sample Slugline Notes to be displayed -- Not used this method since we have achieved in for loop itself*/
              // this.slugline_notes[0] = "Krithik Roshan getting up from his seat and making his way towards Jothabhai's tent";
              // this.slugline_notes[1] = "Jothabhai is waiting in her luxury netted couch with traditional bridal costume";

              
            }
            this.SetDressing = this.el_setdressing
            // console.log('Set Dressing-',this.SetDressing);
            // console.log(scenesList);
            this.editorContent = "";
            for (let [key, sceneObject] of Object.entries(scenesList)) {
              if(sceneObject['htmlcontent']!=undefined) {
                this.editorContent += sceneObject['htmlcontent'];
              }
            }
            
            // console.log(this.editorContent);
          }
        }
        //sample content to load and test
        //this.editorContent = '<div class="divblottype_6" data-block="scenetitle" id="1b35f666-aecc-41a0-aad6-e72ea4986547e" data-scenetitle="1">Bigg Boss Season 4 - Week 1</div><div class="divblottype_0" data-block="slugline" id="1b35f666-aecc-41a0-aad6-e72ea487614e" data-slugline="1">INT. VIJAY TV SET - DAY</div><div class="divblottype_1" data-block="action" data-revision="Y" id="4ba7d2fe-311b-415c-8b08-815f43209b52">Introduction of all celebrities participating in the show <span class="with-highlight" id="el5f85bab008c336472a7e88da" data-color="#007ACC" style="color: rgb(0, 122, 204); cursor: pointer;">empty chairs</span></div><div class="divblottype_2" data-block="character" id="6f430772-25a8-4b05-a947-f01022b88439">KAMAL HAASAN</div><div class="divblottype_4" data-block="dialogue" id="a7d88723-44c3-4ae5-94f2-616a2b6eef0a">Welcome back to Bigg Boss - Season 4</div><div class="divblottype_1" data-block="action" id="9189b4ea-9257-4d82-b5c7-c9f6b9df5a81"><br></div><div class="divblottype_0" data-block="slugline" id="4ef6e268-a919-4272-9326-d1c3b435bb63" data-slugline="2">INT. VIJAY TV SET - AFTERNOON</div><div class="divblottype_1" data-block="action" id="4ba7d2fe-311b-415c-8b08-8fdghjjh52">2nd SL Introduction of all celebrities participating in the show</div><div class="divblottype_6" data-block="scenetitle" id="1bdfgr66-aecc-41a0-aad6-e72ea4986547e" data-scenetitle="2">Bigg Boss Season 4 - Week 2</div><div class="divblottype_0" data-block="slugline" id="1b387996-aecc-41a0-aad6-e72ea487614e" data-slugline="3">INT. VIJAY TV SET - NIGHT</div><div class="divblottype_1" data-block="action" id="4ba7d2fe-311b-415c-8b08-815f423efr552">Dance program of all celebrities participating in the show</div>';
        this.loadEditor = true;
        this.moduleInnerLoading = false;

        // this.enableClickForRevisionDivs();
      }
    );
  }

  printPage() {
    window.print();
  }
  
  selectAllOption(obj) {
    // alert(this.selectAllSlugline);
    console.log(obj.checked)
  }


  shareSlugline(sluglineId,i) {
    
    // alert(CheckedSlugline);
    console.log('Printing AllSluglines: ',this.AllSluglines);
    // var PrntSlugId = document.getElementById('printSlugline_'+sluglineId);
    var PrntSlugId = document.getElementById('slugline_'+sluglineId);

    if (this.AllSluglines) {
      setTimeout(() => {
        console.log(this.AllSluglines[i].checked);
        if(this.AllSluglines[i].checked == true) {
          PrntSlugId.style.display = 'block';      // Remove Class is not working in Print
        } else {
          PrntSlugId.style.display = 'none';       // Add Class is not working in Print
        }
      },100);
      // console.log(this.AllSluglines[i].breakdown_reset);
      // this.AllSluglines[i].checked = ! this.AllSluglines[i].checked;
    }

    
    
    
    // if checkbox is selected 
    // PrntSlugId.classList.add('exclude');
    // else if checkbox is not selected
    // PrntSlugId.classList.remove('exclude');

    // this.ignoreSlugline = true;
  }

  printToCart(printSectionId: string){
    // window.print();
    // return false;
    let popupWinindow
    let innerContents = document.getElementById(printSectionId).innerHTML;
    // popupWinindow = window.open('', '_blank', 'width=600,height=700,scrollbars=no,menubar=no,toolbar=no,location=no,status=no,titlebar=no');
    popupWinindow = window.open('', '_blank');
    popupWinindow.document.open();
    popupWinindow.document.write('<!DOCTYPE html><html><head><link rel="stylesheet" href="node_modules/bootstrap/dist/css/bootstrap.css"><link rel="stylesheet" type="text/css" href="src/assets/css/print.css" /></head><body onload="window.print()">' + innerContents + '</html>');
    popupWinindow.document.write(`<style>
      .website-font { font: 400 15px/24px Roboto, "Helvetica Neue", sans-serif }
      .col-print-1 {width:8%;  float:left;}
      .col-print-2 {width:16%; float:left;}
      .col-print-3 {width:25%; float:left;}
      .col-print-4 {width:33.33333333%; float:left;}
      .col-print-5 {width:42%; float:left;}
      .col-print-6 {width:50%; float:left;}
      .col-print-7 {width:58%; float:left;}
      .col-print-8 {width:66%; float:left;}
      .col-print-9 {width:75%; float:left;}
      .col-print-10{width:83%; float:left;}
      .col-print-11{width:92%; float:left;}
      .col-print-12{width:100%; float:left;}

      .text-grey { color: #A8B5BF; }
      .pull-right { float: right; }
      .font-12 { font-size: 12px; }
      .font-13 { font-size: 13px; }
      .font-14 { font-size: 14px; }
      .text-center { text-align: center; }
      .text-bold { font-weight: bold; }
      .text-capitalize { text-transform: capitalize; }
      .text-uppercase { text-transform: uppercase; }
      .pull-margin-top-10 { margin-top: -10px; }
      .no-margin-bottom { margin-bottom: 0px; }
      .semi-letter-spacing { letter-spacing: 0.5px; }
      .full-border { border: 1px solid; }
      .full-border-grey { border: 1px solid #ddd; }
      .border-bottom-grey { border-bottom: 1px solid #ddd; }
      .border-bottom-black { border-bottom: 2px solid #000; }
      .extra-margin-2 { margin-left: 1px; margin-right: 1px; }
      .clear-both { clear: both; }
      .full-width { width: 100%; }
      .pull-left { float:left; }
      .padding-10 { padding: 10px; }
      .no-padding { padding: 0px; }
      .m-t-10 { margin-top: 10px; }
      .m-t-20 { margin-top: 20px; }
      .m-t-30 { margin-top: 30px; }
      .m-l-10 { margin-left: 10px; }
      .m-l-20 { margin-left: 20px; }
      .m-l-30 { margin-left: 30px; }
      .m-r-10 { margin-right: 10px; }
      .m-r-20 { margin-right: 20px; }
      .m-r-30 { margin-right: 30px; }
      .m-b-5 { margin-bottom: 5px; }
      .m-b-10 { margin-bottom: 10px; }
      .m-b-20 { margin-bottom: 20px; }
      .m-b-30 { margin-bottom: 30px; }
      .min-height-30 { min-height: 30px; }
      .min-height-40 { min-height: 40px; }
      .min-height-50 { min-height: 50px; }
      .min-height-100 { min-height: 100px; }
      .min-height-130 { min-height: 130px; }
      .min-height-260 { min-height: 260px; }
      .box-panel {
        padding: 10px 15px;
        width: 100%;
        margin: 0;
      }
      .material-icons {
        font-family: 'Material Icons';
        font-weight: normal;
        font-style: normal;
        font-size: 18px;
        line-height: 1;
        letter-spacing: normal;
        text-transform: none;
        display: inline-block;
        white-space: nowrap;
        word-wrap: normal;
        direction: ltr;
        -webkit-font-feature-settings: 'liga';
        -webkit-font-smoothing: antialiased;
      }
    </style>`);
    // popupWinindow.document.write(innerContents);
    popupWinindow.document.close();
}

}
