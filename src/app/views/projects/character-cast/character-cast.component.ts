import { Component, OnInit } from '@angular/core';
import { NgbModal,ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { FormControl,Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { NavigationService, IMenuItem, IChildItem } from '@app/shared/services/navigation.service';
import { ProjectService } from '@app/shared/services/project.service';
import * as $ from 'jquery';



@Component({
  selector: 'app-character-cast',
  templateUrl: './character-cast.component.html',
  styleUrls: ['./character-cast.component.scss']
})
export class CharactercastComponent implements OnInit {
  enableEditIndex = null;
  project_id: string;
  document_id: string;
  scene_id:string;
  document_name: string = "";
  project_name: string = "";
  characterNameList:any;
  modalReference: any;
  isEditing: boolean = false;

  IsDesignation: boolean = true;
  myFlagForSlideToggle: boolean = true;

  constructor(
    private modalService: NgbModal,
    private Router:Router,
    private projectService:ProjectService,
    private toastr: ToastrService,
    private navigationService: NavigationService,
  ) {

  }
  crewlist: any =[];
  crewarraylist: any =[];
  scenesList: any=[];
  artistDetails: any=[];
  characters: any=[];
  character: any=[];
  infarray: any=[];
  charactersarr: any=[];
  Finalcharacter: any=[];
  characterslist: any=[];
  Finalcharacters: any=[];
  loading = false;
  characterslists: any=[];
  moduleInnerLoading: boolean = false;

  ngOnInit(): void {
    this.project_id = localStorage.getItem('projectId');
    this.document_id = localStorage.getItem('documentId');
    setTimeout(x => { 
      this.document_name = localStorage.getItem('documentName');
      this.project_name = localStorage.getItem('projectName'); 
    },100);

    this.navigationService.publishNavigationChange(this.project_id, this.document_id);
    this.fetchCharacters();
    this.fetchSluglineById();
    this.moduleInnerLoading = true;
    
  }

  //
  fetchSluglineById() {
    var sluglineId = 'bd3163dc-706e-4196-a3e1-27ef9fcba3bf';
    this.projectService.getSluglineById(this.document_id, sluglineId)
    .subscribe(sluglineData => {
      console.log("Printing Slugline Data: ", sluglineData);
    });
  }

  fetchCharacters() {
    this.projectService.fetchDocumentsbyid(this.document_id)

    // this.BreakdownService.FetchSceneNameList("5f72d12c758caa01ed17a35e", "5f87eaf8ae92932dd807e7e7", businessId)
      .subscribe(
        data => {
          this.moduleInnerLoading = false;
          console.log('elements:',data.response.scenesList);
          // console.log("Printing Crewlist:", data.response.crewlist);
          this.scenesList = data.response.scenesList;
          this.scene_id =this.scenesList[0].scene_id;
          console.log('scene_id',this.scene_id);
          this.infarray = this.scenesList;

          let allCharacters = [];
          let allCharArry = [];

          for(let eachScChar of this.scenesList) {
            allCharacters.push(eachScChar.characters);
          }

          // console.log("Printing All Caharacters: ", allCharacters);

          var TotalCharacters = [];
          for(let c=0; c<allCharacters.length; c++) {
            for(let d=0; d<allCharacters[c].length; d++) {
              var characterDataFound = TotalCharacters.find(e => e.character === allCharacters[c][d].character);
              // console.log("Printing Character Found: ",allCharacters[c][d].character+' @ '+characterDataFound);
              if(!characterDataFound) {
                allCharArry.push(allCharacters[c][d]);
                TotalCharacters.push(allCharacters[c][d]);
              }
              // selectedSluglineList["slugline_elements_data"].splice(elementDataIndex, 1);
            }
          }
          // console.log("Printing Total Characters: ", TotalCharacters);
          
          this.Finalcharacter = allCharArry.sort((a, b) => a.castId - b.castId);    // SORTED CHARACTERS
          // this.charactersarr = this.scenesList[0].characters;
          // this.Finalcharacter = allCharArry;   // NO SORTING

          // this.Finalcharacter.forEach((artist) => {
          //   if(artist.artistdetails) {
          //     artist.isNew = false;
          //   } else {
          //     artist.isNew = true;
          //   }
          // });

          console.log('characters',this.Finalcharacter);

        })

  }

  editactorartist(artistData) {

    let artistName = "";
    let artistEmail = "";
    let artistMobile = "";

    this.character = artistData.character;

    console.log('characters',this.characters);
    if(artistData.isNew == true) {
      artistName = artistData.artist;
      artistEmail = artistData.email;
      artistMobile = artistData.mobile;
    } else if (artistData.isNew == false) {
      // Proceed to Update
      artistName = artistData.artistdetails.artist;
      artistEmail = artistData.artistdetails.email;
      artistMobile = artistData.artistdetails.mobile;
    }
    this.isEditing = false;
    this.enableEditIndex = null;
    this.artistDetails = {
        "artist":artistName,
        "email":artistEmail,
        "mobile":artistMobile,
        "IsFixedPayment": artistData.IsFixedPayment,
        "FixedSalary": artistData.FixedSalary,
        "IsCallSheetRates": artistData.IsCallSheetRates,
        "Price": artistData.Price,
        "DoubleCost": artistData.DoubleCost,
        "SpecialCost": artistData.SpecialCost,
        "SundayCost": artistData.SundayCost,
        "IsDailyBeta": artistData.IsDailyBeta,
        "DailyBetaAmount": artistData.DailyBetaAmount
    };
    console.log('character',this.character);
    console.log('ArtistDetails',this.artistDetails);


    this.projectService.updateDocumentactorartist(this.project_id,this.document_id,this.scene_id,this.character,this.artistDetails)
    .subscribe(
      data => {
        console.log('semo',data);
          if(data.success == true) {
              this.fetchCharacters();
              this.toastr.success(data.msg, 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });

          }
          this.loading = false;
      },
      error => {
          this.loading = false;
      });
  }

  switchEditMode(i) {
    this.isEditing = false;
    this.enableEditIndex = i;
  }

  updateCharacterDetails(actor) {

    this.projectService.updateCharacterStatus(this.project_id,this.document_id,this.scene_id,actor.character,actor)
    .subscribe(
      data => {
          if(data.success == true) {
              this.fetchCharacters();
              this.toastr.success(data.msg, 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });

          }
          this.loading = false;
      },
      error => {
          this.loading = false;
      });

  }

  changeDesignation(event, actor) {
    actor.IsDesignation = event.checked;
  }


  SelectFixedPayment(IsFixedPayment, CatgIndx){
    // console.log("Printing Finalcharacter: ",this.Finalcharacter);
    this.Finalcharacter[CatgIndx].IsFixedPayment = IsFixedPayment;
    // this.FixedPayment = IsFixedPayment;
    setTimeout(x => console.log("Printing FixedPayment After: ", this.Finalcharacter), 50);
  }
  SelectCallSheetRates(IsCallSheetRates, CatgIndx){
    this.Finalcharacter[CatgIndx].IsCallSheetRates = IsCallSheetRates;
    // this.DailyBeta = IsDailyBeta;
    // setTimeout(x => console.log("Printing DailyBeta After: ", this.DailyBeta), 50);
  }
  SelectDailyPayment(IsDailyBeta, CatgIndx){
    this.Finalcharacter[CatgIndx].IsDailyBeta = IsDailyBeta;
    // this.DailyBeta = IsDailyBeta;
    // setTimeout(x => console.log("Printing DailyBeta After: ", this.DailyBeta), 50);
  }


}
