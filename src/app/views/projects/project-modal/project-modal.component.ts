import { Component, Output, EventEmitter, Input } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import { ProjectService } from '@app/shared/services/project.service';
import {FormsModule,ReactiveFormsModule} from '@angular/forms';

@Component({
  selector: 'app-project-modal',
  templateUrl: './project-modal.component.html',
  styleUrls: ['./project-modal.component.scss']
})
export class ProjectModalComponent {

  submitted = false;
  myForm: FormGroup;
  loading = false;
  
  constructor(
    private formBuilder: FormBuilder,
    private activeModal: NgbActiveModal,
    private projectService: ProjectService,
    private toastr: ToastrService,
  ) { 
    this.createForm();
  }

  private createForm() {
    this.myForm = this.formBuilder.group({
      project_name: ['', [Validators.required]]   
    });
  }

  isShowDivIf = true;
  isShowDivIf1 = false;

  toggleDiv() {
    if (this.myForm.invalid) {
      return;
  }
    this.isShowDivIf =  !this.isShowDivIf ;
    this.isShowDivIf1 = true;
  }

  toggleDiv1() {
    this.isShowDivIf1 = !this.isShowDivIf1;
    this.isShowDivIf = true;
  }

  get f() { return this.myForm.controls; }

  onSubmit() {
    //console.log("submit form");
    //return;
    this.submitted = true;

    if (this.myForm.invalid) {
        return;
    }

    this.loading = true;

    //console.log(this.f.project_name.value);

    this.projectService.createProject(this.f.project_name.value)
        .subscribe(
            data => {
                //console.log(data);
                if(data.success == true) {
                    this.toastr.success(data.msg, 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
                    this.activeModal.close("added");
                }
                this.loading = false;
            },
            error => {
                //this.toastr.error('Something went wrong. Try again later', 'Error!', { timeOut: 3000, closeButton: true, progressBar: true });
                this.loading = false;
            });
  }
}
