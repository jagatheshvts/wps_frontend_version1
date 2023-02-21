import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { ProjectService } from '@app/shared/services/project.service';

@Component({
  selector: 'app-popuptemplates',
  templateUrl: './popuptemplates.component.html',
  styleUrls: ['./popuptemplates.component.scss']
})
export class PopuptemplatesComponent implements OnInit {
  emailTemplates : any =[];

  products = new FormControl();
 
  userForm : FormGroup;
  productsToReturn = [];

  templateType:any;
  templateValue:any
  templateSendValue : any;

  sendLinkEmail = "sendLinkEmail"

  dropDoenChanged = false;



  constructor(private projectService:ProjectService) { }

  ngOnInit(): void {
    this.getemailregister();
    

  }

 

  getemailregister =()=>{
    this.projectService.getemailregister().subscribe(result =>{
     this.emailTemplates=result.response[0].M_emaillocation;

    })
 }
 sendData(event) {

  this.templateSendValue = {}
  this.dropDoenChanged = true
  console.log("change value",this.templateSendValue)
  this.templateSendValue = event.value;
  console.log("change value",this.templateSendValue)
  

  
  
}

 
 


}


