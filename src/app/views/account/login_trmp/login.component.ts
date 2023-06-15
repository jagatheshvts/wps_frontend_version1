import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Router, ActivatedRoute, NavigationStart } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { first } from 'rxjs/operators';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '@app/shared/services/auth.service';
import { DatePipe } from '@angular/common';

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
        private toastr: ToastrService,
        private datepipe: DatePipe,
        private getUrlData: ActivatedRoute
    ) {
        router.events
            .subscribe((event: NavigationStart) => {
                if (event.navigationTrigger === 'popstate') { // force logout if user press back button
                    if (event.url === '/account/login') {
                        this.authService.logout();
                    }
                }
            });
        // OTP less import script 
        var src = "https://otpless.com/auth.js";
        this.authService.loadScript(src);

        window["otpless"] = (otplessUser) => {
            console.log("Printing user Details", otplessUser)
            const waname = otplessUser.waname;
            const waNumber = otplessUser.waNumber;
            this.onSubmit(false, otplessUser.waNumber)
        }
    }

    ngOnInit() {
        alert()
        var src = "https://otpless.com/auth.js";
        this.authService.loadScript(src);
        var alreadyRegisterEmail = undefined;
        let InpArr = [1, 2, 11, 5, 203, 3, 40, 4, 51, 6, 61, 786, 7];
        console.log("Printing Array Sort Input:", InpArr);

        let OutRes = InpArr.sort((a, b) => b - a);
        this.login_Email = localStorage.getItem('Login_Email')
        console.log("Printing Array Sort Output:", OutRes);

        this.form = this.formBuilder.group({
            username: ['', [Validators.required, Validators.email]],
            //username: ['', [Validators.required]],
            password: ['', Validators.required]
        });
        this.otpForm = this.formBuilder.group({
            otp: ['', Validators.required]
        });
        if (this.login_Email != undefined) {
            this.form.setValue({
                username: this.login_Email,
                password: ''

            })
        }
        // console.log("Printing urls",this.route.snapshot.queryParams['returnUrl'])
        // get return url from route parameters or default to '/'
        this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || 'projects';

    }

    // convenience getter for easy access to form fields
    get f() { return this.form.controls; }
    get otpf() { return this.otpForm.controls; }

    onSubmit(isResendOTP: boolean = false, watsappLoginNumber: string = "0") {
        console.log("Printing otp data",isResendOTP)
        console.log("Printing otp data second",watsappLoginNumber)
        if (watsappLoginNumber == "0") {
            this.submitted = true;

            // stop here if form is invalid
            if (this.form.invalid) {
                return;
            }
            this.loading = !isResendOTP;
            console.log("ENter first function ")
            this.authService.login(this.f.username.value, this.f.password.value, "0")
                .pipe(first())
                .subscribe(
                    data => {
                        console.log("Datas film", data);
                        // return false;
                        if (data.statusCode != '205') {
                            if (data.response) {
                                if (data.response.sub_trial_valid != null) {
                                    console.log("Printing schedule1", data.response.sub_trial_valid)

                                    let subscription_valid = this.datepipe.transform(data.response.sub_trial_valid, 'MM-dd-yyyy');
                                    console.log("Printing schedule2", subscription_valid)
                                    let current_date = this.datepipe.transform(new Date(), 'MM-dd-yyyy');
                                    var trial_date = new Date(subscription_valid);
                                    var curDate = new Date(current_date)
                                    var time = trial_date.getTime() - curDate.getTime();
                                    var available_days = time / (1000 * 3600 * 24);

                                    // var hari1 = new Date('2022 - 11 - 04');

                                    if (available_days <= 30 && available_days > 0) {
                                        this.toastr.info('Trial login expire soon in "' + available_days + '" days', 'Alert!', { timeOut: 4000, closeButton: true, progressBar: true });
                                    } else if (available_days == 0) {
                                        this.toastr.info('Trial login expired today', 'Alert!', { timeOut: 4000, closeButton: true, progressBar: true });
                                    }
                                }
                            }
                            this.toastr.success('OTP sent to your registered mail...', 'OTP Send success!', { timeOut: 3000, closeButton: true, progressBar: true });
                            this.hideOTP = this.loading = false;
                        } else if (data.statusCode == '205') {
                            this.toastr.error('Please Subscribe', 'Trial Login Expired!', { timeOut: 3000, closeButton: true, progressBar: true });
                            this.loading = false;
                        }
                        // console.log("Printing user datas",latest_date)
                        // var userData=localStorage.getItem('user');
                        // console.log("Printing statement ",userData)


                    },
                    error => {
                        this.toastr.error('Username/password is incorrect', 'Login error!', { timeOut: 3000, closeButton: true, progressBar: true });
                        this.loading = false;
                    });

        } else if (watsappLoginNumber != "0") {
            // return;
            // alert(1)
            this.authService.loginWithOTP("", "", "",watsappLoginNumber)
            .pipe(first())
            .subscribe(
                data => {
                    // console.log("this is my reference",data)
                    if (data.user.account_type == 'individual') {
                        this.toastr.success('Successfully Logging...', 'Login success!', { timeOut: 3000, closeButton: true, progressBar: true });
                        // this.router.navigate([this.returnUrl]);
                        console.log("this is URL", this.returnUrl)
                        // return false;
                        this.router.navigateByUrl(this.returnUrl);
                        this.loading = false;
                    }
                    if (data.user.account_type == 'admin') {
                        console.log("printing enter at the login")
                        this.toastr.success('Successfully Logging...', 'Login success!', { timeOut: 3000, closeButton: true, progressBar: true });
                        var adminUrl = 'adminLogin';
                        this.router.navigateByUrl(adminUrl);
                        this.loading = false;
                    }
                },
                error => {
                    this.toastr.error('Invalid OTP!', 'Login error!', { timeOut: 3000, closeButton: true, progressBar: true });
                    this.loading = false;
                });
        }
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
                    if (data.user.account_type == 'individual') {
                        this.toastr.success('Successfully Logging...', 'Login success!', { timeOut: 3000, closeButton: true, progressBar: true });
                        // this.router.navigate([this.returnUrl]);
                        console.log("this is URL", this.returnUrl)
                        // return false;
                        this.router.navigateByUrl(this.returnUrl);
                        this.loading = false;
                    }
                    if (data.user.account_type == 'admin') {
                        console.log("printing enter at the login")
                        this.toastr.success('Successfully Logging...', 'Login success!', { timeOut: 3000, closeButton: true, progressBar: true });
                        var adminUrl = 'adminLogin';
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
        console.log("Printig statements")
        this.router.navigateByUrl("");

    }
}
