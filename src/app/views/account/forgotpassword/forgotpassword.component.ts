import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { first } from 'rxjs/operators';
import { ToastrService } from 'ngx-toastr';
import { AccountService} from '@app/shared/services/account.service';
import { AuthService } from '@app/shared/services/auth.service';

@Component({
  templateUrl: './forgotpassword.component.html',
  styleUrls: ['./forgotpassword.component.scss']
})
export class ForgotpasswordComponent implements OnInit {
  form: FormGroup;
  loading = false;
  submitted = false;
  returnUrl: string;
  emailDiv=true;
  textDiv = true;
  emailSuccessDiv =false;


  constructor(
    private formBuilder: FormBuilder,
        private route: ActivatedRoute,
        private router: Router,
        private accountService: AccountService,
        private toastr: ToastrService,
        private authService: AuthService

  ) { }

  ngOnInit(): void {    
    this.form = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
   
      });
      // get return url from route parameters or default to '/'
      this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || 'account/login';
  }


  get f() { return this.form.controls; }


  onSubmit() {    

    //console.log("reset password comp submit function called()");
    this.submitted = true;

        // stop here if form is invalid
        if (this.form.invalid) {
            return;
        }

        this.loading = true;
        this.authService.resetpassword(this.f.email.value)
            .subscribe(
              data => {
                //if(data.success == true) {
                  this.emailSuccessDiv=true;
                  this.textDiv=false;
                  this.toastr.success(data.msg, 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
                  //this.router.navigateByUrl(this.returnUrl);                    
                //}
                this.loading = false;
            },
            error => {
                //this.toastr.error('Resigtered Email is incorrect', 'Submit failed try again!', { timeOut: 3000, closeButton: true, progressBar: true });
                this.loading = false;
            });

  }

}
