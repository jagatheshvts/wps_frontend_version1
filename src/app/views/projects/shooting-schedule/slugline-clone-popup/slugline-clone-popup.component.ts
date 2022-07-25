import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ShootingScheduleService } from '@app/shared/services/shooting-schedule.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-slugline-clone-popup',
  templateUrl: './slugline-clone-popup.component.html',
  styleUrls: ['./slugline-clone-popup.component.scss']
})
export class SluglineClonePopupComponent implements OnInit {
  cloneForm: FormGroup;
  @Input() assignedDays: any;
  @Input() unassignedDays: any;
  @Input() document_id: string;
  @Input() weeks: any;
  @Input() index: any;
  @Input() SluglinName: any;
  @Input() LocationName: any;
  
  submitted: boolean = false;
  mapshot: any;
  cloneshot: any;
  constructor(public activeModal: NgbActiveModal, private formBuilder: FormBuilder,
    protected shootingScheduleService: ShootingScheduleService,
    private toastr: ToastrService) { }
  ngOnInit() {
    this.cloneForm = this.formBuilder.group({
      sluglinenotesref: ['', [Validators.required]],
      sluglinenotes: ['',]
    });
  }

  // convenience getter for easy access to form fields
  get f() { return this.cloneForm.controls; }

  updateshootingSchedule() {
    let UpdateScheduleData = [{
      assigned: this.assignedDays,
      unassigned: this.unassignedDays[0],
    }]
    console.log("this is definition of the elements inside a menu",UpdateScheduleData)

    this.shootingScheduleService.updateshootingscheduleById(this.document_id, UpdateScheduleData)
      .subscribe(
        data => {
          if (data.success) {
            this.toastr.success(data.msg, 'Cloned Success!', { timeOut: 3000, closeButton: true, progressBar: true });
          }
        },
        error => {
          // this.toastr.error('Something went wrong. Try again later', 'Error!', { timeOut: 3000, closeButton: true, progressBar: true });
        }).add(() => { // called when subscribe is complete
          this.activeModal.close();
        });

  }

  public clone() {
    this.submitted = true;
    if (this.cloneForm.invalid) {
      return;
    }
    console.log("this is clone shot",this.cloneshot)
    this.mapshot = this.unassignedDays[0].shotlist.map(x => x);
    this.cloneshot = JSON.parse(JSON.stringify(this.mapshot.splice(this.index, 1))); // deep copy without reference
    console.log("this is clone shot",this.cloneshot)
    this.cloneshot[0].sluglinenotes = this.f.sluglinenotes.value;
    this.cloneshot[0].sluglinenotesref = this.f.sluglinenotesref.value;
    this.cloneshot[0].iscloned = true;
    this.unassignedDays[0].shotlist.splice(this.index + 1, 0, this.cloneshot[0]);
    this.weeks[0].unassigned.push(this.unassignedDays[0]);
    console.log(this.weeks);
    console.log(this.unassignedDays[0].shotlist);
    this.updateshootingSchedule();
  }
}
