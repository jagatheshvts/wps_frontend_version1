import { Component, Input, OnInit } from '@angular/core';
import { ShootingScheduleService } from '@app/shared/services/shooting-schedule.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-slugline-clone-popup',
  templateUrl: './slugline-clone-popup.component.html',
  styleUrls: ['./slugline-clone-popup.component.scss']
})
export class SluglineClonePopupComponent implements OnInit {
  @Input() assignedDays: any;
  @Input() unassignedDays: any;
  @Input() document_id: string;
  @Input() weeks: any;
  @Input() index: any;
  mapshot: any;
  cloneshot: any;
  constructor(public activeModal: NgbActiveModal,
    protected shootingScheduleService: ShootingScheduleService,
    private toastr: ToastrService) { }
  ngOnInit() {
    this.mapshot = this.unassignedDays[0].shotlist.map(x => x);
    this.cloneshot = JSON.parse(JSON.stringify(this.mapshot.splice(this.index, 1))); // deep copy without reference
    this.cloneshot[0].sluglinenotes = this.cloneshot[0]?.sluglinenotes ? this.cloneshot[0].sluglinenotes : "";
  }

  updateshootingSchedule() {
    let UpdateScheduleData = [{
      assigned: this.assignedDays,
      unassigned: this.unassignedDays[0],
    }]

    this.shootingScheduleService.updateshootingscheduleById(this.document_id, UpdateScheduleData)
      .subscribe(
        data => {
          if (data.success) {
            this.toastr.success(data.msg, 'Update Success!', { timeOut: 3000, closeButton: true, progressBar: true });
          }
        },
        error => {
          // this.toastr.error('Something went wrong. Try again later', 'Error!', { timeOut: 3000, closeButton: true, progressBar: true });
        }).add(() => { // called when subscribe is complete
          this.activeModal.close();
        });

  }

  public clone(sluglineNotes) {    
    this.cloneshot[0].sluglinenotes = sluglineNotes;
    this.unassignedDays[0].shotlist.splice(this.index + 1, 0, this.cloneshot[0]);
    this.weeks[0].unassigned.push(this.unassignedDays[0]);
    console.log(this.weeks);
    console.log(this.unassignedDays[0].shotlist);
  this.updateshootingSchedule();
  }
}
