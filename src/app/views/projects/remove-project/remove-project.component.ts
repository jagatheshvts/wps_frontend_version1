import { Component, OnInit, Input } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ProjectService } from '@app/shared/services/project.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-remove-project',
  templateUrl: './remove-project.component.html',
  styleUrls: ['./remove-project.component.scss']
})
export class RemoveProjectComponent implements OnInit {

  constructor(
    private formBuilder: FormBuilder,
    private activeModal: NgbActiveModal,
    private projectService: ProjectService,
    private toastr: ToastrService
  ) { }

  IsOTPVerified: boolean = false;

  otpForm: FormGroup;
  otpSubmitted = false; 

  @Input() projectId: any;
  @Input() IsOTPSent: any;

  ngOnInit(): void {
    this.otpForm = this.formBuilder.group({
      otp: ['', Validators.required]
    });
  }

  get otpf() { return this.otpForm.controls; }

  onOTPSubmit() {
    this.otpSubmitted = true;       
    if (this.otpForm.invalid) {
        return;
    }

    this.projectService.removeProjectWithOTP(this.projectId, this.otpf.otp.value).
    subscribe(
      data => {
        this.toastr.success('Project Removed Successfully...', 'OTP Verified!', { timeOut: 3000, closeButton: true, progressBar: true });
        // this.activeModal.close({OTP: this.otpf.otp.value});
        this.activeModal.close();
      },
      error => {
          this.toastr.error('Invalid OTP!', 'OTP Error!', { timeOut: 3000, closeButton: true, progressBar: true });
      });

    // console.log(this.otpf.otp.value);
    // this.activeModal.close({OTP: this.otpf.otp.value});
  }

}
