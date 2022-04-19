import { ConditionalExpr } from '@angular/compiler';
import { Component, OnInit, Input, ViewChild, ElementRef, ViewEncapsulation } from '@angular/core';
import { FormGroup, FormBuilder, FormArray, FormControl, Validators, ValidatorFn } from '@angular/forms';
import { AuthService } from '@app/shared/services/auth.service';
import { ProjectService } from '@app/shared/services/project.service';
import { ShotDivisonService } from '@app/shared/services/shotdivision.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import * as $ from 'jquery';
import { ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';
import { animate, state, style, transition, trigger } from '@angular/animations';
import { MatTableDataSource } from '@angular/material/table';
import { NgbModal, ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { EncrDecrService } from '@app/shared/services/encrypt.service';
import { environment } from '../../../../../environments/environment';
import { ShotpopupComponent } from '../../shot-divisions/shotpopup/shotpopup.component';
import { BreakdownService } from '@app/shared/services/breakdown.service';
import { ShotDivisionComponent } from '@app/views/shotlist/shot-division/shot-division.component';

@Component({
  selector: 'app-takenotes-popup',
  templateUrl: './takenotes-popup.component.html',
  styleUrls: ['./takenotes-popup.component.scss'],
  animations: [
    trigger('detailExpand', [
      state('collapsed', style({ height: '0px', minHeight: '0' })),
      state('expanded', style({ height: '*' })),
      transition('expanded <=> collapsed', animate('225ms cubic-bezier(0.4, 0.0, 0.2, 1)')),
    ]),
  ],
})
export class TakenotesPopupComponent implements OnInit {

  FormShotsize: FormGroup;
  project_id: string;
  document_id: string;
  document_name: string = "";
  project_name: string = "";
  user_id: string;

  ShotLists: any = [];
  spinnerLoading: boolean = true;

  isTableExpanded = false;

  FinalShotLists: any =[] ;

  dataStudentsList = new MatTableDataSource();
  displayedStudentsColumnsList: string[] = ['context', 'sceneno', 'numbering', 'setting','location','actions'];



  closeResult = '';
  Shot_No: string = "";
  Scene_No:string ="";
  Shot_Id:string ="";
  shot_Description:string="";
  shotnotesave:string ="";
  shotnoteupdate:string ="";
  memorycardname: string = "";
  memorycardsize:string ="";
  memorycardList: any;
  IsmemorymodelShow: any;
  take_id: any;

  
  /**shot notes variable declaration */
  take: any = "";
  ShotNoteList:any ="";
  TakeList: any = "";
  SaveTakeClick = true;
  UpdateTakeClick = false;
  modalReference: any;
  modalReference1: any;
  public TakeForm: FormGroup;
  public MemoryForm: FormGroup;
  /**end */
  

  @ViewChild('newshotnotes', { static: false }) private newshotnotes;
  
  @ViewChild('inputshotsize') inputshotsize: ElementRef;
  constructor(
    private FormBuilder: FormBuilder,
    private projectService:ProjectService,
    private ShotDivisonService: ShotDivisonService,
    private authService: AuthService,
    private toastr: ToastrService,
    private location: Location,
    private modalService: NgbModal,
    private EncryptService: EncrDecrService,
    private BreakdownService: BreakdownService,
  ) { 
    const user = this.authService.userValue;
    this.user_id = user.id;
  }

  @Input() DayId: any;
  @Input() AssignedData: any;


  ngOnInit(): void {
    this.project_id = localStorage.getItem('projectId');
    this.document_id = localStorage.getItem('documentId');
    setTimeout(x => { 
      this.document_name = localStorage.getItem('documentName');
      this.project_name = localStorage.getItem('projectName'); 
    },100);

    this.TakeForm = new FormGroup({
      takecontroller: new FormControl('', [Validators.required]),
      memorycontroller: new FormControl('', [Validators.required]),
      referencecontroller: new FormControl('', [Validators.required])
    });

    this.MemoryForm = new FormGroup({
      memorycardname: new FormControl('', [Validators.required]),
      memorycardsize: new FormControl('', [Validators.required])
    });

    this.AssignedData = this.projectService.getCurrentDayData();
    this.DayId = this.AssignedData ? this.AssignedData['id'] : this.goBack();
    if (this.DayId) {
      this.fetchdeptdetails();
    }

    let takelist=[];
    for (let i = 1; i <= 30; i++) {
      var innerarray={};
      innerarray['value']="TAKE "+i;
      takelist.push(innerarray);
    }
    this.TakeList=takelist;
  }


  // FETCH DEPARTMENT DETAILS FROM CREWLIST ARRAY
  fetchdeptdetails() {
    
    this.projectService.fetchDocumentsbyid(this.document_id)
      .subscribe(
        data => {
          //this.ShotLists = this.AssignedData.shotlist;
          let ShotLists = this.AssignedData.shotlist;
           const user = this.authService.userValue;
          if (ShotLists.length != '0') {
            for (let i=0;i<ShotLists.length;i++) {
              // console.log('scene_id number',ShotLists[i].scene_id);
              // console.log('slugline number',ShotLists[i].sluglineid);
              this.ShotDivisonService.findShotDivision(this.project_id, this.document_id, user.id, ShotLists[i].sluglineid, ShotLists[i].scene_id)
              .subscribe(
                data => {

                  if (data.shotDivisionList[0]?.shotList) {
                    let shotdivision=[];
                    for(let j=0;j<data.shotDivisionList[0].shotList.length;j++)
                    {
                     
                      data.shotDivisionList[0].shotList[j].sluglineNumber=ShotLists[i].numbering;
                      shotdivision.push(data.shotDivisionList[0].shotList[j]);
                    }

                    ShotLists[i].shotlist = shotdivision;
                    ShotLists[i].isExpanded = false;
                  }
                });

       

                this.ShotDivisonService.findShotlocation(this.project_id, this.document_id, user.id, ShotLists[i].sluglineid, ShotLists[i].scene_id)
                .subscribe(
                  data => {
                    if(data.response[0].scenesList.scene_body.slugline_locations != 'undefined')
                    {
                    ShotLists[i].location = data.response[0].scenesList.scene_body.slugline_locations;
                    }
                  });
                  
          }

          }

          this.ShotLists = ShotLists;
          console.log('final shot list array',this.ShotLists);
          this.spinnerLoading = false;
        },
        error => {
            // this.loading = false;
            alert('It Fails!!');
        }); 
  }

  
  goBack() {
    this.location.back();
  }

  
  /**shot notes popup start by sindhu */
  selectedSceneId: any;

  sceneId: string;
  sluglineId: string;
  sluglineNumber: string;

  ViewShotNotes(newshotnotes,shot_id,shotId,shotNotes,shotlistdescription,slugline_id,scene_id,sluglineNumber)
  {

    console.log(sluglineNumber);
    this.sceneId=scene_id;
    this.GetMemoryDetails();
    this.sluglineId=slugline_id;

    this.take_id="";
    this.take="";
    this.TakeForm.setValue({
      takecontroller: "",
      memorycontroller: "",
      referencecontroller: ""
    }) 
    this.SaveTakeClick = true;
    this.UpdateTakeClick = false;

    this.ShotNoteList=shotNotes;
    this.Shot_Id=shotId;
    this.Shot_No=shot_id;
    this.Shot_No=shot_id;
    this.shot_Description=shotlistdescription;
    this.sluglineNumber=sluglineNumber;

    this.findShotNotes();
   

    this.Scene_No= this.selectedSceneId;
    this.modalReference = this.modalService.open(newshotnotes, {ariaLabelledBy: 'modal-basic-title',size: 'lg'})
    this.modalReference.result.then((result) => {
      this.closeResult = `Closed with: ${result}`;
    }, (reason) => {
      this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
    });
  }

  private getDismissReason(reason: any): string {
    if (reason === ModalDismissReasons.ESC) {
      return 'by pressing ESC';
    } else if (reason === ModalDismissReasons.BACKDROP_CLICK) {
      return 'by clicking on a backdrop';
    } else {
      return `with: ${reason}`;
    }
  }

  public hasError = (controlName: string, errorName: string) =>{
    return this.TakeForm.controls[controlName].hasError(errorName);
  }

  Addmemorycard(AddMemoryCard)
  {
    this.modalReference1 = this.modalService.open(AddMemoryCard, {ariaLabelledBy: 'modal-basic-title',size: 'lg'});
    this.modalReference.close();
    this.modalReference1.result.then((result) => {
      this.closeResult = `Closed with: ${result}`;
    }, (reason) => {
      this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
    });
  }


  CloseMemoryCard()
  {
    this.modalReference1.close(); 
    this.ViewShotNotes(this.newshotnotes,this.Shot_No,this.Shot_Id,this.ShotNoteList,this.shot_Description,this.sluglineId,this.sceneId,this.sluglineNumber);
  }

  saveshotnote()
  {

    if (this.TakeForm.valid) {
          var randomChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*_-';
          var result = '';
          for ( var i = 0; i < 50; i++ ) {
              result += randomChars.charAt(Math.floor(Math.random() * randomChars.length));
          }

        let shotnotes = 
          { 
            take_id:result,
            take: this.TakeForm.value.takecontroller, 
            memorycard: this.TakeForm.value.memorycontroller,
            reference: this.TakeForm.value.referencecontroller
          };

      
        const user = this.authService.userValue;
        let userId = user.id;

        let MainData = {
          projectId: this.project_id,
          documentId: this.document_id,
          userId: userId,
          shotId: this.Shot_Id,
          sceneId: this.sceneId,
          sluglineId: this.sluglineId,
          shotnotes: shotnotes
        }

        this.ShotDivisonService.updateShotNotes(MainData)
        .subscribe(
          data => {
            this.findShotNotes();
            this.take_id="";
            this.take="";
            this.TakeForm.setValue({
              takecontroller: "",
              memorycontroller: "",
              referencecontroller: ""
            }) 
          }
        );
    }
  }

  findShotNotes()
  {
    const user = this.authService.userValue;
    this.ShotDivisonService.findShotNotes(this.project_id, this.document_id, user.id, this.sluglineId, this.sceneId,this.Shot_Id)
            .subscribe(
              data => {
                  if( data.shotDivisionList[0].shotList[0].shotNotes != undefined)
                  {
                    console.log('find shot takes');
                      this.ShotNoteList = data.shotDivisionList[0].shotList[0].shotNotes;
  
                  }else{
                    console.log('no shot takes');
                    this.ShotNoteList ="";
                   
                  }
                }
              );
  }

  GetMemoryDetails()
  {
    this.ShotDivisonService.findMemoryDetails(this.project_id, this.document_id,this.sceneId)
            .subscribe(
              data => {
                console.log('get memory list');
                     this.memorycardList = data.MemoryCardList;
                     console.log(this.memorycardList);
                }
              );
  }

  onChangeTake(TakeValue) {
    if(TakeValue != '' && this.take != TakeValue )
    {
        var TakeValue=TakeValue;
        this.take_id="";
        var shotnotelist=this.ShotNoteList;
        if(shotnotelist?.length){
          var keepGoing = true;
          var i = 0;
        
          while( keepGoing && i < shotnotelist.length ) {
            if( shotnotelist[i].take === TakeValue ) {
              this.take_id=shotnotelist[i].take_id;
              this.take = shotnotelist[i].take;

              this.TakeForm.setValue({
                takecontroller: shotnotelist[i].take,
                memorycontroller: shotnotelist[i].memorycard,
                referencecontroller: shotnotelist[i].reference
              }) 

              this.SaveTakeClick = false;
              this.UpdateTakeClick = true;
              keepGoing = false;
            } else {
                i++;
            }
          }

          if(this.take_id == "" || this.take_id == undefined)
          {
                this.take_id="";
                this.take =TakeValue;
                this.TakeForm.setValue({
                  takecontroller: TakeValue,
                  memorycontroller: "",
                  referencecontroller: ""
                }) 
                this.SaveTakeClick = true;
                this.UpdateTakeClick = false;
          }
        }
    }
  }

  Updateshotnote()
  {
    if (this.TakeForm.valid) {
    let shotnotes = 
    { 
      take_id:this.take_id,
      take: this.TakeForm.value.takecontroller, 
      memorycard: this.TakeForm.value.memorycontroller,
      reference: this.TakeForm.value.referencecontroller
    };

    let UpdateMainData = {
      documentId: this.document_id,
      shotId: this.Shot_Id,
      sceneId: this.sceneId,
      sluglineId: this.sluglineId,
      shotnotes: shotnotes,
      takeid: this.take_id
    }


  this.ShotDivisonService.FindupdateShotNotes(UpdateMainData)
  .subscribe(
    data => {
     
            this.take_id="";
            this.take="";
            this.TakeForm.setValue({
              takecontroller: "",
              memorycontroller: "",
              referencecontroller: ""
            }) 
            // this.memcard="";
            // this.reference="";
            this.SaveTakeClick = true;
            this.UpdateTakeClick = false;

            this.findShotNotes();
    }
  );
    }
  }


  SaveMemoryCard()
  {
    if (this.MemoryForm.valid) {
        let memorycardDetails = 
          { 
          name:this.MemoryForm.value.memorycardname, 
          size:this.MemoryForm.value.memorycardsize, 
          };
          
        const user = this.authService.userValue;
        let userId = user.id;

        let MainData = {
          documentId: this.document_id,
          sceneId: this.sceneId,
          memorycardDetails: memorycardDetails
        }

        this.ShotDivisonService.updateMemoryCardDetails(MainData)
        .subscribe(
          data => {
          
            this.GetMemoryDetails();
            this.modalReference1.close();
            this.ViewShotNotes(this.newshotnotes,this.Shot_No,this.Shot_Id,this.ShotNoteList,this.shot_Description,this.sluglineId,this.sceneId,this.sluglineNumber);
          }
        );
    }
  }


  /**edit description */
  shotScript: string;

  displayScript(content, shotScript) {
    this.shotScript = this.EncryptService.get(environment.wpsEncryptKey, shotScript);
    this.modalService.open(content, { size: 'lg', centered: true });
  }


  /**shot notes popup end by sindhu  */

  EditShotDivision(list,sluglineid,scene_id) {
    if (list.shotId) {

      this.sluglineId=sluglineid;
      this.sceneId=scene_id;

      const user = this.authService.userValue;
      let userId = user.id;
      const modalRef = this.modalService.open(ShotpopupComponent, { ariaLabelledBy: 'modal-basic-title', size: 'lg' });
      modalRef.componentInstance.selectedText = list;
      modalRef.componentInstance.DataMode = 'Edit';
      modalRef.result.then((result) => {
  
        console.log("Printing Result: ", result);
        let MainUpdData = {
          projectId: this.project_id,
          documentId: this.document_id,
          userId: userId,
          shotId: list.shotId,
          sceneId: this.sceneId,
          sluglineId: this.sluglineId,
          shotType: result[0]
        }


        this.ShotDivisonService.updateShotList(MainUpdData)
          .subscribe(
            data => {
              console.log('resultData', data);
              this.findShotDivision();
            }
          );
        return false;
  
        // this.Title = labels;
        // let shotdivision = { shotType: result[0], ShotHighlight: this.Title[0], shotFrom: 'Non-Script' };
        // this.stringifiedData = JSON.stringify({ shotType: result, ShotHighlight: this.Title });
  
        // $("#SL_heads").load(location.href + "#SL_heads");
        // let MainData = {
        //   project_id: this.project_id,
        //   document_id: this.document_id,
        //   userId: userId,
        //   scene_id: this.sceneId,
        //   slugline_id: this.sluglineId,
        // }
        // console.log("Printing Shot Division: ", shotdivision);
        // this.SaveShotDivision(MainData);
  
      }, (reason) => {
        console.log('Err!', reason);
  
      });
    }
  }

  listviewlines: any;
  newShotCount: any;
  len: number;

  findShotDivision() {
    const user = this.authService.userValue;
    this.ShotDivisonService.findShotDivision(this.project_id, this.document_id, user.id, this.sluglineId, this.sceneId)
      .subscribe(
        data => {
          if (data.shotDivisionList[0]?.shotList) {
            console.log('Get_SD_Info', data.shotDivisionList[0].shotList);
            console.log(this.sluglineId, this.sceneId)
            this.listviewlines = data.shotDivisionList[0].shotList;
            this.len = this.listviewlines.length;
            this.newShotCount = data.shotDivisionList[0];

          }
        });

        this.ShotLists = this.AssignedData.shotlist;
          if (this.ShotLists.length != '0') {
            for (let i=0;i<this.ShotLists.length;i++) {

              this.ShotDivisonService.findShotDivision(this.project_id, this.document_id, user.id, this.ShotLists[i].sluglineid, this.ShotLists[i].scene_id)
              .subscribe(
                data => {
                  if (data.shotDivisionList[0]?.shotList) {
                    this.ShotLists[i].shotlist = data.shotDivisionList[0].shotList;
                    if(this.ShotLists[i].sluglineid == this.sluglineId)
                    {
                      this.ShotLists[i].isExpanded = true;
                    }else{
                      this.ShotLists[i].isExpanded = false;
                    }
                   
                  }
                });
          }
        }
  }

}
