import { Component, OnInit, Input, ViewChild, ElementRef } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { first } from 'rxjs/operators';
import { ToastrService } from 'ngx-toastr';
import { AccountService} from '@app/shared/services/account.service';
import { AuthService } from '@app/shared/services/auth.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { DatePipe } from '@angular/common';


@Component({
  selector: 'app-password',
  templateUrl: './password.component.html',
  styleUrls: ['./password.component.scss']
})
export class PasswordComponent implements OnInit {
  // @Input() password;
  @Input() id: string;
  @Input() setpassword: string;
  @Input() reset: string;
  form: FormGroup;
  loading = false;
  submitted = false;
  returnUrl: string;


  constructor(
    private formBuilder: FormBuilder,
        private route: ActivatedRoute,
        private router: Router,
        private accountService: AccountService,
        private toastr: ToastrService,
        private authService: AuthService,
        private ngmodel:NgbModal,
        private datePipe:DatePipe

  ) { }
  @ViewChild('Subscription_popup') subscription:ElementRef;


  ngOnInit(): void {

    this.form = this.formBuilder.group({
        new_password: ['', [Validators.required,Validators.minLength(6),Validators.maxLength(20)]],
        confirm_password: ['', [Validators.required,Validators.minLength(6),Validators.maxLength(20)]],
        id_hidden: [''],   
        setpassword_hidden: [''],
        reset_hidden: [''],
      });
      this.form.patchValue({
        id_hidden: this.id,
        setpassword_hidden: this.setpassword,
        reset_hidden: this.reset,
      });
      // get return url from route parameters or default to '/'
      if(this.setpassword!="" && this.setpassword!=undefined) {
        this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || 'projects';
      } else if(this.reset!="" && this.reset!=undefined) {
        this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || 'account/login';
      }
  }


  get f() { return this.form.controls; }

  modelreference:any;
  finalDate:any;
  onSubmit() {

    this.submitted = true;

    // stop here if form is invalid
    if (this.form.invalid) {
        return;
    }

    this.loading = true;
    if(this.setpassword!="" && this.setpassword!=undefined) {
      console.log("Set password API Called");
      this.authService.emailVerifyLink(this.f.id_hidden.value, this.f.setpassword_hidden.value, this.f.new_password.value,this.f.confirm_password.value)
            .subscribe(
              data => {
                this.toastr.success(data.msg, 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
                if(data.msg){
                  //CODE BY HARI
                    var validateDate = new Date();
                    validateDate.setDate(validateDate.getDate() + 30);
                    this.finalDate=this.datePipe.transform(validateDate ,'dd-MM-yyyy')
                    console.log("Printing dates",this.finalDate)
                    // return false;
                    this.modelreference=this.ngmodel.open(this.subscription,{
                      ariaLabelledBy: "modal-basic-title",
                      windowClass:'popup',
                      backdrop:'static',
                      size: "lg",
                      keyboard:false
                    })
                    
                    this.loading = false;
                }
            },
            error => {
                //this.toastr.error('Password not matched', 'Password change failed try again!', { timeOut: 3000, closeButton: true, progressBar: true });
                this.loading = false;
            });
    } else if(this.reset!="" && this.reset!=undefined) {
      console.log("Change password API Called");
      this.authService.passwordreset(this.f.id_hidden.value, this.f.reset_hidden.value, this.f.new_password.value, this.f.confirm_password.value)
            .subscribe(
              data => {
                this.toastr.success(data.msg, 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
                this.router.navigateByUrl(this.returnUrl);
                this.loading = false;
            },
            error => {
                //this.toastr.error('Password not matched', 'Password change failed try again!', { timeOut: 3000, closeButton: true, progressBar: true });
                this.loading = false;
            });
    }        
  }

  close_popup = () =>{
    this.router.navigateByUrl(this.returnUrl);
    this.modelreference.close();
  }

}
