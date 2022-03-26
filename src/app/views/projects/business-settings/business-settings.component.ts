import { Component, OnInit } from '@angular/core';
import { NgbModal,ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { NgForm, FormGroup, FormBuilder, Validators, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { first } from 'rxjs/operators';
import { AuthService } from '@app/shared/services/auth.service';
import { ToastrService } from 'ngx-toastr';
import { NavigationService, IMenuItem, IChildItem } from '@app/shared/services/navigation.service';
import { ProjectService } from '@app/shared/services/project.service';
import * as $ from 'jquery';

@Component({
  selector: 'app-business-settings',
  templateUrl: './business-settings.component.html',
  styleUrls: ['./business-settings.component.scss']
})
export class BusinessSettingsComponent implements OnInit {

  form:FormGroup
  project_id: string = "";
  document_id: string = "";
  userId: string = "";
  document_name: string = "";
  project_name: string = "";
  ApiKey: string = "";
  submitted:boolean = false;

  constructor(
    private formBuilder:FormBuilder,
    private router:Router,
    private authService: AuthService,
    private projectService: ProjectService,
    private navigationService: NavigationService,
    private toastr: ToastrService
  ) { }

  ngOnInit(): void {

    // debugger
    this.project_id = localStorage.getItem('projectId');
    this.document_id = localStorage.getItem('documentId');
    setTimeout(x => { 
      this.document_name = localStorage.getItem('documentName');
      this.project_name = localStorage.getItem('projectName'); 
    },100);
    this.navigationService.publishNavigationChange(this.project_id, this.document_id);

    this.form = this.formBuilder.group({
      Business_Email_Id: ['', [Validators.required, Validators.email]],
      Business_APIKEY: ['', Validators.required]
    });

  }

  get Businees_settings() { return this.form.controls; }

  onSubmit_ApiKey() {

    this.submitted = true;
        if (this.form.valid) {

            const user = this.authService.userValue;
            let userId = user.id;
            let Email_Id = this.Businees_settings.Business_Email_Id.value;
            let ApiKey = this.Businees_settings.Business_APIKEY.value;

            let Business_settings =  { 
                  Email_Id: Email_Id,
                  ApiKey: ApiKey,
                  };

            let MainData = {
              userId: userId,
              Business_settings_Fetch:Business_settings
            }

            this.projectService.updatebusiness_settings(MainData)
            .pipe(first())
            .subscribe(
                data => {
                    this.toastr.success('Successfully Logging...', 'Login success!', { timeOut: 3000, closeButton: true, progressBar: true });
                    this.submitted = false;
                    this.form.setValue({
                      Business_Email_Id: "",
                      Business_APIKEY: "",
                    }) 
                },
                error => {
                    this.toastr.error('Incorrect Email!', 'Login error!', { timeOut: 3000, closeButton: true, progressBar: true });
                });


      }
}

}
