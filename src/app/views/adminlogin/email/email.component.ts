import { Component, OnInit } from '@angular/core';
import { ProjectService } from '@app/shared/services/project.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { EmailregisterComponent } from '../emailregister/emailregister.component';

@Component({
  selector: 'app-email',
  templateUrl: './email.component.html',
  styleUrls: ['./email.component.scss']
})
export class EmailComponent implements OnInit {

  getEmail:any;
  emailTemplates : any =[];
  editorcontent:any;

  showsendlink:boolean

  constructor( private popupService:NgbModal,
                private projectService:ProjectService) { }

  ngOnInit(): void {
    this.getemailregister()

  }

  getemailregister =()=>{
     this.projectService.getemailregister().subscribe(result =>{
      this.emailTemplates=result.response[0].M_emaillocation;
     })
  }


    goToEmailRegister(){

      const getEmail=this.popupService.open(EmailregisterComponent,{
        ariaLabelledBy: 'modal-basic-title',
        size:'lg'

      })

      getEmail.result.then(emaildata=>{


      var  chars ='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
      var idArray =[12]
      var randomResult=''
      idArray.forEach(element=>{
        for (var i =0; i<element;i++){
          randomResult += chars.charAt(Math.floor(Math.random() *chars.length));
        }
      });


      emaildata.id = randomResult;
      console.log('this is the random id', emaildata.id)
      this.projectService.insertemaillocation(emaildata)
      .subscribe(data=>{
        this.getemailregister();

      })

    })

      
    }

    // subject(sub,subject){
    //   this.editorcontent=subject

    //   const subjects=this.popupService.open(sub,{
    //      ariaLabelledBy: 'modal-basic-title'
    //   })
    //   subjects.result.then(data=>{
        
    //   })

    // }

    // signature(sign,signature){
    //   this.editorcontent=signature

    //   const signatures=this.popupService.open(sign,{
    //     ariaLabelledBy: 'modal-basic-title'
    //   })
    //   signatures.result.then(data=>{

    //   })
    // }

    edittemplate(emailedit){
      const emaileditid= this.popupService.open(EmailregisterComponent,{
        ariaLabelledBy: 'modal-basic-title',
        size:'lg'
      })
     
      emaileditid.componentInstance.templateValue = emailedit;
      emaileditid.componentInstance.templateType = "edit";

      emaileditid.result.then(data =>{

        data.id = emailedit.id
        this.projectService.edittemplate(data).
        subscribe(result=>{
          console.log("get result",result)
          this.getemailregister();

          
        })
      })


    }

    // delete(emailtemplateid){
    //   this.projectService.deleteid(emailtemplateid).
    //   subscribe(data=>{
    //     this.getemailregister()
    //   })
    // }

    

  

}
