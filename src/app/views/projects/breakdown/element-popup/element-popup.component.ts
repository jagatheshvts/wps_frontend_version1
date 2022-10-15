import { Component, Input, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import {Category } from 'src/app/shared/models/category';
import { ProjectService } from '@app/shared/services/project.service';

@Component({
  selector: 'app-element-popup',
  templateUrl: './element-popup.component.html',
  styleUrls: ['./element-popup.component.scss']
})
export class ElementPopupComponent implements OnInit {
  textselected: String;
  scenesList: any[];
  Finalcharacters: any[];
  SluglineCharacters: any[];
  CharacterErrorMsg: string = "";

  constructor(
    private activeModal: NgbActiveModal,
    private projectService:ProjectService,
  ) { }

  @Input() document_id: any;
  @Input() selectedSluglineCharacters: any;

  prev_item_count: string;
  item_count: string = '1';
  textType: string = '';
  selectedElementText: string = '';  
  selectedText: string = '';  
  selectedTagCategory= new Category(); 
  sceneElement: any;
  tagAllCheckbox: boolean = false;
  popupSubmitDisableButton: boolean = true;
  masterElements = [
    // {
    //   id: 1,
    //   name: 'Character',
    //   color: '#71409C'
    // },
    // {
    //   id: 2,
    //   name: 'Extras',
    //   color: '#32A155'
    // },
    // {
    //   id: 3,
    //   name: 'Props',
    //   color: '#CE5E43'
    // },
    // {
    //   id: 4,
    //   name: 'Set Dressing',
    //   color: '#007CCC'
    // },
    // {
    //   id: 5,
    //   name: 'Costumes',
    //   color: '#FF6F00'
    // },
    // {
    //   id: 6,
    //   name: 'Makeup',
    //   color: '#FF54E6'
    // },
    // {
    //   id: 7,
    //   name: 'Vehicles',
    //   color: '#00B6D5'
    // },
    // {
    //   id: 8,
    //   name: 'Stunts',
    //   color: '#F22348'
    // },
    // {
    //   id: 9,
    //   name: 'Special Effects',
    //   color: '#00B6B6'
    // },
    // {
    //   id: 10,
    //   name: 'Music',
    //   color: '#00BCC6'
    // },
    // {
    //   id: 11,
    //   name: 'Sound',
    //   color: '#DE38AC'
    // },
    // {
    //   id: 12,
    //   name: 'Special Equipment',
    //   color: '#FF223F'
    // }
  ];

  ngOnInit(): void {
    this.fetchCharacters();
  }

  mufunction() {

    var input, filter, ul, li, a, i, txtValue;
    input = document.getElementById("myInput");
    filter = input.value.toUpperCase();
    ul = document.getElementById("myUL");
    li = ul.getElementsByTagName("li");
    for (i = 0; i < li.length; i++) {
      a = li[i].getElementsByTagName("a")[0];
      txtValue = a.textContent || a.innerText;
      if (txtValue.toUpperCase().indexOf(filter) > -1) {
        li[i].style.display = "";
      } else {
        li[i].style.display = "none";
      }
    }
  }

  
 
  setCategory(category) {
    this.selectedTagCategory = category;
    this.popupSubmitDisableButton = false;
    console.log(this.selectedTagCategory);
  }

  tagAllCheckboxClicked() {
    this.tagAllCheckbox = !this.tagAllCheckbox;
  }

  fetchCharacters() {
    this.projectService.fetchDocumentsbyid(this.document_id)
    .subscribe(
      data => {
        console.log('elements:123',data.response);
        // console.log("Printing Crewlist:", data.response.crewlist);
        this.scenesList = data.response.scenesList;
        
        this.masterElements=data.response.breakdown_categories;
        console.log("Printig categories1",this.masterElements)
        // var items = ['hariprasath','réservé', 'premier', 'communiqué', 'café', 'adieu', 'éclair'];
        this.masterElements.sort(function (a, b) {
          return a.name.localeCompare(b.name); //using String.prototype.localCompare()
        });
        console.log("Printig categories2",this.masterElements)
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
        this.SluglineCharacters = allCharacters;
        this.Finalcharacters = allCharArry;
        console.log('characters',this.Finalcharacters);

      }
    );

  }

  addElement() {
    // console.log(this.selectedText, this.selectedElementText, this.selectedTagCategory, this.tagAllCheckbox);
    var SelectedElementName = this.selectedText = this.selectedElementText;
    // console.log("Printing FoundCharacters: ", FoundCharacters);
    if(this.selectedTagCategory.name == "Character") {
      // CHECK IF SELECTED CHARACTER EXISTS IN ALL CHARACTERS
      // var FoundCharacters = this.Finalcharacters.find(x => x.character == SelectedElementName.toLowerCase());
      console.log("Printing selected slugline charecters",this.selectedSluglineCharacters)
      // CHECK IF SELECTED CHARACTER EXISTS IN CURRENT SLUGLINE CHARACTERS
      var FoundCharacters = this.selectedSluglineCharacters.find(x => x == SelectedElementName.toLowerCase());

      if(!FoundCharacters) {
        var passData = {"selectedText": this.selectedText, "selectedElementText": this.selectedElementText, "popupSceneElement": this.sceneElement, "selectedTagCategory": this.selectedTagCategory, "tagAllCheckbox": this.tagAllCheckbox, "action": "add", "count": this.item_count, "prevcount": this.prev_item_count}
        this.activeModal.close(passData);
        this.CharacterErrorMsg = "";
      } else {
        this.CharacterErrorMsg = "Character Already Exists!";
      }
    } else {
      var passData = {"selectedText": this.selectedText, "selectedElementText": this.selectedElementText, "popupSceneElement": this.sceneElement, "selectedTagCategory": this.selectedTagCategory, "tagAllCheckbox": this.tagAllCheckbox, "action": "add", "count": this.item_count, "prevcount": this.prev_item_count}
        this.activeModal.close(passData);
    }
    
  }

  updateElement() {
    console.log(this.item_count);
    console.log(this.sceneElement);
    console.log(this.selectedText, this.selectedTagCategory, this.tagAllCheckbox);
    var passData = {"selectedText": this.selectedText, "selectedElementText": this.selectedElementText, "popupSceneElement": this.sceneElement, "selectedTagCategory": this.selectedTagCategory, "tagAllCheckbox": this.tagAllCheckbox, "action": "update", "count": this.item_count, "prevcount": this.prev_item_count}
    this.activeModal.close(passData);
  }

  removeElement() {
    console.log(this.sceneElement);
    console.log(this.selectedText, this.selectedTagCategory, this.tagAllCheckbox);
    var passData = {"selectedText": this.selectedText, "selectedElementText": this.selectedElementText, "popupSceneElement": this.sceneElement, "selectedTagCategory": this.selectedTagCategory, "tagAllCheckbox": this.tagAllCheckbox, "action": "remove", "count": this.item_count, "prevcount": this.prev_item_count}
    this.activeModal.close(passData);
  }
}
