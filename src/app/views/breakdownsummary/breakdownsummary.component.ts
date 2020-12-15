import { Component, OnInit,ViewChild, ElementRef } from '@angular/core';
import { NgbModal, ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import {ShareService} from '../../share.service';
import { ProjectService } from '@app/shared/services/project.service';
import { BreakdownService } from '@app/shared/services/breakdown.service';
import { AuthService } from '@app/shared/services/auth.service';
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

  scenesList: any = [
    {
        scene_id: "17dc4964-f19b-4f74-8c99-585ef6aba96a",
        locations: [
            "CLASSROOM"
        ],
        characters: [
            "teacher",
            "students",
            "TEACHER"
        ],
        elements: [],
        scene_heading: {
            div_id: "17dc4964-f19b-4f74-8c99-585ef6aba96a",
            class_name: "divblottype_6",
            offset_height: 48,
            type: "scenetitle",
            numbering: "1",
            content: {
                en: "teacher called a boy "
            }
        },
        scene_body: [
            {
                slugline_id: "1628b0ca-5147-4ccc-8ed6-0092968e8819",
                slugline_locations: [
                    "CLASSROOM"
                ],
                slugline_characters: [
                    "teacher",
                    "students"
                ],
                slugline_elements: [],
                slugline_elements_data: [],
                slugline_heading: {
                    div_id: "1628b0ca-5147-4ccc-8ed6-0092968e8819",
                    class_name: "divblottype_0",
                    offset_height: 48,
                    numbering: "1",
                    content: {
                        en: "INT. CLASSROOM - day"
                    },
                    context: {
                        en: "INT."
                    },
                    setting: {
                        en: "CLASSROOM"
                    },
                    sequence: {
                        en: "day"
                    }
                },
                slugline_body: [
                    {
                        div_id: "84ce01b5-6725-4b4d-a5cc-65c31dff1b63",
                        class_name: "divblottype_1",
                        offset_height: 32,
                        type: "action",
                        lang: "en",
                        charset: "utf8",
                        dir: "ltr",
                        omitted: false,
                        locked: false,
                        content: {
                            en: "teacher entering the class and saying good morning"
                        }
                    },
                    {
                        div_id: "2e3c026e-8b04-4e1a-99ca-c4004a8ef2eb",
                        class_name: "divblottype_2",
                        offset_height: 32,
                        type: "character",
                        lang: "en",
                        charset: "utf8",
                        dir: "ltr",
                        omitted: false,
                        locked: false,
                        content: {
                            en: "teacher"
                        }
                    },
                    {
                        div_id: "9b00b8ad-3719-434d-8da3-4df558da0959",
                        class_name: "divblottype_4",
                        offset_height: 32,
                        type: "dialogue",
                        lang: "en",
                        charset: "utf8",
                        dir: "ltr",
                        omitted: false,
                        locked: false,
                        content: {
                          en: "good morning students have you done your home work "
                        }
                    },
                    {
                        div_id: "320b226e-4e0f-41e7-a055-efcd6b2b6475",
                        class_name: "divblottype_2",
                        offset_height: 32,
                        type: "character",
                        lang: "en",
                        charset: "utf8",
                        dir: "ltr",
                        omitted: false,
                        locked: false,
                        content: {
                            en: "students"
                        }
                    },
                    {
                        div_id: "200be4c5-33d1-4acb-9ffb-9c92ace8ec7b",
                        class_name: "divblottype_4",
                        offset_height: 16,
                        type: "dialogue",
                        lang: "en",
                        charset: "utf8",
                        dir: "ltr",
                        omitted: false,
                        locked: false,
                        content: {
                            en: "yes madam"
                        }
                    },
                    {
                        div_id: "6ff2ab81-73a6-469d-b72f-de4cb67bf474",
                        class_name: "divblottype_2",
                        offset_height: 32,
                        type: "character",
                        lang: "en",
                        charset: "utf8",
                        dir: "ltr",
                        omitted: false,
                        locked: false,
                        content: {
                            en: "TEACHER"
                        }
                    },
                    {
                        div_id: "6317c1e2-5ba7-4fa5-a729-8131ef879c96",
                      class_name: "divblottype_4",
                        offset_height: 16,
                        type: "dialogue",
                        lang: "en",
                        charset: "utf8",
                        dir: "ltr",
                        omitted: false,
                        locked: false,
                        content: {
                            en: "ok boys"
                        }
                    }
                ],
                slugline_htmlcontent: "<div class=\"divblottype_0\" id=\"1628b0ca-5147-4ccc-8ed6-0092968e8819\" data-block=\"slugline\" data-slugline=\"1\">INT. CLASSROOM - day</div><div class=\"divblottype_1\" id=\"84ce01b5-6725-4b4d-a5cc-65c31dff1b63\" data-block=\"action\">teacher entering the class and saying good morning</div><div class=\"divblottype_2\" id=\"2e3c026e-8b04-4e1a-99ca-c4004a8ef2eb\" data-block=\"character\">teacher</div><div class=\"divblottype_4\" id=\"9b00b8ad-3719-434d-8da3-4df558da0959\" data-block=\"dialogue\">good morning students have you done your home work </div><div class=\"divblottype_2\" id=\"320b226e-4e0f-41e7-a055-efcd6b2b6475\" data-block=\"character\">students</div><div class=\"divblottype_4\" id=\"200be4c5-33d1-4acb-9ffb-9c92ace8ec7b\" data-block=\"dialogue\">yes madam</div><div class=\"divblottype_2\" id=\"6ff2ab81-73a6-469d-b72f-de4cb67bf474\" data-block=\"character\">TEACHER</div><div class=\"divblottype_4\" id=\"6317c1e2-5ba7-4fa5-a729-8131ef879c96\" data-block=\"dialogue\">ok boys</div>"
            }
        ],
        htmlcontent: "<div class=\"divblottype_6\" id=\"17dc4964-f19b-4f74-8c99-585ef6aba96a\" data-block=\"scenetitle\" data-scenetitle=\"1\">teacher called a boy </div><div class=\"divblottype_0\" id=\"1628b0ca-5147-4ccc-8ed6-0092968e8819\" data-block=\"slugline\" data-slugline=\"1\">INT. CLASSROOM - day</div><div class=\"divblottype_1\" id=\"84ce01b5-6725-4b4d-a5cc-65c31dff1b63\" data-block=\"action\">teacher entering the class and saying good morning</div><div class=\"divblottype_2\" id=\"2e3c026e-8b04-4e1a-99ca-c4004a8ef2eb\" data-block=\"character\">teacher</div><div class=\"divblottype_4\" id=\"9b00b8ad-3719-434d-8da3-4df558da0959\" data-block=\"dialogue\">good morning students have you done your home work </div><div class=\"divblottype_2\" id=\"320b226e-4e0f-41e7-a055-efcd6b2b6475\" data-block=\"character\">students</div><div class=\"divblottype_4\" id=\"200be4c5-33d1-4acb-9ffb-9c92ace8ec7b\" data-block=\"dialogue\">yes madam</div><div class=\"divblottype_2\" id=\"6ff2ab81-73a6-469d-b72f-de4cb67bf474\" data-block=\"character\">TEACHER</div><div class=\"divblottype_4\" id=\"6317c1e2-5ba7-4fa5-a729-8131ef879c96\" data-block=\"dialogue\">ok boys</div>"
    }
     ]

  constructor(
    private modalService: NgbModal,
    private share: ShareService,
    private authService: AuthService,
    private projectService: ProjectService,
    private sanitized: DomSanitizer,
    private Activatedroute:ActivatedRoute
    ) { }

    


    ngOnInit(): void {

      this.Activatedroute.paramMap.subscribe(params => { 
        // this.project_id = params.get('project_id'); 
        // this.document_id = params.get('document_id'); 
        this.project_id = localStorage.getItem('projectId');
        this.document_id = localStorage.getItem('documentId');
        this.fetchScenes();
      });

      // this.summarray = this.sluglineList; 
      this.infarray = this.scenesList;
       this.charactersarr = this.scenesList[0].scene_body[0].slugline_characters;
      // this.charactersarr = this.scenesList[0].characters;

      // console.log(this.summarray);
      console.log(this.charactersarr[0]);
      console.log(this.scenesList);

    }

    sceneBreak()
    {
      this.scenePageBreak=!this.scenePageBreak
    }
    
    sluglineBreak()
    {
      this.sluglinePageBreak=!this.sluglinePageBreak
    }

     castMembers()
    {
      this.elements=!this.elements
    }

    sceneDetails()
    {
      this.sceneInfo=!this.sceneInfo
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
        var imgWidth = 220 - 2 * margin;
  
        var pageHeight = 295;
        var imgHeight = ((canvas.height * imgWidth / canvas.width));
        //console.log(canvas.height, canvas.width, imgHeight);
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
   this.projectService.fetchScenes(this.project_id, this.document_id, businessId)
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
            console.log(scenesList);
            this.editorContent = "";
            for (let [key, sceneObject] of Object.entries(scenesList)) {
                if(sceneObject['htmlcontent']!=undefined) {
                    this.editorContent += sceneObject['htmlcontent'];
                }
            }

            console.log(this.editorContent);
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
  
  printToCart(printSectionId: string){
    let popupWinindow
    let innerContents = document.getElementById(printSectionId).innerHTML;
    popupWinindow = window.open('', '_blank', 'width=600,height=700,scrollbars=no,menubar=no,toolbar=no,location=no,status=no,titlebar=no');
    popupWinindow.document.open();
    popupWinindow.document.write('<html><head><link rel="stylesheet" type="text/css" href="style.css" /></head><body onload="window.print()">' + innerContents + '</html>');
    popupWinindow.document.close();
}



  

}

