import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { first } from 'rxjs/operators';
import { ToastrService } from 'ngx-toastr';
import { AccountService} from '@app/shared/services/account.service';

@Component({ templateUrl: 'register.component.html' })

export class RegisterComponent implements OnInit {
    form: FormGroup;
    loading = false;
    submitted = false;
    returnUrl: string;

    constructor(
        private formBuilder: FormBuilder,
        private route: ActivatedRoute,
        private router: Router,
        private accountService: AccountService,
        private toastr: ToastrService
    ) { }

    ngOnInit() {
        this.form = this.formBuilder.group({
            first_name: ['', [Validators.required, Validators.maxLength(50)]],
            last_name: ['', [Validators.required, Validators.maxLength(50)]],
            email: ['', [Validators.required, Validators.email]],
            mobile: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(10)]],
            password: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(20)]],
            confirm_password: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(20)]]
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
        this.accountService.register(this.form.value)
            .pipe(first())
            .subscribe(
                data => {
                    this.toastr.success('Successfully Logging...', 'Registration successful', { timeOut: 3000, closeButton: true, progressBar: true });
                    this.router.navigateByUrl(this.returnUrl);
                    this.loading = false;
                },
                error => {
                    this.toastr.error('Username/Mobile is already exists', 'Registration error!', { timeOut: 3000, closeButton: true, progressBar: true });
                    this.loading = false;
                });
    }
}