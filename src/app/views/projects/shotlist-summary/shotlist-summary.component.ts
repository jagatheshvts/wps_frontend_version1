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
import { Router, ActivatedRoute } from '@angular/router';
import { debug } from 'console';
import {ThemePalette} from '@angular/material/core';
import jspdf from 'jspdf';
import html2canvas from 'html2canvas';

@Component({
  selector: 'app-shotlist-summary',
  templateUrl: './shotlist-summary.component.html',
  styleUrls: ['./shotlist-summary.component.scss']
})
export class ShotlistsummaryComponent implements OnInit {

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
  shottakes_: boolean=false
  notes: boolean=false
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
  SceneBody: any;
  shotList: any;
  ShotDivision: any;
  finalscenesList: any = [];
  TotalShots: any;
  finalshotlist: any;
  slugline_body: any;
  slugline_notes: any = [];
  slugline_synopsis: any = [];
  slugline_id: any =[];
  selectAllSlugline: boolean=true;
  ignoreSlugline: boolean=false;
  AllSluglines: any = [];
  AllDocSluglines: any = [];
  AllSluglineShots: any = [];
  SluglineShots: any = [];
  shotType: any;
  ShotDivisionlist: any;
  ShotDivisionDescription: any =[];
  // CheckedSlugline: boolean=true;
  docSluglines: any =[];

  docScenesList: any;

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
  Slugliness :any = [];
  ChkScDtl: any;
  ChkCstMem: any;
  ChkScNts: any;
  ChkScBrk: any;
  ChkSlBrk: any;
  ChkShtTk: any;
  ShotDivisionlisttotal: any = [];
  documentType: string;


  constructor(
    private modalService: NgbModal,
    private share: ShareService,
    private authService: AuthService,
    private navigationService: NavigationService,
    private projectService: ProjectService,
    private sanitized: DomSanitizer,
    private EncryptService: EncrDecrService,
    private Activatedroute:ActivatedRoute,
    private BreakdownService : BreakdownService

  ) { }

  ngOnInit(): void {
    this.documentType = localStorage.getItem("documentType");
    this.Activatedroute.paramMap.subscribe(params => {
      // this.project_id = params.get('project_id');
      // this.document_id = params.get('document_id');
      this.project_id = localStorage.getItem('projectId');
      this.document_id = localStorage.getItem('documentId');
      this.document_name = localStorage.getItem('documentName');
      setTimeout(x => { 
        this.project_name = localStorage.getItem('projectName'); 
      },100);
      this.navigationService.publishNavigationChange(this.project_id, this.document_id);
      this.fetchScenes();
      // this.fetchDocScenes();
    
      // FETCH SHOT LISTS FROM SHOT DIVISION BASED ON DOCUMENT COLLECTION (MASTER) 
      this.fetchShotLists();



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
    this.ChkShtTk = true;
    this.ShotTask();
    this.sceneDetails();
    this.sceneElements();
    this.sceneNotes();
    this.sceneBreak();
    this.sluglineBreak();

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

    sceneDetails()
    {
      this.sceneInfo=!this.sceneInfo;
    }
    ShotTask()
    {
      this.shottakes_=!this.shottakes_;
    }
    sceneNotes()
    {
      this.notes=!this.notes
    }
    // this.shottakes_
    // this.sceneInfo
    // this.notes
    // this.elements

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

//////





////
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
            // console.log('Printing Scenes List: ',scenesList);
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
                 //console.log('Sluglines',Sluglines);
                this.AllSluglines.push(Sluglines);

                for(let SluglineBody of Sluglines.slugline_body) {
                  if(SluglineBody.type == "note"){
                    // let Slugline_Notes = SluglineBody.content.en;
                    // var encrypted = this.EncryptService.set(environment.wpsEncryptKey, 'password@123456');
                    var Decrypted_Slugline_Notes = this.EncryptService.get(environment.wpsEncryptKey, SluglineBody.content.en);
                    this.slugline_notes[sl_key] = Decrypted_Slugline_Notes;
                    /* Sample Push of Slugline Notes to be displayed -- Not used this method since we have achieved in for loop itself using sl_key as above */
                    // Slugline_Notes.push({
                      //   'keyId': sl_key,
                    //   'notes': Decrypted_Slugline_Notes
                    // });
                  }
                  if(SluglineBody.type == "synopsis"){
                    var Decrypted_Slugline_Synopsis = this.EncryptService.get(environment.wpsEncryptKey, SluglineBody.content.en);
                    this.slugline_synopsis[sl_key] = Decrypted_Slugline_Synopsis;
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


  fetchDocScenes() {
    this.moduleInnerLoading = true;
    const user = this.authService.userValue;
    let businessId = user.id;

    this.projectService.fetchDocScenes(this.project_id, this.document_id)
    .subscribe(
      data => {
        
        
        if(data.success == true) {
          let dbScenesObject = data.scenesList[0];

          let MyArry = [];
          this.AllDocSluglines = [];
          let DocSlug = [];
          this.SluglineShots = this.scenesList;
          for(let docScenes of dbScenesObject.scenesList) {
            let i = 0;
            
            for(let docSluglines of docScenes.scene_body) {
              
              // this.AllDocSluglines[docSluglines.slugline_id] = docSluglines;
              // DocSlug[docSluglines.slugline_id] = docSluglines;
              // this.AllDocSluglines = docSluglines;
              if(docSluglines.slugline_id != "") {
                // this.fetchShotLists(docSluglines.slugline_id);
                this.projectService.fetchShotDivisions(this.project_id, this.document_id, docSluglines.slugline_id)
                .subscribe(
                  response => {

                    // this.AllSluglineShots = response;
                    // console.log("Printing ShotDivision response: ",response.shotList[0]);
                    if(response.shotList[0] != undefined) {
                      // this.AllDocSluglines[docSluglines.slugline_id].ShotList = response.shotList[0].shotList;
                      // DocSlug[docSluglines.slugline_id].ShotList = response.shotList[0].shotList;
                      // this.AllDocSluglines.ShotList = response.shotList[0].shotList;
                      this.AllDocSluglines = response.shotList[0];
                      // console.log("Printing Response: ",this.AllDocSluglines);
                      

                      // const inventory = [
                      //   {slugline_id: '704ab63f-02ed-42b2-8e29-1cfdfba0d81b', quantity: 2},
                      //   {slugline_id: 'bb8bfa7f-1ea1-4019-8e47-00e1e5990f3d', quantity: 0},
                      //   {slugline_id: 'd2770978-1f00-4dda-bcc7-6d2372cebf18', quantity: 5}
                      // ];
                      // console.log("Printing inventory: ",inventory);

                      // let IsSlugFound = inventory.find((x)=>(x.slugline_id === 'bb8bfa7f-1ea1-4019-8e47-00e1e5990f3d'));
                      // console.log(IsSlugFound);
                    }
                    // if(response.shotList[0].shotList.length != 0) {
                    //   this.AllDocSluglines[docSluglines.slugline_id].ShotList = response.shotList[0].shotList;
                    // }
                  }
                );
                
              }
              i++;
            }
          }

          
          // console.log('Printing AllDocSluglines: ',this.AllDocSluglines);
          // console.log('Printing MyArry: ',MyArry);
          // console.log('Printing JSON AllDocSluglines: ',JSON.stringify(MyArry));

          /* 
          this.SluglineShots.forEach(SceneData => {
            SceneData.scene_body.forEach((SluglineData) => {
              // let IsSlugFound = this.AllSluglineShots.filter((Slug)=>(Slug.slugline_id == SluglineData.slugline_id));
              SluglineData.ShotList = '23';
            });
          });

          console.log('Printing SluglineShots: ',this.SluglineShots); */

          // let ShotListData = [];
          // for(let SlugData of this.SluglineShots) {
          //   console.log('Print ShotListData: ',SlugData);
          // }

          const inventory = [
            {slugline_id: '704ab63f-02ed-42b2-8e29-1cfdfba0d81b', quantity: 2},
            {slugline_id: 'bb8bfa7f-1ea1-4019-8e47-00e1e5990f3d', quantity: 0},
            {slugline_id: 'd2770978-1f00-4dda-bcc7-6d2372cebf18', quantity: 5}
          ];
          
          

          // let IsSlugFound = inventory.find((x)=>(x.slugline_id === '704ab63f-02ed-42b2-8e29-1cfdfba0d81b'));
          // let IsSlugFound = this.AllDocSluglines.find((x)=>(x.slugline_id === '704ab63f-02ed-42b2-8e29-1cfdfba0d81b'));
          // console.log(IsSlugFound);
        }
        
      }
    );

    
  }

  fetchShotLists() {
    this.projectService.fetchDocShotDivision(this.project_id, this.document_id, this.document_name)
    .subscribe(
      response => {
        this.TotalShots = 0;
        
        // this.AllSluglineShots.push(response);
        // this.AllSluglineShots.length;
        let DocRows = response.shotDivisionlist;
        let DocumentFound = DocRows.find((x)=>(x._id === this.document_id));
        console.log("Printing DocRows", DocRows);
        console.log("Printing Document Status", DocumentFound);
        

        
        let DocShotDivision = DocRows[0]; // FETCHING FIRST RECORD REPRESENTS OF RETRIEVING THE DOCUMENT DATA 

        let ShotDivision = [];

        for(let i=0; i<DocRows.length; i++) {
          ShotDivision.push(DocRows[i].ShotDivision);
        }

        this.docScenesList = DocShotDivision.scenesList;
        // console.log("this is scene List",this.docScenesList)
        // return false;
        let sc = 0;
        DocShotDivision.scenesList.forEach(Scenes => {
          let sl = 0;
          Scenes.scene_body.forEach(Sluglines => {
            let sluglineId = Sluglines.slugline_id;
            let ShotFound = ShotDivision.find((x)=>(x.sluglineId === sluglineId));
            let Shots = [];
            if(ShotFound) {
              Shots = ShotFound;
              console.log("this is shot foinds and element list",Shots)
              this.TotalShots = Number(this.TotalShots) + Number(ShotFound.shotList.length);
            }

            this.docScenesList[sc].scene_body[sl].ShotList = Shots;
            

            sl++;
          });
          sc++;
        });
        
        // console.log("Printing Final Data: ", this.docScenesList);
        console.log("this is scene List",this.docScenesList)

          

      }
    );
      
  }

  fetchDocScenes_v1() {
    this.moduleInnerLoading = true;
    const user = this.authService.userValue;
    let businessId = user.id;
    this.projectService.fetchDocScenes(this.project_id, this.document_id)
    .subscribe(
      data => {
        this.TotalShots = 0;

        if(data.success == true) {
           this.dbScenesObject = data.scenesList[0];
          this.ShotDivisionlist = [];
          for(let docScenes of this.dbScenesObject.scenesList) {
            for(let docSluglines of docScenes.scene_body) {
              this.SceneBody = docSluglines;

              if(docSluglines.slugline_id != "") {
                this.projectService.fetchShotDivisions(this.project_id, this.document_id, docSluglines.slugline_id)
                .subscribe(
                  response => {
                    this.ShotDivision = response.shotList;
                    this.slugline_id=docSluglines.slugline_id;
                    this.slugline_id = this.slugline_id;

                    this.ShotDivisionlisttotal =this.ShotDivision[0].shotList;
                    //console.log('ShotDivisionlisttotal',this.ShotDivisionlisttotal);
                    this.ShotDivisionlist.push(this.ShotDivisionlisttotal);
                    console.log('ShotDivisionlist',this.ShotDivisionlist)
                    this.ShotDivision.forEach(ShotLs => {
                      this.TotalShots = Number(this.TotalShots) + Number(ShotLs.shotList.length);
                    });

                  }
                );
              }

            }
          }
        }

      }
    );
  }

  printPage() {
    window.print();
  }


  // SELECT ALL
  selectAllOption() {
    // alert(this.selectAllSlugline);
    setTimeout(() => {
      var checked = 'index';
      for(let SceneObject of this.scenesList) {
        let SceneBody = SceneObject.scene_body;
        var sl_key = 0;
        let Slugline_Notes = [];
        for(let Sluglines of SceneBody) {
          var sluglineId = Sluglines.slugline_heading.numbering;

          if(this.selectAllSlugline == true){
            // Define All Sluglines here globaly
            Sluglines.checked = true;            
            console.log("Printing First IF condition Key",sl_key)
            this.shareSlugline(sluglineId,sl_key,checked);
          } else if(this.selectAllSlugline == false){
            // Define All Sluglines here globaly
            Sluglines.checked = false;            
            console.log("Printing Second IF condition Key",sl_key)
            this.shareSlugline(sluglineId,sl_key,checked);
          }

        }
      }
      
      
    },100);
  }

  shareSlugline= async(sluglineId,i,checkeds) => {

    //  WORKING BY HARI
       var PrntSlugId = document.getElementById('slugline_'+sluglineId);
       setTimeout(() => {
        let filterValidate = this.AllSluglines.filter(obj =>{
          return obj.checked == true
        }) 
        this.selectAllSlugline=filterValidate.length == this.AllSluglines.length
         for(var k=0;k<this.AllSluglines.length;k++){
          if(this.AllSluglines[k].slugline_heading.numbering == sluglineId){
            console.log("PRinting delta",this.AllSluglines[k].checked )
            if(this.AllSluglines[k].checked == true) {
              PrntSlugId.style.display = 'block' ;      // Remove Class is not working in Print
            } else {
              PrntSlugId.style.display = 'none';          // Add Class is not working in Print
            }
          }
         }

       }, 300);
       return false;
       //OLD CODE FROM OLD EMPLOYEES
       this.AllSluglines.forEach(element => {
        if(element.slugline_heading.numbering == sluglineId){
          console.log("PRinting delta",element.checked )
          if(element.checked == true) {
            //console.log('AllSluglines',this.AllSluglines[i]);
            // console.log("Priniting Statements block")
            PrntSlugId.style.display = 'block' ;      // Remove Class is not working in Print
            // PrntSlugId.setAttribute('class','disply_blk')
          } else {
            // console.log("Priniting Statements none")
            //console.log('AllSluglines',this.AllSluglines[i]);
            PrntSlugId.style.display = 'none';          // Add Class is not working in Print
          }
        }
      });
      return false;
       if (this.AllSluglines) {
         await setTimeout(() => {
           console.log('this.AllSluglines[i].checked',this.AllSluglines[i]);
           if(this.AllSluglines[i].checked == true) {
             //console.log('AllSluglines',this.AllSluglines[i]);
             console.log("Priniting Statements block")
             PrntSlugId.style.display = 'block' ;      // Remove Class is not working in Print
             // PrntSlugId.setAttribute('class','disply_blk')
           } else {
             console.log("Priniting Statements none")
             //console.log('AllSluglines',this.AllSluglines[i]);
             PrntSlugId.style.display = 'none';          // Add Class is not working in Print
           }
         },300);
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
    </style>`);
    // popupWinindow.document.write(innerContents);
    popupWinindow.document.close();
}
listviewlines :any=[];
downloadShotExcel() {
  var AllShotdivisionDetails = [];
  // console.log("this is slugline elevations",this.AllSluglines)
  console.log("this is slugline elevations",this.AllSluglines.length)
  console.log("this is list views",this.listviewlines)
  console.log("this is list views",this.docScenesList)
  // return false;
  var sluglinesWithShotDetails=[];
  var SceneNumber=1;
  var Slugline_numbering1=0;
  this.docScenesList.forEach(element1 => {
      element1.scene_body.forEach(element2 => {
          element2.SceneNumber=SceneNumber;
          sluglinesWithShotDetails.push(element2);
          Slugline_numbering1++;
      });
      SceneNumber++;
  });
  var checknumber=0;
  console.log("Second Array",sluglinesWithShotDetails)
  for(var i=0;i<sluglinesWithShotDetails.length;i++){
    // console.log("this is final element",this.AllSluglines[i].checked)
    // console.log("this is final element of the all sluglines",this.AllDocSluglines.length)
    checknumber=0;
    this.AllSluglines.forEach(element => {
      if(i == checknumber ){
        sluglinesWithShotDetails[i].check=element.checked
      }
      checknumber=checknumber+1;
    });
  }
  console.log("this is final output of the  sluglines",sluglinesWithShotDetails)

  // return false;
  var Sno=1;
  var SlugArray; 
  sluglinesWithShotDetails.forEach(element => {
    if(element.ShotList != '' && element.check==true ){
      console.log("this is shotlist",element.check)
        // element.ShotList.forEach(element1 => {
            this.listviewlines = [];
            this.listviewlines = element.ShotList.shotList;
            // console.log("this is field element",this.listviewlines.length)
            for (var s = 0; s < this.listviewlines.length; s++) {
              var Lighting=''
              if(this.listviewlines[s].shotType.Lighting != '' && this.listviewlines[s].shotType.Lighting != null &&this.listviewlines[s].shotType.Lighting != undefined){

                Lighting = this.listviewlines[s].shotType.Lighting;

              }
              var ShotDescription=''

              if(this.listviewlines[s].shotType.ShotDescription != '' && this.listviewlines[s].shotType.ShotDescription != null &&this.listviewlines[s].shotType.ShotDescription != undefined){

                ShotDescription= this.listviewlines[s].shotType.ShotDescription;

              }

              var Sound =''
              if(this.listviewlines[s].shotType.Sound != '' && this.listviewlines[s].shotType.Sound != null &&this.listviewlines[s].shotType.Sound != undefined){

                Sound= this.listviewlines[s].shotType.Sound;

              }


              var camara=''; 

              this.listviewlines[s].shotType.camera.camera.options.forEach(element1 => {
                element1.forEach(element2 => {
                  camara += element2;
                  camara += '/'
                });
              });
              

              var equipments='';
              this.listviewlines[s].shotType.equipments.direction.options.forEach(element1 => {
                element1.forEach(element2 => {
                  if(element2 != '' && element2 != null &&element2 != undefined){
                    equipments += element2;
                    equipments += '/';
                  }
                });
              });

              this.listviewlines[s].shotType.equipments.mechanism.options.forEach(element1 => {
                element1.forEach(element2 => {
                  if(element2 != '' && element2 != null &&element2 != undefined){
                    equipments += element2;
                    equipments += '/';
                  }
                });
              });

              this.listviewlines[s].shotType.equipments.tracks.options.forEach(element1 => {
                element1.forEach(element2 => {
                  if(element2 != '' && element2 != null &&element2 != undefined){
                    equipments += element2;
                    equipments += '/';
                  }
                });
              });

              var framerate=''; 
              this.listviewlines[s].shotType.framerate.framerate.options.forEach(element => {
                if(element != '' && element != null && element != undefined){
                  framerate +=  element;
                  framerate += '/';
                }
              });

              var lens= '';
              this.listviewlines[s].shotType.lens.angleofview.options.forEach(element => {
                element.forEach(element2 => {
                  if(element2 != '' && element2 != null && element2 != undefined){
                    lens += element;
                    lens += '/';
                  }
                });
              });

              this.listviewlines[s].shotType.lens.primes.options.forEach(element => {
                element.forEach(element2 => {
                  if(element2 != '' && element2 != null && element2 != undefined){
                    lens += element;
                    lens += '/';
                  }
                });
              });

              var cameramovement= '';
              this.listviewlines[s].shotType.movement.cameramovement.options.forEach(element => {
                if(element != '' && element != null && element != undefined){
                  cameramovement += element;
                  cameramovement += '/';
                }
              });

              var shotsize= '';
              this.listviewlines[s].shotType.shotsize.closeups.options.forEach(element => {
                if(element != '' && element != null && element != undefined){
                  shotsize += element;
                  shotsize += '/';
                }
              });

              this.listviewlines[s].shotType.shotsize.longshots.options.forEach(element => {
                if(element != '' && element != null && element != undefined){
                  shotsize += element;
                  shotsize += '/';
                }
              });
              
              this.listviewlines[s].shotType.shotsize.mediumshots.options.forEach(element => {
                if(element != '' && element != null && element != undefined){
                  shotsize += element;
                  shotsize += '/';
                }
              });


              var shottype=''; 
              this.listviewlines[s].shotType.shottype.cameraheight.options.forEach(element1 => {
                element1.forEach(element => {
                  if(element != '' && element != null && element != undefined){
                    shottype += element;
                    shottype += '/';
                  }
                });
              });

              this.listviewlines[s].shotType.shottype.dutchangle.options.forEach(element1 => {
                element1.forEach(element => {
                  if(element != '' && element != null && element != undefined){
                    shottype += element;
                    shottype += '/';
                  }
                });

              });

              this.listviewlines[s].shotType.shottype.focus_dof.options.forEach(element1 => {
                element1.forEach(element => {
                  if(element != '' && element != null && element != undefined){
                    shottype += element;
                    shottype += '/';
                  }
                });
              });

              this.listviewlines[s].shotType.shottype.framing.options.forEach(element1 => {
                element1.forEach(element => {
                  if(element != '' && element != null && element != undefined){
                    shottype += element;
                    shottype += '/';
                  }
                });
              });


              var specialequipments= '';
              this.listviewlines[s].shotType.specialequipments.options.forEach(element1 => {
                element1.forEach(element => {
                  if(element != '' && element != null && element != undefined){
                    specialequipments += element;
                    specialequipments += '/';
                  }
                });
              });
              

              var vfx=''; 
              this.listviewlines[s].shotType.vfx.vfx.options.forEach(element1 => {
                element1.forEach(element => {
                  vfx +=   element;
                  vfx +=   '/';
                });
              });


              var shotScript ='';
              shotScript=this.EncryptService.get(environment.wpsEncryptKey,this.listviewlines[s].shotScript);
              // this.shottakes_
              // this.sceneInfo
              // this.notes
              // this.elements
              // var SceneNumber =Number(Scno)
              // var SluglineNumber = Number(Slugno)
              var arras=[];
              var dummydata = {
                id:1,
                name:"hari",
                numbr:10,
              }
              arras.push(dummydata);
              if(this.notes == true && this.elements==true){
                SlugArray = {
                  SNO:Sno,
                  SceneNO:element.SceneNumber,
                  SluglineNo:element.slugline_heading.numbering,
                  Lighting:Lighting,
                  ShotDescription:ShotDescription,
                  Sound:Sound,
                  Camara:camara,
                  Equipments:equipments,
                  Framerate:framerate,
                  Lens:lens,
                  Cameramovement:cameramovement,
                  Shotsize:shotsize,
                  Shottype:shottype,
                  Specialequipments:specialequipments,
                  Vfx:vfx,
                  ShotScript:shotScript,
                };

                AllShotdivisionDetails.push(SlugArray);
                Sno++;
              }
              else if(this.notes == false && this.elements==false){
                SlugArray = {
                  SNO:Sno,
                  SceneNO:element.SceneNumber,
                  SluglineNo:element.slugline_heading.numbering,
                  // Lighting:Lighting,
                  // ShotDescription:ShotDescription,
                  // Sound:Sound,
                  // Camara:camara,
                  // Equipments:equipments,
                  // Framerate:framerate,
                  // Lens:lens,
                  // Cameramovement:cameramovement,
                  // Shotsize:shotsize,
                  // Shottype:shottype,
                  // Specialequipments:specialequipments,
                  // Vfx:vfx,
                  ShotScript:shotScript
                };

                AllShotdivisionDetails.push(SlugArray);
                Sno++;
              }
              else if(this.notes == true && this.elements==false){
                SlugArray = {
                  SNO:Sno,
                  SceneNO:element.SceneNumber,
                  SluglineNo:element.slugline_heading.numbering,
                  // Lighting:Lighting,
                  ShotDescription:ShotDescription,
                  // Sound:Sound,
                  // Camara:camara,
                  // Equipments:equipments,
                  // Framerate:framerate,
                  // Lens:lens,
                  // Cameramovement:cameramovement,
                  // Shotsize:shotsize,
                  // Shottype:shottype,
                  // Specialequipments:specialequipments,
                  // Vfx:vfx,
                  ShotScript:shotScript
                };

                AllShotdivisionDetails.push(SlugArray);
                Sno++;
              }
              else if(this.notes == false && this.elements==true){
                SlugArray = {
                  SNO:Sno,
                  SceneNO:element.SceneNumber,
                  SluglineNo:element.slugline_heading.numbering,
                  Lighting:Lighting,
                  // ShotDescription:ShotDescription,
                  Sound:Sound,
                  Camara:camara,
                  Equipments:equipments,
                  Framerate:framerate,
                  Lens:lens,
                  Cameramovement:cameramovement,
                  Shotsize:shotsize,
                  Shottype:shottype,
                  Specialequipments:specialequipments,
                  Vfx:vfx,
                  ShotScript:shotScript
                };

                AllShotdivisionDetails.push(SlugArray);
                Sno++;
              }
                
            }     
        //  });
    }
    
    else if (element.ShotList == '' && element.check==true){
      console.log("this is shotlist second",element.check)

      if(this.notes == true && this.elements==true){
        SlugArray = {
          SNO:Sno,
          SceneNO:element.SceneNumber,
          SluglineNo:element.slugline_heading.numbering,
          Lighting:'',
          ShotDescription:'',
          Sound:'',
          Camara:'',
          Equipments:'',
          Framerate:'',
          Lens:'',
          Cameramovement:'',
          Shotsize:'',
          Shottype:'',
          Specialequipments:'',
          Vfx:'',
          ShotScript:''
        };
  
        AllShotdivisionDetails.push(SlugArray);
        Sno++;
      }
      else if(this.notes == false && this.elements==false){
        SlugArray = {
          SNO:Sno,
          SceneNO:element.SceneNumber,
          SluglineNo:element.slugline_heading.numbering,
          // Lighting:'',
          // ShotDescription:'',
          // Sound:'',
          // Camara:'',
          // Equipments:'',
          // Framerate:'',
          // Lens:'',
          // Cameramovement:'',
          // Shotsize:'',
          // Shottype:'',
          // Specialequipments:'',
          // Vfx:'',
          ShotScript:''
        };
  
        AllShotdivisionDetails.push(SlugArray);
        Sno++;
      }
      else if(this.notes == true && this.elements==false){
        SlugArray = {
          SNO:Sno,
          SceneNO:element.SceneNumber,
          SluglineNo:element.slugline_heading.numbering,
          // Lighting:'',
          ShotDescription:'',
          // Sound:'',
          // Camara:'',
          // Equipments:'',
          // Framerate:'',
          // Lens:'',
          // Cameramovement:'',
          // Shotsize:'',
          // Shottype:'',
          // Specialequipments:'',
          // Vfx:'',
          ShotScript:''
        };
  
        AllShotdivisionDetails.push(SlugArray);
        Sno++;
      }
      else if(this.notes == false && this.elements==true){
        SlugArray = {
          SNO:Sno,
          SceneNO:element.SceneNumber,
          SluglineNo:element.slugline_heading.numbering,
          Lighting:'',
          // ShotDescription:'',
          Sound:'',
          Camara:'',
          Equipments:'',
          Framerate:'',
          Lens:'',
          Cameramovement:'',
          Shotsize:'',
          Shottype:'',
          Specialequipments:'',
          Vfx:'',
          ShotScript:''
        };
  
        AllShotdivisionDetails.push(SlugArray);
        Sno++;
      }
     
    
    }
  });

console.log("this is slugarra",AllShotdivisionDetails)
// return false;
  this.BreakdownService.exportAsExcelFileShotList(
    AllShotdivisionDetails,
    this.document_name
  );
}

}
