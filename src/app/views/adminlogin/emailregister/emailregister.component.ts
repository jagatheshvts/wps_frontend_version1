import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { ProjectService } from '@app/shared/services/project.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { inputs } from '@syncfusion/ej2-angular-documenteditor/src/document-editor/documenteditor.component';

@Component({
  selector: 'app-emailregister',
  templateUrl: './emailregister.component.html',
  styleUrls: ['./emailregister.component.scss']
})
export class EmailregisterComponent implements OnInit, OnChanges {
  userForm: FormGroup;
  @Input() templateValue: any;
  @Input() templateType: any;
  @Input() emailtemplateSend: any;

  showsubmit: boolean
  showsendlink: boolean






  constructor(private modal: NgbActiveModal,
    private projectService:ProjectService ) { }


  ngOnInit(): void {

    // if (this.templateType == "edit") {

    //   this.showsubmit = true

    // }

    // if (this.templateType == "sendLinkEmail") {
      
    // }

    // else if(this.showsubmit = true){

    // }


    if (this.templateType == "edit") {
      this.userForm = new FormGroup({
        templatename: new FormControl(this.templateValue.templatename),
        inputmessage1: new FormControl(this.templateValue.inputmessage1),
        messagedescription: new FormControl(this.templateValue.messagedescription),
        inputmessage2: new FormControl(this.templateValue.inputmessage2),

      })
      this.showsubmit = true

    } else if (this.templateType == "sendLinkEmail") {

      this.userForm = new FormGroup({
        templatename: new FormControl(this.emailtemplateSend.templatename),
        inputmessage1: new FormControl(this.emailtemplateSend.inputmessage1),
        messagedescription: new FormControl(this.emailtemplateSend.messagedescription),
        inputmessage2: new FormControl(this.emailtemplateSend.inputmessage2),
      })
      this.showsendlink = true

    } else {
      this.userForm = new FormGroup({
        templatename: new FormControl(''),
        inputmessage1: new FormControl(''),
        messagedescription: new FormControl(''),
        inputmessage2: new FormControl(''),
      })
      this.showsubmit = true


    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log("kill", changes)
    if (this.templateType == "sendLinkEmail") {
      this.userForm = new FormGroup({
        templatename: new FormControl(changes.emailtemplateSend.currentValue.templatename),
        inputmessage1: new FormControl(changes.emailtemplateSend.currentValue.inputmessage1),
        messagedescription: new FormControl(changes.emailtemplateSend.currentValue.messagedescription),
        inputmessage2: new FormControl(changes.emailtemplateSend.currentValue.inputmessage2),
      })
    }
  }


  quillConfig = {
    toolbar: { 
      container: [
        ['bold', 'italic', 'underline', 'strike'],
        [{ 'size': ['xsmall', 'small', 'medium', 'large', 'xlarge'] }],
        [{ 'align:': [] }],
        ['clean']
        ['link']

      ]
    }
  }

  submit() {

      

    console.log(this.userForm.value)
    this.modal.close(this.userForm.value)

  }

  sendlink(userForm){

    console.log("this is userform value",userForm.templatename)

    this.projectService.emaillink(userForm)
    .subscribe(data=>{
      console.log("Pritning data",data)

    },
    err =>{
      console.log("Printing err",err)
    })



  }



}
