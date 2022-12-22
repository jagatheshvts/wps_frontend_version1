import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { element } from 'protractor';
import { flatMap, map } from 'rxjs/operators';
import { resourceLimits } from 'worker_threads';

@Component({
  selector: 'app-add-indexing-scene',
  templateUrl: './add-indexing-scene.component.html',
  styleUrls: ['./add-indexing-scene.component.scss']
})

export class AddIndexingSceneComponent implements OnInit {
  @Input() numberOfSlugline : any;
  @Input() numberOfScene : any;
  @Input() sceneList : any;
  @Input() constSceneNumber : any;
  @Input() constSlugNumber : any;
  @Input() sceneType : any;
  @Input() sceneNumberDown : any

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
    console.log("Priinting sluglien via tecting",this.numberOfScene,"kjhjh",this.sceneType)

      for(var i = 1; i <= this.numberOfScene + 1; i++){
        var obj = {value : i}
        this.finalContent.push(obj);
      }
    var finalSlugNumber;
    
    // for(var j = 0; j < this.sceneList.length + 1; j++){
    //   if(this.sceneList[j]){
    //         var sceneChange = {
    //           sceneNos : this.sceneList[j].sceneNo,
    //           sceneSluglines : []
    //         }
          
    //       if(this.sceneList[j].sceneNo == 1){
    //         for(var k = 1; k <= this.sceneList[j].Sluglines.length + 1; k++ ){
    //           var sceeneObj = {
    //             value : k
    //           }
    //           finalSlugNumber = k
    //           sceneChange.sceneSluglines.push(sceeneObj);
    //         }

    //       }else if (this.sceneList[j].sceneNo > 1){
    //         if(this.sceneList[j].Sluglines.length > 0){
    //           var startingslugline = +this.sceneList[j].Sluglines[0].slugline_heading.numbering
    //           var endingSlugline = +this.sceneList[j].Sluglines[this.sceneList[j].Sluglines.length - 1].slugline_heading.numbering
    //           if (startingslugline != 0 && endingSlugline != 0  ){
    //             startingslugline = startingslugline;
    //             endingSlugline = endingSlugline + 1
    //             for(startingslugline;  startingslugline <= endingSlugline; startingslugline ++ ){
    //               var sceeneObjSecond = {
    //                 value : startingslugline
    //               }
    //               finalSlugNumber = startingslugline
    //               sceneChange.sceneSluglines.push(sceeneObjSecond);
    //             }
    //           }else if(startingslugline == 0 || endingSlugline == 0  ){
    //             // alert("test");
    //             for(var l = 1; l <= this.sceneList[j].Sluglines.length + 1; l++ ){
  
    //               var sceeneObjthird = {
    //                 value : l
    //               }
    //               finalSlugNumber = l
    //               sceneChange.sceneSluglines.push(sceeneObjthird);
    //             }
    //           }
    //         }else if(this.sceneList[j].Sluglines.length == 0){
    //           // alert('test')
    //           var sceeneObjforth = {
    //             value : finalSlugNumber
    //           }
    //           sceneChange.sceneSluglines.push(sceeneObjforth);
    //         }
    //       }
    //       console.log("Perticular scene numbers",sceneChange)
    //       this.finalContent.push(sceneChange)
    //   }else{
    //     if(this.sceneList.length != 0){
    //       var sceneChange1 = {
    //         sceneNos : this.sceneList.length + 1,
    //         sceneSluglines : [{value : finalSlugNumber}]
    //       }
    //       this.finalContent.push(sceneChange1)
    //     }else if(this.sceneList.length == 0){
    //       var sceneChange2 = {
    //         sceneNos : this.sceneList.length + 1,
    //         sceneSluglines : [{value : 1}]
    //       }
    //       this.finalContent.push(sceneChange2)
    //     }
    //   }
    // }
    // console.log("Printing final testing output",this.finalContent)
    if(this.sceneType == 'top' ){
      this.addCard = this.builder.group({
        sceneCardNumber : ['',[Validators.required]],
        // sluglineCardNumber : ['',[Validators.required]],
        // sluglineType : ['INT.',[Validators.required]],
        sceneHeading : ["",[Validators.required]],
        // sluglineLocations : ['morning',[Validators.required]],
        // slugline_Synopsis : ['' , [Validators.required]]
      })
      
    }else if(this.sceneType == 'down'){
      console.log("Prinitng data",this.sceneNumberDown, "Data 1", this.sceneType)
      this.addCard = this.builder.group({
        sceneCardNumber : [this.sceneNumberDown.toString(),[Validators.required]],
        // sluglineCardNumber : ['',[Validators.required]],
        // sluglineType : ['INT.',[Validators.required]],
        sceneHeading : ["",[Validators.required]],
        // sluglineLocations : ['morning',[Validators.required]],
        // slugline_Synopsis : ['' , [Validators.required]]
      })

    }
    return ;
    if((this.constSceneNumber == '' || this.constSceneNumber == null || this.constSceneNumber == undefined )&& (this.constSlugNumber == '' || this.constSlugNumber == null || this.constSlugNumber == undefined)){
    }else if(this.constSceneNumber && this.constSlugNumber){
      this.addCard = this.builder.group({
        sceneCardNumber : [this.constSceneNumber.toString(),[Validators.required]],
        sluglineCardNumber : [this.constSlugNumber.toString(),[Validators.required]],
        sluglineType : ['INT.',[Validators.required]],
        sluglineHeading : ["",[Validators.required]],
        sluglineLocations : ['morning',[Validators.required]],
        slugline_Synopsis : ['' , [Validators.required]]
      })
      this.sceneChange();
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
    // this.addCard.value.category = this.slugCategory;
    console.log("Printing values",this.addCard.value)
    // console.log("printing content values",)
    // return false;
    this.submitted =  true;
    if(this.addCard.invalid){
      // alert("invalid");
      return;
    }
    this.ngbModel.close(this.addCard.value)



  }
  sceneChange(){
    console.log('event',this.addCard.value)
    this.finalContent.map(result => {
      if(result.sceneNos == this.addCard.value.sceneCardNumber){
        this.finalSluglineNumbers = result.sceneSluglines
      }
    })
    
  }
}
