import { Component, OnInit, Input } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { first } from 'rxjs/operators';
import { ToastrService } from 'ngx-toastr';
import { AccountService} from '@app/shared/services/account.service';
import { AuthService } from '@app/shared/services/auth.service';


@Component({
  selector: 'app-password',
  templateUrl: './password.component.html',
  styleUrls: ['./password.component.scss']
})
export class PasswordComponent implements OnInit {
  // @Input() password;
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
        private authService: AuthService

  ) { }



  ngOnInit(): void {

    this.form = this.formBuilder.group({
      new_password: ['', [Validators.required,Validators.minLength(6),Validators.maxLength(20)]],
      confirm_password: ['', [Validators.required,Validators.minLength(6),Validators.maxLength(20)]]
   
      });

      // get return url from route parameters or default to '/'
      // this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || 'screenplay';

  }


  get f() { return this.form.controls; }


  onSubmit() {

    this.submitted = true;

        // stop here if form is invalid
        if (this.form.invalid) {
            return;
        }

        this.loading = true;
        this.authService.newpassword(this.f.newpassword.value,this.f.confirmpassword.value)
            .pipe(first())
            .subscribe(
              data => {
                this.toastr.success('Password matched', 'Password changed successfully!', { timeOut: 3000, closeButton: true, progressBar: true });
                this.router.navigateByUrl(this.returnUrl);
                //this.router.navigate([this.returnUrl]);
                this.loading = false;
            },
            error => {
                this.toastr.error('Password not matched', 'Password change failed try again!', { timeOut: 3000, closeButton: true, progressBar: true });
                this.loading = false;
            });
  }

}
