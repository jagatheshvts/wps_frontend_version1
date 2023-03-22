import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { NgbModal, ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import {ShareService} from '../../../share.service';
import { ProjectService } from '@app/shared/services/project.service';
import { BreakdownService } from '@app/shared/services/breakdown.service';
import { AuthService } from '@app/shared/services/auth.service';
import { EncrDecrService } from '@app/shared/services/encrypt.service';
import { NavigationService, IMenuItem, IChildItem } from '@app/shared/services/navigation.service';
// import { Router, ActivatedRoute } from '@angular/router';
import { environment } from '../../../../environments/environment';
import { DomSanitizer } from '@angular/platform-browser';
import { DatePipe, TitleCasePipe } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { debug } from 'console';
import {ThemePalette} from '@angular/material/core';
import jspdf from 'jspdf';
import html2canvas from 'html2canvas';

@Component({
  selector: 'app-breakdownsummary',
  templateUrl: './breakdownsummary.component.html',
  styleUrls: ['./breakdownsummary.component.scss'],
  providers: [TitleCasePipe]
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
  project_name: string = "";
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
  sl_scripts: boolean=false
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
  removedHeaderHtml: string = "";
  selectedSluglineContent: any = "";
  selectedSluglines: any = [];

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

  date: any;

  masterElements = [
    {
      id: 1,
      name: 'Character',
      color: '#71409C'
    },
    {
      id: 2,
      name: 'Extras',
      color: '#32A155'
    },
    {
      id: 3,
      name: 'Props',
      color: '#CE5E43'
    },
    {
      id: 4,
      name: 'Set Dressing',
      color: '#007CCC'
    },
    {
      id: 5,
      name: 'Costumes',
      color: '#FF6F00'
    },
    {
      id: 6,
      name: 'Makeup',
      color: '#FF54E6'
    },
    {
      id: 7,
      name: 'Vehicles',
      color: '#00B6D5'
    },
    {
      id: 8,
      name: 'Stunts',
      color: '#F22348'
    },
    {
      id: 9,
      name: 'Special Effects',
      color: '#00B6B6'
    },
    {
      id: 10,
      name: 'Music',
      color: '#00BCC6'
    },
    {
      id: 11,
      name: 'Sound',
      color: '#DE38AC'
    },
    {
      id: 12,
      name: 'Special Equipment',
      color: '#FF223F'
    }
  ];
  documentType : any;

  constructor(
    private modalService: NgbModal,
    private share: ShareService,
    private authService: AuthService,
    private navigationService: NavigationService,
    private BreakdownService: BreakdownService,
    private projectService: ProjectService,
    private sanitized: DomSanitizer,
    private EncryptService: EncrDecrService,
    private Activatedroute:ActivatedRoute,
    public datepipe: DatePipe,
    public titleCasePipe: TitleCasePipe
  ) { }

  ngOnInit(): void {
    this.documentType = localStorage.getItem("documentType");
    this.Activatedroute.paramMap.subscribe(params => { 
      // this.project_id = params.get('project_id'); 
      // this.document_id = params.get('document_id'); 
      this.project_id = localStorage.getItem('projectId');
      this.document_id = localStorage.getItem('documentId');
      setTimeout(x => { 
        this.document_name = localStorage.getItem('documentName');
        this.project_name = localStorage.getItem('projectName'); 
      },100);
      this.navigationService.publishNavigationChange(this.project_id, this.document_id);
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
    this.sceneElements1();
    this.sceneNotes();
    this.sceneBreak();
    this.sluglineBreak();
    // this.sluglineScripts();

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

    sceneElements1()
    {
      
      this.elements=!this.elements
      console.log("this is elements requirements",this.elements)
      // $event.stopPropagation();
    }

    sceneElements($event:any)
    {
      
      this.elements=!this.elements
      $event.stopPropagation();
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
    
    public setRow(_slugline) {
      console.log("Printing slugline numbering",_slugline)
      console.log("Printing slugline numbering",document.getElementById('#slugline_'+_slugline))
      console.log("Printing slugline numbering",document.querySelectorAll('#slugline_'+_slugline))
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

  // DOWNLOAD EXCEL FILE
  // exportAsXLSX():void { 
    node(){
      alert()
    } 
  exportAsXLSX() {  
    // console.log(this.scenesList[0].scene_body);
    // let CurrentDateTime = new  Date();
    
    
    var AllSluglineDetails = [];

    console.log("THios os Breakdown Pages",this.elements);
    console.log("THios os Breakdown Pages",this.scenesList);
    console.log("THios os Breakdown Pages",this.notes );

    // return false;
    

    for(var s=0; s<this.scenesList.length; s++){

      var SceneNum = this.scenesList[s].scene_heading.numbering;
      var sluglines = this.scenesList[s].scene_body;
      for(var i=0; i<sluglines.length; i++) {
          if(sluglines[i].checked){
                var SL_Elements = sluglines[i].slugline_elements;
                // console.log("Printing SL_Elements: ", SL_Elements);
                let ElmntsObj = {
                  Props: "",
                  SetDressing: "",
                  SpecialEffects: "",
                  SpecialEquipments: "",
                  Costumes: "",
                  Extras: "",
                  Music: "",
                  Sound: "",
                  Makeup: "",
                  Stunts: "",
                  Vehicles: "",
                };
                
                SL_Elements.forEach(SL_Elm => {
                  if(SL_Elm.props)
                    ElmntsObj.Props = this.titleCasePipe.transform(SL_Elm.props.join(', '));
                  if (SL_Elm.setdressing)
                    ElmntsObj.SetDressing = this.titleCasePipe.transform(SL_Elm.setdressing.join(', '));
                  if (SL_Elm.specialeffects)
                    ElmntsObj.SpecialEffects = this.titleCasePipe.transform(SL_Elm.specialeffects.join(', '));
                  if (SL_Elm.specialequipment)
                    ElmntsObj.SpecialEquipments = this.titleCasePipe.transform(SL_Elm.specialequipment.join(', '));
                  if (SL_Elm.costumes)
                    ElmntsObj.Costumes = this.titleCasePipe.transform(SL_Elm.costumes.join(', '));
                  if (SL_Elm.extras)
                    ElmntsObj.Extras = this.titleCasePipe.transform(SL_Elm.extras.join(', '));
                  if (SL_Elm.music)
                    ElmntsObj.Music = this.titleCasePipe.transform(SL_Elm.music.join(', '));
                  if (SL_Elm.sound)
                    ElmntsObj.Sound = this.titleCasePipe.transform(SL_Elm.sound.join(', '));
                  if (SL_Elm.makeup)
                    ElmntsObj.Makeup = this.titleCasePipe.transform(SL_Elm.makeup.join(', '));
                  if (SL_Elm.stunts)
                    ElmntsObj.Stunts = this.titleCasePipe.transform(SL_Elm.stunts.join(', '));
                  if (SL_Elm.vehicles)
                    ElmntsObj.Vehicles = this.titleCasePipe.transform(SL_Elm.vehicles.join(', '));
                });
                var SlugArray = {}
                if(this.elements == true && this.notes == true ){

                  SlugArray = {
                    "SL#": SceneNum+'.'+sluglines[i].slugline_heading.numbering,
                    "INT/EXT": sluglines[i].slugline_heading.context.en,
                    "HEADING": sluglines[i].slugline_heading.setting.en,
                    "NOTES": (sluglines[i].Notes) ? sluglines[i].Notes : "",
                    "CHARACTERS": (sluglines[i].slugline_characters[0]) ? this.titleCasePipe.transform(sluglines[i].slugline_characters.join(', ')) : "",
                    "PROPS": ElmntsObj.Props,
                    "EXTRAS": ElmntsObj.Extras,
                    "SET DRESSING": ElmntsObj.SetDressing,
                    "COSTUMES": ElmntsObj.Costumes,
                    "MAKEUP": ElmntsObj.Makeup,
                    "VEHICLES": ElmntsObj.Vehicles,
                    "STUNTS": ElmntsObj.Stunts,
                    "SPECIAL EFFECTS": ElmntsObj.SpecialEffects,
                    "MUSIC": ElmntsObj.Music,
                    "SOUND": ElmntsObj.Sound,
                    "SPECIAL EQUIPMENT": ElmntsObj.SpecialEquipments,
                  };
                
                }
                else if(this.elements == false && this.notes == false){

                  SlugArray = {
                    "SL#": SceneNum+'.'+sluglines[i].slugline_heading.numbering,
                    "INT/EXT": sluglines[i].slugline_heading.context.en,
                    "HEADING": sluglines[i].slugline_heading.setting.en,
                    // "NOTES": (sluglines[i].Notes) ? sluglines[i].Notes : "",
                    // "CHARACTERS": (sluglines[i].slugline_characters[0]) ? this.titleCasePipe.transform(sluglines[i].slugline_characters.join(', ')) : "",
                    // "PROPS": ElmntsObj.Props,
                    // "EXTRAS": ElmntsObj.Extras,
                    // "SET DRESSING": ElmntsObj.SetDressing,
                    // "COSTUMES": ElmntsObj.Costumes,
                    // "MAKEUP": ElmntsObj.Makeup,
                    // "VEHICLES": ElmntsObj.Vehicles,
                    // "STUNTS": ElmntsObj.Stunts,
                    // "SPECIAL EFFECTS": ElmntsObj.SpecialEffects,
                    // "MUSIC": ElmntsObj.Music,
                    // "SOUND": ElmntsObj.Sound,
                    // "SPECIAL EQUIPMENT": ElmntsObj.SpecialEquipments,
                  };
                
                }else if (this.elements == true && this.notes == false){
                  SlugArray = {
                    "SL#": SceneNum+'.'+sluglines[i].slugline_heading.numbering,
                    "INT/EXT": sluglines[i].slugline_heading.context.en,
                    "HEADING": sluglines[i].slugline_heading.setting.en,
                    // "NOTES": (sluglines[i].Notes) ? sluglines[i].Notes : "",
                    "CHARACTERS": (sluglines[i].slugline_characters[0]) ? this.titleCasePipe.transform(sluglines[i].slugline_characters.join(', ')) : "",
                    "PROPS": ElmntsObj.Props,
                    "EXTRAS": ElmntsObj.Extras,
                    "SET DRESSING": ElmntsObj.SetDressing,
                    "COSTUMES": ElmntsObj.Costumes,
                    "MAKEUP": ElmntsObj.Makeup,
                    "VEHICLES": ElmntsObj.Vehicles,
                    "STUNTS": ElmntsObj.Stunts,
                    "SPECIAL EFFECTS": ElmntsObj.SpecialEffects,
                    "MUSIC": ElmntsObj.Music,
                    "SOUND": ElmntsObj.Sound,
                    "SPECIAL EQUIPMENT": ElmntsObj.SpecialEquipments,
                  };
                
                }else if(this.elements == false && this.notes == true){
                  SlugArray = {
                    "SL#": SceneNum+'.'+sluglines[i].slugline_heading.numbering,
                    "INT/EXT": sluglines[i].slugline_heading.context.en,
                    "HEADING": sluglines[i].slugline_heading.setting.en,
                    "NOTES": (sluglines[i].Notes) ? sluglines[i].Notes : "",
                    // "CHARACTERS": (sluglines[i].slugline_characters[0]) ? this.titleCasePipe.transform(sluglines[i].slugline_characters.join(', ')) : "",
                    // "PROPS": ElmntsObj.Props,
                    // "EXTRAS": ElmntsObj.Extras,
                    // "SET DRESSING": ElmntsObj.SetDressing,
                    // "COSTUMES": ElmntsObj.Costumes,
                    // "MAKEUP": ElmntsObj.Makeup,
                    // "VEHICLES": ElmntsObj.Vehicles,
                    // "STUNTS": ElmntsObj.Stunts,
                    // "SPECIAL EFFECTS": ElmntsObj.SpecialEffects,
                    // "MUSIC": ElmntsObj.Music,
                    // "SOUND": ElmntsObj.Sound,
                    // "SPECIAL EQUIPMENT": ElmntsObj.SpecialEquipments,
                  };
                }

          
                /* 
                DROPING THIS DYNAMIC MASTER ELEMENTS TECHNIQUE
                MASTER ELEMENT LETS SAY [Prop]. 
                BUT IN DB IT READS [prop].
                DUE TO WHICH WE COULDN'T ACHIEVE DYNAMIC WAY OF SHOWING SLUGLINE ELEMENTS */
          
                /*
                for(var e=0; e<this.masterElements.length; e++){
                  var CurrentElement = this.masterElements[e].name.toLowerCase();
                  // SlugArray[this.masterElements[e].name] = (sluglines[i].slugline_elements[0].CurrentElement) ? sluglines[i].slugline_elements[0].CurrentElement : "";        
                  SlugArray[this.masterElements[e].name] = (sluglines[i].slugline_elements[0]) ? sluglines[i].slugline_elements[0].this.masterElements[e].name: "";        
                } */
                
          
                console.log("Printing SlugArray: ", SlugArray);
          
                AllSluglineDetails.push(SlugArray);
        }
      }
    }
    
    

    // console.log(AllSluglineDetails);

    // return false;
    
    // SAMPLE JSON
    /* 
    var ExcelData = [
      {
        color: "red",
        value: "#f00"
      },
      {
        color: "green",
        value: "#0f0"
      }
    ]; */
    console.log("this is disination of the work",AllSluglineDetails)
    this.BreakdownService.exportAsExcelFile(AllSluglineDetails, this.document_name);  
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
            // console.log('Printing Scenes List: ',scenesList[0].scene_body[0].slugline_elements[0].value.length);
            this.createdDate = this.dbScenesObject.created_at;  
            this.documentName = this.dbScenesObject.documentname; 
            this.sceneCount = this.scenesList.length;
            
            // this.selectedSluglineContent =  this.removeHeaderDiv(this.scenesList[0].scene_body[0].slugline_breakdown_htmlcontent);
            var sl_ky = 0;
            this.AllSluglines = [];
            for(let SceneObject of this.scenesList) {
              let SceneBody = SceneObject.scene_body;
              var sl_key = 0;
              let Slugline_Notes = [];
              for(let Sluglines of SceneBody) {
                

                // Define All Sluglines here globaly
                Sluglines.checked = true;
                this.AllSluglines.push(Sluglines);
                
                // var Decrypted_Slugline_Scripts = this.EncryptService.get(environment.wpsEncryptKey, Sluglines.slugline_breakdown_htmlcontent);
                var Decrypted_Slugline_Scripts =  this.removeHeaderDiv(Sluglines.slugline_breakdown_htmlcontent);
                // var finalScript = this.sanitized.bypassSecurityTrustHtml(Decrypted_Slugline_Scripts);
                Sluglines.Scripts = Decrypted_Slugline_Scripts;
                

                /* CODE TO PUSH ELEMENTS COUNT TO SLUGLINE ELEMENTS. [NOT COMPLETED - IN PROGRESS]
                if(Sluglines.slugline_elements.length > 0) {

                  for(let SluglineElements of Sluglines.slugline_elements) {
                    // console.log(SluglineElements);
                    var ElmKey = Object.keys(SluglineElements);
                    let ElmValues = Object.values(SluglineElements);
                    
                    for(let ElementsName of ElmValues) {
                      let ElementsNames = []; // DECLARED AS ARRAY SINCE ElementsName IS OF TYPE UNKNOWN
                      ElementsNames.push(ElementsName);
                      ElementsNames[0].forEach((element, indx) => {
                        var elementFound = Sluglines.slugline_elements_data.find(e => e.name === element);
                          
                        if(element && elementFound) {
                          // this.scenesList[sl_ky].scene_body[sl_key].slugline_elements[indx] = element +" ("+elementFound.count+")";
                        }
                      });
                    }
                  }
                  
                } */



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

              sl_ky++;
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

        console.log("Printing Extra scenesList: ", this.scenesList);

        // this.enableClickForRevisionDivs();
      }
    );
  }

  removeHeaderDiv(slugline_breakdown_htmlcontent) {
    var parentObject = this;
    //Removing Header div from html content
    var el = document.createElement('div');
    el.innerHTML = this.EncryptService.get(environment.wpsEncryptKey, slugline_breakdown_htmlcontent);
    el.querySelectorAll('div').forEach(function (item, index) {
      if (item.className == "divblottype_0") {
        parentObject.removedHeaderHtml = item.outerHTML;
        item.parentNode.removeChild(item);
      } else if (item.className == "divblottype_7") {
        parentObject.removedHeaderHtml = item.outerHTML;
        item.parentNode.removeChild(item);
      } else if (item.className == "divblottype_8") {
        parentObject.removedHeaderHtml = item.outerHTML;
        item.parentNode.removeChild(item);
      }
    });
    //console.log(parentObject.removedHeaderHtml);
    return el.innerHTML;
    //Removing Header div from html content
  }

  printPage() {
    window.print();
  }
  
  selectAllOption(isChecked) {
    setTimeout(() => {
      for (let SceneObject of this.scenesList) {
        let SceneBody = SceneObject.scene_body;
        SceneBody.forEach(Sluglines => {
          let sluglineId = Sluglines.slugline_heading.numbering;
          Sluglines.checked = isChecked;
          this.shareSlugline(sluglineId, isChecked);
        });
      }
    }, 100);
  }

  shareSlugline(sluglineId, isChecked) {
    var PrntSlugId = document.getElementById('slugline_' + sluglineId);
    let allCheckedSluglines = this.AllSluglines.filter((obj) => {
      return obj.checked == true;
    });
    PrntSlugId.style.display = isChecked ? 'block' : 'none'; // removeClass will not works in pdf export
    this.selectAllSlugline = allCheckedSluglines.length == this.AllSluglines.length;
    // this.selectedSluglines = allCheckedSluglines;
  }

  printToCart(printSectionId: string){
    // window.print();
    // return false;
    let popupWinindow
    let innerContents = document.getElementById(printSectionId).innerHTML;
    // popupWinindow = window.open('', '_blank', 'width=600,height=700,scrollbars=no,menubar=no,toolbar=no,location=no,status=no,titlebar=no');

    // var tab = document.getElementById(printSectionId);
    // var win = window.open('', '', 'height=700,width=700');
    // win.document.write(tab.outerHTML);
    // win.document.close();
    // win.print();
    // return false;  
    console.log("Printing innerContents in breakdown summary",innerContents)
    // window.print();  
    // return false;
    popupWinindow = window.open('', '_blank', 'height=700,width=900');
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




      .screenplayDiv {
        background-color: #f7f7f7;
      }
      .screenplayContentDiv {
        padding-top: 48px !important;
        padding-bottom: 96px !important;
        width:823px;
        background-color: #FFFFFF;
        position: relative;
      }
      .editorDiv {
        width: 100%; margin-left: 96px
      }
      .ql-editor {
        min-height: 820px;
        overflow: initial!important;
        font-size: 12pt;
        line-height: 1.8;
        margin-left: auto;
        margin-right: auto;
        width: 100%;
      }
      #toolbar {
        /* left: 171px; */
        position: fixed;
        /* z-index: 1; */
        z-index: 87;
        border: none !important;
        /* width: 61%; */
        width: 55%;
        background-color: #ffffff;
        /* padding: 10px 18px 0px 18px; */
        /* top: 90px; */
        top: 148px;
        box-shadow: 0px 0px 5px #DDD;
      }
      
      .ql-container.ql-snow {
        border-color: #eee;
        background: #FFFFFF;
        border: 0px;
        width: 596px;
      }
      .ql-editor .divblottype_0::after {
        left: 100%;
        top: 0;
        text-align: left;
      }
      .ql-editor .divblottype_0::before {
        right: 100%;
        text-align: left;
      }
      .ql-editor .divblottype_0::before, .ql-editor .divblottype_0::after {
        width: calc(16px*2.5);
        content: attr(data-sceneslugnumber);
        position: absolute;
      }
      .ql-editor .divblottype_0, .ql-editor .divblottype_1, .ql-editor .divblottype_2, .ql-editor .divblottype_6, .ql-editor .divblottype_7, .ql-editor .divblottype_8, .ql-editor .divblottype_9, .ql-editor .divblottype_10 {
        margin-top: 16px;
      }
      .ql-editor .divblottype_0, .ql-editor .divblottype_6 {
        margin-top: 32px;
      }
      .ql-editor .divblottype_0, .ql-editor .divblottype_2, .ql-editor .divblottype_5, .ql-editor .divblottype_6 {
        text-transform: uppercase;
      }
      .ql-editor .divblottype_0, .ql-editor .divblottype_1, .ql-editor .divblottype_2, .ql-editor .divblottype_3, .ql-editor .divblottype_4, .ql-editor .divblottype_5 .ql-editor .divblottype_6, .ql-editor .divblottype_7, .ql-editor .divblottype_8, .ql-editor .divblottype_9, .ql-editor .divblottype_10 {
        white-space: pre-wrap;
      }
      .ql-editor .divblottype_0 {
        font-weight: 600;
      }
      .ql-editor .divblottype_6::after {
        left: 100%;
        top: 0;
        text-align: left;
      }
      .ql-editor .divblottype_6::before {
        right: 100%;
        text-align: left;
      }
      .ql-editor .divblottype_6::before, .ql-editor .divblottype_6::after {
        width: calc(16px*4);
        content: "SC " attr(data-scenetitle);
        position: absolute;
      }
      .ql-editor .divblottype_6 {
        font-weight: 600;
        text-transform: uppercase;
      }
      .ql-editor .divblottype_7 {
        font-style: italic;
        margin-top: 32px;
        margin-bottom: 16px;
      }
      .ql-editor .divblottype_8 {
        margin-top: 32px;
        margin-bottom: 16px;
      }
      .ql-editor .divblottype_8::after {
        left: 100%;
        top: 0;
        text-align: left;
      }
      .ql-editor .divblottype_8::before {
        right: 100%;
        text-align: left;
      }
      .ql-editor .divblottype_8::before, .ql-editor .divblottype_8::after {
        width: calc(16px*4);
        content: "SY";
        position: absolute;
      }
      .ql-editor .divblottype_2 {
        max-width: 67.23%;
        margin-left: 31.05%;
      }
      .ql-editor .divblottype_3 {
        max-width: 42.66%;
        margin-left: 22.86%;
      }
      .ql-editor .divblottype_4 {
        max-width: 59.04%;
        margin-left: 14.67%;
      }
      .ql-editor .divblottype_3:before {
        content: '(';
      }
      .ql-editor .divblottype_3:after {
        content: ')';
      }
      .ql-editor .divblottype_5 {
        text-align: right;
      }
      .ql-editor>div {
        padding-left: 5px;
        padding-right: 5px;
        border-radius: 4px;
        font-family: Courier, monospace;
        word-wrap: break-word;
        word-break: break-word;
        color: #000;
        line-height: 1;
        -webkit-user-select: text;
        position: relative;
      }
      
      .lightDotClass{
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background-color: #d4d4d4;
        box-shadow: 15px 0px 0px #d4d4d4, 30px 0px 0px 0px #d4d4d4;
      }
      
      .darkDotClass{
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background-color: #8e8e8e;
        box-shadow: 15px 0px 0px #8e8e8e, 30px 0px 0px 0px #8e8e8e;
      }
      
      /*.ql-editor .divblottype_1, .ql-editor .divblottype_4 {
        pointer-events:none;
      }*/
      .ql-editor .with-highlight {
        cursor: pointer;
        font-weight: bold;
      }
      #screenPlayEditorDiv .ql-editor .divblottype_1, #screenPlayEditorDiv .ql-editor .divblottype_4 {
        pointer-events:none;
      }
      #screenPlayEditorDiv .ql-editor .divblottype_1::after, #screenPlayEditorDiv .ql-editor .divblottype_4::after {
        content: ' ';
        background-image: url("../assets/images/dots-gray.png");
        position: absolute;
        margin: -10px 20px 0px 10px;
        padding: 5px 10px 4px 20px;
        /*opacity: 0.1;*/
        cursor: pointer;
        pointer-events:auto;
      }
      #screenPlayEditorDiv .ql-editor .divblottype_1:hover::after, #screenPlayEditorDiv .ql-editor .divblottype_4:hover::after {
        content: ' ';
        background-image: url("../assets/images/dots-black.png");
        position: absolute;
        margin: -10px 20px 0px 10px;
        padding: 5px 10px 4px 20px;
        /*opacity: 0.1;*/
        cursor: pointer;
        pointer-events:auto;
      }
      #screenPlayEditorDiv .ql-editor .divblottype_1[data-revision="Y"]::after, #screenPlayEditorDiv .ql-editor .divblottype_4[data-revision="Y"]::after {
        content: ' ';
        background-image: url("../assets/images/dots-light-green.png");
        position: absolute;
        margin: -10px 20px 0px 10px;
        padding: 5px 10px 4px 20px;
        /*opacity: 0.5;*/
        cursor: pointer;
        pointer-events:auto;
      }
      #screenPlayEditorDiv .ql-editor .divblottype_1[data-revision="Y"]:hover::after, #screenPlayEditorDiv .ql-editor .divblottype_4[data-revision="Y"]:hover::after {
        content: ' ';
        background-image: url("../assets/images/dots-green.png");
        position: absolute;
        margin: -10px 20px 0px 10px;
        padding: 5px 10px 4px 20px;
        /*opacity: 0.5;*/
        cursor: pointer;
        pointer-events:auto;
      }
      
    </style>`);
    // popupWinindow.document.write(innerContents);
    popupWinindow.document.close();
}

}
