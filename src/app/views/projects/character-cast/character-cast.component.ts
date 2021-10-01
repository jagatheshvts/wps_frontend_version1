import { Component, OnInit } from '@angular/core';
import { NgbModal,ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { FormControl,Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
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

  constructor(
    private modalService: NgbModal,
    private Router:Router,
    private projectService:ProjectService,
    private toastr: ToastrService,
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
  ngOnInit(): void {
    this.project_id = localStorage.getItem('projectId');
    this.document_id = localStorage.getItem('documentId');
    this.document_name = localStorage.getItem('documentName');
    setTimeout(x => { this.project_name = localStorage.getItem('projectName'); },100);

    this.fetchCharacters();



    



  }

  //
  fetchCharacters() {
    this.projectService.fetchDocumentsbyid(this.document_id)

    // this.BreakdownService.FetchSceneNameList("5f72d12c758caa01ed17a35e", "5f87eaf8ae92932dd807e7e7", businessId)
      .subscribe(
        data => {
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

          for(let c=0; c<allCharacters.length; c++) {
            for(let d=0; d<allCharacters[c].length; d++) {
              allCharArry.push(allCharacters[c][d]);
            }
          }
          
          // this.charactersarr = this.scenesList[0].characters;
          this.Finalcharacter = allCharArry;

          this.Finalcharacter.forEach((artist) => {
            if(artist.artistdetails) {
              artist.isNew = false;
            } else {
              artist.isNew = true;
            }
          });

          console.log('characters',this.Finalcharacter);

        })

      function groupBy(list, keyGetter) {
          const map = new Map();
          list.forEach((item) => {
              const key = keyGetter(item);

              const collection = map.get(key);
              if (!collection) {
                  map.set(key, [item]);
              } else {
                  collection.push(item);
              }
          });
          return map;
      }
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
        "mobile":artistMobile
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



}
