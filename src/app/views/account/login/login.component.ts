import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { first } from 'rxjs/operators';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '@app/shared/services/auth.service';

@Component({ templateUrl: 'login.component.html',
styleUrls: ['./login.component.scss']
})

export class LoginComponent implements OnInit {
    form: FormGroup;
    loading = false;
    submitted = false;
    returnUrl: string;

    constructor(
        private formBuilder: FormBuilder,
        private route: ActivatedRoute,
        private router: Router,
        private authService: AuthService,
        private toastr: ToastrService
    ) { }

    ngOnInit() {
        this.form = this.formBuilder.group({
            username: ['', [Validators.required, Validators.email]],
            //username: ['', [Validators.required]],
            password: ['', Validators.required]
        });

        // get return url from route parameters or default to '/'
        this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || 'projects';
    }

    // convenience getter for easy access to form fields
    get f() { return this.form.controls; }

    onSubmit() {

        this.submitted = true;

        // stop here if form is invalid
        if (this.form.invalid) {
            return;
        }

        this.loading = true;
        this.authService.login(this.f.username.value, this.f.password.value)
            .pipe(first())
            .subscribe(
                data => {
                    this.toastr.success('Successfully Logging...', 'Login success!', { timeOut: 3000, closeButton: true, progressBar: true });
                    this.router.navigateByUrl(this.returnUrl);
                    //this.router.navigate([this.returnUrl]);
                    this.loading = false;
                },
                error => {
                    this.toastr.error('Username/password is incorrect', 'Login error!', { timeOut: 3000, closeButton: true, progressBar: true });
                    this.loading = false;
                });
    }

    goback(){
    //   this.router.navigateByUrl("");

    }
}
