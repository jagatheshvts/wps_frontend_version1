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
    login_Email: string;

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

        let InpArr = [1, 2, 11, 5, 203, 3, 40, 4, 51, 6, 61, 786, 7];
        console.log("Printing Array Sort Input:", InpArr);

        let OutRes = InpArr.sort((a, b) => b - a);
        this.login_Email=localStorage.getItem('Login_Email')
        console.log("Printing Array Sort Output:", OutRes);

        this.form = this.formBuilder.group({
            username: ['', [Validators.required, Validators.email]],
            //username: ['', [Validators.required]],
            password: ['', Validators.required]
        });
        this.otpForm = this.formBuilder.group({
            otp: ['', Validators.required]
        });
        if(this.login_Email != undefined){
            this.form.setValue({
                username:this.login_Email,
                password:''

            })
        }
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
        /* console.log("It Works");
        this.authService.connection_check()
            .subscribe(
                data => {
                    console.log("Printing MySQL Ret Data:",data);
                },
                error => {
                    alert('Error');
                    console.log("Printing Error: ", error);
                });
        return; */
        this.loading = !isResendOTP;
        this.authService.login(this.f.username.value, this.f.password.value)
            .pipe(first())
            .subscribe(
                data => {
                    this.toastr.success('OTP sent to your registered mail...', 'OTP Send success!', { timeOut: 3000, closeButton: true, progressBar: true });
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
                    // console.log("this is my reference",data)
                    if(data.user.account_type=='individual'){
                        this.toastr.success('Successfully Logging...', 'Login success!', { timeOut: 3000, closeButton: true, progressBar: true });
                        // this.router.navigate([this.returnUrl]);
                        console.log("this is URL",this.returnUrl)
                        // return false;
                        this.router.navigateByUrl(this.returnUrl);
                        this.loading = false;
                    }
                    if(data.user.account_type=='admin'){
                        this.toastr.success('Successfully Logging...', 'Login success!', { timeOut: 3000, closeButton: true, progressBar: true });
                        var adminUrl='adminLogin';
                        this.router.navigateByUrl(adminUrl);
                        this.loading = false;
                    }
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
