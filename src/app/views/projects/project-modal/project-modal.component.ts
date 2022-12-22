import { Component, Output, EventEmitter, Input, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import { ProjectService } from '@app/shared/services/project.service';
import { FormsModule, ReactiveFormsModule, FormArray } from '@angular/forms';
import { of } from 'rxjs';


@Component({
  selector: 'app-project-modal',
  templateUrl: './project-modal.component.html',
  styleUrls: ['./project-modal.component.scss']
})


export class ProjectModalComponent {

  firstFormGroup: FormGroup;
  secondFormGroup: FormGroup;
  thirdFormGroup: FormGroup;
  fourthFormGroup: FormGroup;

  submitted = false;
  myForm: FormGroup;
  loading = false;
  myModel = true;
  langval: string;

  selectedprotypvalue = [];
  selectedFeaturevalue = [];
  selectedlangvalue = [];

  projecttypelist = [];

  featureslist = [
    { icons: 'i-Pen-5', value: 'WriteScript', name: 'Write Script' },
    { icons: 'i-Dec', value: 'PlanScript', name: 'Plan Script' },
    { icons: 'i-Camera', value: 'Shoot', name: 'Shoot' },
    { icons: 'i-Eye', value: 'ViewScript', name: 'View Script' }
  ];

  languageslist = [];

  constructor(
    private formBuilder: FormBuilder,
    private activeModal: NgbActiveModal,
    private projectService: ProjectService,
    private toastr: ToastrService,
    private _formBuilder: FormBuilder,
  ) {

    const controls = this.featureslist.map(c => new FormControl(false));
    controls[0].setValue(true);
    controls[1].setValue(true);
    controls[2].setValue(true);
    controls[3].setValue(true);

    this.firstFormGroup = this.formBuilder.group({
      project_name: ['', Validators.required]
    });
    this.secondFormGroup = this.formBuilder.group({
      projecttypelist: ['']
    })
    this.thirdFormGroup = this.formBuilder.group({
      featureslist: new FormArray(controls, minSelectedCheckboxes(1))
    });
    this.fourthFormGroup = this.formBuilder.group({
      languageslist: ['']
    });

    // mimic async orders
    of(this.getprojecttypelist()).subscribe(projecttypelist => {
      this.projecttypelist = projecttypelist;
      this.secondFormGroup.controls.projecttypelist.patchValue(this.projecttypelist[0].value);
    });

    of(this.getlanguageslist()).subscribe(languageslist => {
      this.languageslist = languageslist;
      this.fourthFormGroup.controls.languageslist.patchValue(this.languageslist[0].value);
    });

  }

  ngOnInit() {
  }


  getprojecttypelist() {
    return [

      { icons: 'i-Film-Video', value: 'FeatureFilm', name: 'Feature Film' },
      // { icons: 'i-Movie', value: 'WebSeries', name: 'Web Series' },
      // { icons: 'i-Old-TV', value: 'TvSerials', name: 'Tv Serials' },
      // { icons: 'i-Atom', value: 'Advertisement', name: 'Advertisement' },
      // { icons: 'i-Video-5', value: 'ShortFilm', name: 'Short Film' }
    ];
  }

  getlanguageslist() {
    return [

      { icons: 'E', value: 'English', name: 'English' },
      // { icons: 'த', value: 'Tamil', name: 'தமிழ்' },
      // { icons: 'తె', value: 'Telugu', name: 'తెలుగు' },
      // { icons: 'മ', value: 'malayalam', name: 'മലയാളം' },
      // { icons: 'ಕ', value: 'Kannada', name: 'ಕನ್ನಡ' }
    ];
  }

  submitForm1() {
    if(this.firstFormGroup.invalid){
      this.submitted = true;
    }else{
      this.submitted = false;
    }
    console.log(this.firstFormGroup.value);
  }

  submitForm2() {
    console.log(this.secondFormGroup.value);
  }

  submitForm3() {
    this.selectedFeaturevalue = this.thirdFormGroup.value.featureslist
      .map((v, i) => v ? this.featureslist[i].value : null)
      .filter(v => v !== null);

    console.log(this.selectedFeaturevalue);
  }


  isShowDivIf = 1;
  toggleDiv(index) {
    if (this.myForm.invalid) {
      return;
    }
    this.isShowDivIf = index;
    return false;
  }

  get f() { return this.firstFormGroup.controls; }
  get sf() { return this.secondFormGroup.controls; }
  get tf() { return this.thirdFormGroup.controls; }
  get ff() { return this.fourthFormGroup.controls; }

  onSubmit() {

    this.selectedlangvalue = [];
    this.langval = this.fourthFormGroup.value.languageslist;
    this.selectedlangvalue.push(this.langval);
    console.log(this.selectedlangvalue);

    this.submitted = true;

    if (this.firstFormGroup.invalid) {
      return;
    }

    this.loading = true;

    console.log(this.f.project_name.value, this.sf.projecttypelist.value, this.selectedFeaturevalue, this.selectedlangvalue);

    this.projectService.createProject(this.f.project_name.value, this.sf.projecttypelist.value, this.selectedFeaturevalue, this.selectedlangvalue)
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

function minSelectedCheckboxes(min = 1) {
  const validator: Validators = (formArray: FormArray) => {
    const totalSelected = formArray.controls
      .map(control => control.value)
      .reduce((prev, next) => next ? prev + next : prev, 0);

    return totalSelected >= min ? null : { required: true };
  };

  return validator;
}
