import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { element } from 'protractor';
import { flatMap, map } from 'rxjs/operators';
import { resourceLimits } from 'worker_threads';

@Component({
  selector: 'app-add-index',
  templateUrl: './add-index.component.html',
  styleUrls: ['./add-index.component.scss']
})
export class AddIndexComponent implements OnInit {
  @Input() numberOfSlugline : any;
  @Input() numberOfScene : any;
  @Input() sceneList : any;
  @Input() constSceneNumber : any;
  @Input() constSlugNumber : any;
  @Input() actionType : any;
  @Input() editSlugline : any;
  @Input() decryptSynopsis : any;
  submitted = false;
  hidebtn = false;
  addCard : FormGroup
  constructor(
    private ngbModel : NgbActiveModal,
    private builder : FormBuilder
  ) { }
    sluglineNumbers : any=[];
    sceneNumbers : any = [];
    finalContent :  any = [];
    finalSluglineNumbers:any = [];
    // directAccess = false;
  ngOnInit(): void {
    console.log("Priinting sluglien via tecting",this.sceneList)
    var finalSlugNumber;
    for(var j = 0; j < this.sceneList.length; j++){
      if(localStorage.getItem("documentType") == "1"){
        // Normol numbering a scdene content
        if(this.sceneList[j]){
  
          var sceneObj = {
            sceneNos : this.sceneList[j].sceneNo,
            sceneSluglines : [] 
          }
          var asciiNumbering = true;
          var slugline_value ;
          if(this.sceneList[j].Sluglines.length > 0){
            for(var l=0; l <= this.sceneList[j].Sluglines.length; l++){
  
              if(this.sceneList[j].Sluglines[l]){
  
                slugline_value = this.sceneList[j].Sluglines[l].slugline_heading.numbering
              }else{
  
                slugline_value = this.sceneList[j].sceneNo + String.fromCharCode(96 + l)
              }
              var sluglineObj = {
                value : slugline_value
              }
              sceneObj.sceneSluglines.push(sluglineObj);
            }
          }else {
            var sluglineObjelse = {
              value : this.sceneList[j].sceneNo.toString()
            }
            sceneObj.sceneSluglines.push(sluglineObjelse);
          }
          this.finalContent.push(sceneObj);
        }
      }
      // Asci numbering Content
      else if(localStorage.getItem("documentType") == "0" || !localStorage.getItem("documentType")){
        // alert(2)
        if(this.sceneList[j]){
          var sceneChange = {
            sceneNos : this.sceneList[j].sceneNo,
            sceneSluglines : []
          }
          
          if(this.sceneList[j].sceneNo == 1){
            for(var k = 1; k <= this.sceneList[j].Sluglines.length + 1; k++ ){
              var sceeneObj = {
                value : k
              }
              finalSlugNumber = k
              sceneChange.sceneSluglines.push(sceeneObj);
            }

          }else if (this.sceneList[j].sceneNo > 1){
            if(this.sceneList[j].Sluglines.length > 0){
              var startingslugline = +this.sceneList[j].Sluglines[0].slugline_heading.numbering
              var endingSlugline = +this.sceneList[j].Sluglines[this.sceneList[j].Sluglines.length - 1].slugline_heading.numbering
              if (startingslugline != 0 && endingSlugline != 0  ){
                startingslugline = startingslugline;
                endingSlugline = endingSlugline + 1
                for(startingslugline;  startingslugline <= endingSlugline; startingslugline ++ ){
                  var sceeneObjSecond = {
                    value : startingslugline
                  }
                  finalSlugNumber = startingslugline
                  sceneChange.sceneSluglines.push(sceeneObjSecond);
                }
              }else if(startingslugline == 0 || endingSlugline == 0  ){
                // alert("test");
                for(var l = 1; l <= this.sceneList[j].Sluglines.length + 1; l++ ){
  
                  var sceeneObjthird = {
                    value : l
                  }
                  finalSlugNumber = l
                  sceneChange.sceneSluglines.push(sceeneObjthird);
                }
              }
            }else if(this.sceneList[j].Sluglines.length == 0){
              // alert('test')
              var sceeneObjforth = {
                value : finalSlugNumber
              }
              sceneChange.sceneSluglines.push(sceeneObjforth);
            }
          }
          console.log("Perticular scene numbers",sceneChange)
          this.finalContent.push(sceneChange)
        }
        else{
          if(this.sceneList.length != 0){
            var sceneChange1 = {
              sceneNos : this.sceneList.length + 1,
              sceneSluglines : [{value : finalSlugNumber}]
            }
            this.finalContent.push(sceneChange1)
          }else if(this.sceneList.length == 0){
            var sceneChange2 = {
              sceneNos : this.sceneList.length + 1,
              sceneSluglines : [{value : 1}]
            }
            this.finalContent.push(sceneChange2)
          }
        }
      }
    }
    console.log("Printing final testing output",this.finalContent)

    if(this.actionType == "Up"){
      // Random Add index
      this.addCard = this.builder.group({
        sceneCardNumber : ['',[Validators.required]],
        sluglineCardNumber : ['',[Validators.required]],
        sluglineType : ['INT.',[Validators.required]],
        sluglineHeading : ["",[Validators.required]],
        sluglineLocations : ['morning',[Validators.required]],
        slugline_Synopsis : ['' , [Validators.required]]
      })
    }else if(this.actionType == "Down"){
      // Next card add Index
      console.log("Prinitng scene number",this.constSlugNumber);
      this.addCard = this.builder.group({
        sceneCardNumber : [this.constSceneNumber.toString(),[Validators.required]],
        sluglineCardNumber : [this.constSlugNumber.toString(),[Validators.required]],
        sluglineType : ['INT.',[Validators.required]],
        sluglineHeading : ["",[Validators.required]],
        sluglineLocations : ['morning',[Validators.required]],
        slugline_Synopsis : ['' , [Validators.required]]
      })
      this.sceneChange();
    }else if( this.actionType == "Edit"){
      // Edit Index Card
      this.addCard = this.builder.group({
        sceneCardNumber : [this.editSlugline.sceneNo.toString(),[Validators.required]],
        sluglineCardNumber : [this.editSlugline.slugline_heading.numbering.toString(),[Validators.required]],
        sluglineType : [this.editSlugline.slugline_heading.context.en,[Validators.required]],
        sluglineHeading : [this.editSlugline.slugline_heading.setting.en,[Validators.required]],
        sluglineLocations : [this.editSlugline.slugline_heading.sequence.en,[Validators.required]],
        slugline_Synopsis : [this.decryptSynopsis , [Validators.required]],
        sluglineSaveType : "Update"
      })
      this.sceneChange();
      this.addCard.controls['sceneCardNumber'].disable();
      this.addCard.controls['sluglineCardNumber'].disable();
    }
  }

  get f() { return this.addCard.controls; }


  BlotTypes = [
    { value: 1, name: 'action', shortkey: 'A', description: 'Action',holder : 'Eg : Hari going to room' },
     { value: 2, name: 'character', shortkey: 'C', description: 'Character',  holder : 'Eg : Hari' },
     { value: 4, name: 'dialogue', shortkey: 'D', description: 'Dialogue', holder : 'Eg : Hi Ram how are you?' },
     { value: 7, name: 'note', shortkey: 'N', description: 'Notes', holder:'Eg : Inside a room' },
     {  name: 'synopsis', shortkey: 'Y', description: 'Synopsis',holder:"Eg : Scene finished" }
  ];
  SluglineTypes = [
    {
      value : 1, name:'INT.'
    },
    {
      value : 2, name:'EXT.'
    },
    {
      value : 3, name:'INT/EXT.'
    },
    {
      value : 4, name:'EXT/INT.'
    }
  ];

  locations = [
    {
      value : 5, name:'Day',content : 'day' 
    },
    {
      value : 6, name:'Night',content : 'night' 
    },
    {
      value : 1, name:'Morning',content : 'morning' 
    },
    {
      value : 2, name:'Afternoon',content : 'afternoon'
    },
    {
      value : 3, name:'Evening',content:'evening'
    },
    {
      value : 4, name:'Midnight',content:'midnight'
    }
  ] 
  close_popup(){
    this.ngbModel.close(true)
  }
  slugCategory :any =  [];
  addCatagery(){
    console.log("Printing slugcategory",this.slugCategory)
    var data = {
      categoryName : '',holder : '',content : ''
    }
    this.slugCategory.push(data);

  }

  datafromselection(event,i){
    console.log("Printing blottypes values",)
    console.log("Printing Event",event)
    console.log("Printing i",i)
    console.log("Printing slugcategory",this.slugCategory)
    this.changePlaceholder();
  }

  changePlaceholder(){
    this.slugCategory.map(result =>{
      // console.log("Printing result",result)
      this.BlotTypes.map(element =>{
        if(result.categoryName == element.description){
          result.holder = element.holder;
        }
      })
    })
  }
  removeProdOffice(index){
    console.log("Printing one",this.slugCategory)
    this.slugCategory.splice(index , 1)
    console.log("Printing Two",this.slugCategory)
  }

  cardData(){
    this.addCard.value.category = this.slugCategory;
    console.log("Printing values",this.addCard.value)
    // return false;
    this.submitted =  true;
    if(this.addCard.invalid){
      // alert("invalid");
      return;
    }
    this.ngbModel.close(this.addCard.value)



  }
  sceneChange(){
    console.log('event content data',this.addCard)
    this.finalContent.map(result => {
      if(result.sceneNos == this.addCard.value.sceneCardNumber){
        this.finalSluglineNumbers = result.sceneSluglines
      }
    })
    
  }
}
