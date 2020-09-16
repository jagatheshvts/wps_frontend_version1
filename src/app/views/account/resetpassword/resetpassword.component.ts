import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { first } from 'rxjs/operators';
import { ToastrService } from 'ngx-toastr';
import { AccountService} from '@app/shared/services/account.service';
import { AuthService } from '@app/shared/services/auth.service';


@Component({
  // selector: 'app-resetpassword',
  templateUrl: './resetpassword.component.html',
  styleUrls: ['./resetpassword.component.scss']
})
export class ResetpasswordComponent implements OnInit {
  form: FormGroup;
  loading = false;
  submitted = false;
  returnUrl: string;
  passwordDiv=false;
  emailDiv=false;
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
    const emailParam= this.route.snapshot.queryParams['emailParam'];
    console.log(emailParam);
    if(emailParam=="" || emailParam==undefined){
      this.emailDiv=true;
    }
    else{
        // we need to call api to check wheather email link valid or not show passwordDiv or else show error message
        this.passwordDiv=true;
    }
    this.form = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
   
      });

      // get return url from route parameters or default to '/'
      this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || 'screenplay';
  }


  get f() { return this.form.controls; }


  onSubmit() {
    // this.passwordDiv=true;
    // this.emailDiv=false;
    this.emailSuccessDiv=true;
    this.textDiv=false;

    console.log("reset password comp submit function called()");
    this.submitted = true;

        // stop here if form is invalid
        if (this.form.invalid) {
            return;
        }

        this.loading = true;
        this.authService.resetpassword(this.f.email.value)
            .pipe(first())
            .subscribe(
              data => {
                this.passwordDiv=true;
                this.emailDiv=false;
                this.toastr.success('Resigtered Email is correct', 'submited successfully!', { timeOut: 3000, closeButton: true, progressBar: true });
                this.router.navigateByUrl(this.returnUrl);
                //this.router.navigate([this.returnUrl]);
                this.loading = false;
            },
            error => {
                this.toastr.error('Resigtered Email is incorrect', 'Submit failed try again!', { timeOut: 3000, closeButton: true, progressBar: true });
                this.loading = false;
            });

  }

}
