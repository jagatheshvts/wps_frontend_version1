import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { resourceLimits } from 'worker_threads';

@Component({
  selector: 'app-add-index',
  templateUrl: './add-index.component.html',
  styleUrls: ['./add-index.component.scss']
})
export class AddIndexComponent implements OnInit {
  @Input() numberOfSlugline : any;
  submitted = false;

  addCard : FormGroup
  constructor(
    private ngbModel : NgbActiveModal,
    private builder : FormBuilder
  ) { }
    sluglineNumbers : any=[];
  ngOnInit(): void {
    this.addCard = this.builder.group({
      sluglineCardNumber : ['',[Validators.required]],
      sluglineType : ['',[Validators.required]],
      sluglineHeading : ['',[Validators.required]],
      sluglineLocations : ['',[Validators.required]]
    })

    this.numberOfSlugline = this.numberOfSlugline + 1;
    if(this.numberOfSlugline > 0){
      for(var i = 1; i<=this.numberOfSlugline; i++){
        var obj = {
          value : i
        }
        this.sluglineNumbers.push(obj);
        console.log("Printig test")
      }
    }
    else if(this.numberOfSlugline == 0){
      var obj = {value : 1}
      this.sluglineNumbers.push(obj);
    }
    console.log("Printing final slugline numbers",this.sluglineNumbers) 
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
      categoryName : '',holder : ''
    }
    this.slugCategory.push(data);

  }

  datafromselection(event,i){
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
    this.submitted =  true;
    if(this.addCard.invalid){
      // alert("invalid");
      return;
    }
    console.log("Printing values",this.addCard.value)
    this.ngbModel.close(this.addCard.value)



  }
}
