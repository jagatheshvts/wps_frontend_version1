import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { first } from 'rxjs/operators';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '@app/shared/services/auth.service';
import { HttpErrorResponse } from '@angular/common/http';

@Component({ templateUrl: 'login.component.html' })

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
        this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || 'screenplay';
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
            .subscribe(
                data => {
                    console.log(data);
                    if(data.success == true) {
                        this.toastr.success('Successfully Logging...', 'Login success!', { timeOut: 3000, closeButton: true, progressBar: true });
                        this.router.navigateByUrl(this.returnUrl);
                    }
                    this.loading = false;
                },
                error => {
                    /*const data = error.json();
                    console.log(error);
                    const fields = Object.keys(data || {});*/              
                    /*if (error instanceof HttpErrorResponse) {
                        const errorMessages = new Array<{ propName: string; errors: string }>();
                        console.log(error);
                        if (error.status === 422) {
                            // TODO: extract errors here and match onto the form
                        }
                    }*/
                    this.toastr.error('Something went wrong. Try again later', 'Error!', { timeOut: 3000, closeButton: true, progressBar: true });
                    this.loading = false;
                });
    }
}