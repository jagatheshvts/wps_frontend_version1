import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Router, ActivatedRoute, NavigationStart } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { first } from 'rxjs/operators';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '@app/shared/services/auth.service';

@Component({
    templateUrl: 'login.component.html',
    styleUrls: ['./login.component.scss']
})

export class LoginComponent implements OnInit {
    form: FormGroup;
    otpForm: FormGroup;
    loading = false;
    submitted = false;
    otpSubmitted = false;
    returnUrl: string;
    hideOTP: boolean = true;

    constructor(
        private formBuilder: FormBuilder,
        private route: ActivatedRoute,
        private router: Router,
        private authService: AuthService,
        private toastr: ToastrService
    ) {
        router.events
            .subscribe((event: NavigationStart) => {
                if (event.navigationTrigger === 'popstate') { // force logout if user press back button
                    if (event.url === '/account/login') {
                        this.authService.logout();
                    }
                }
            });
    }

    ngOnInit() {
        this.form = this.formBuilder.group({
            username: ['', [Validators.required, Validators.email]],
            //username: ['', [Validators.required]],
            password: ['', Validators.required]
        });
        this.otpForm = this.formBuilder.group({
            otp: ['', Validators.required]
        });

        // get return url from route parameters or default to '/'
        this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || 'projects';
    }

    // convenience getter for easy access to form fields
    get f() { return this.form.controls; }
    get otpf() { return this.otpForm.controls; }

    onSubmit(isResendOTP: boolean = false) {

        this.submitted = true;

        // stop here if form is invalid
        if (this.form.invalid) {
            return;
        }

        this.loading = !isResendOTP;
        this.authService.login(this.f.username.value, this.f.password.value)
            .pipe(first())
            .subscribe(
                data => {
                    this.toastr.success('OTP send to your registered mail...', 'OTP Send success!', { timeOut: 3000, closeButton: true, progressBar: true });
                    this.hideOTP = this.loading = false;
                },
                error => {
                    this.toastr.error('Username/password is incorrect', 'Login error!', { timeOut: 3000, closeButton: true, progressBar: true });
                    this.loading = false;
                });
    }

    onOTPSubmit() {
        this.otpSubmitted = true;       
        if (this.otpForm.invalid) {
            return;
        }
        this.loading = true;
        this.authService.loginWithOTP(this.f.username.value, this.f.password.value, this.otpf.otp.value)
            .pipe(first())
            .subscribe(
                data => {
                    this.toastr.success('Successfully Logging...', 'Login success!', { timeOut: 3000, closeButton: true, progressBar: true });
                    // this.router.navigate([this.returnUrl]);
                    this.router.navigateByUrl(this.returnUrl);
                    this.loading = false;
                },
                error => {
                    this.toastr.error('Invalid OTP!', 'Login error!', { timeOut: 3000, closeButton: true, progressBar: true });
                    this.loading = false;
                });
    }

    goback() {
        //   this.router.navigateByUrl("");

    }
}
