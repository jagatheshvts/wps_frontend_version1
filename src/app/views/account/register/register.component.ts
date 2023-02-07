import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { first } from 'rxjs/operators';
import { ToastrService } from 'ngx-toastr';
import { AccountService } from '@app/shared/services/account.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import {  RegisterConfirmComponent} from '../register-confirm/register-confirm.component'
@Component({
    templateUrl: 'register.component.html',
    styleUrls: ['./register.component.scss']
})

export class RegisterComponent implements OnInit {
    form: FormGroup;
    loading = false;
    submitted = false;
    returnUrl: string;
    showBusinessName = true;
    account_type = "B";
    login_Email: string;
    registerType : any;
    buttonEnableNext= true;
    // formdiv = false;

    constructor(
        private formBuilder: FormBuilder,
        private route: ActivatedRoute,
        private router: Router,
        private accountService: AccountService,
        private toastr: ToastrService,
        private model : NgbModal,
        private getUrlData : ActivatedRoute
    ) { }

    showDiv = {
        isShowDivIf: false,
        isShowDivIf1: false,
    }

    isShowDivIf = false;
    isShowDivIf1 = false;

    showMenu = false;
    public status = true;
    public status1 = false;
    toggle:boolean = true;
    divtoggle:boolean = true;

    // onClick() {
    //     this.showMenu = !this.showMenu;
    // }

    // onClose() {
    //     this.showMenu = !this.showMenu;
    // }

    toggleDisplayDiv() {
        this.isShowDivIf =  !this.isShowDivIf ;
    }

    toggleDisplayDiv1() {
        this.isShowDivIf1 = !this.isShowDivIf1;
    }

    hideBusiness(event): void {
        this.showBusinessName = false;
        this.form.get("business_name").disable();
        this.status1 = !this.status1;
        this.status = false;
        this.account_type = "I";//Individual account
        // this.formdiv = true ;
        // this.toggle = !this.toggle;
    }

    showBusiness(event): void {
        this.showBusinessName = true;
        this.form.get("business_name").disable();
        this.status = !this.status;
        this.status1 = false;
        this.account_type = "B";//Business
        // this.formdiv = true ;
        // this.toggle = !this.toggle;
    }

    alreadyRegisterEmail = undefined;
    
    ngOnInit() {
        this.alreadyRegisterEmail = undefined;
        this.getUrlData.paramMap.subscribe(emailData =>{
            this.alreadyRegisterEmail = emailData.get('registerEmail')
        })

        this.login_Email=localStorage.getItem('Login_Email')
        this.form = this.formBuilder.group({
            business_name: ['', [Validators.required, Validators.maxLength(100)]],
            first_name: ['', [Validators.required, Validators.maxLength(50)]],
            last_name: ['', [Validators.required, Validators.maxLength(50)]],
            email: ['', [Validators.required, Validators.email]],
            mobile: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(10)]],
            account_type: ['']
            // password: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(20)]],
            // confirm_password: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(20)]]
        });
        if(this.login_Email != undefined ){
            this.form.setValue({
                business_name:'',
                first_name:'',
                last_name:'',
                email:this.login_Email,
                mobile:'',
                account_type:''
            })
        }
        // get return url from route parameters or default to '/'
        // console.log("Printing url",this.route.snapshot.queryParams['returnUrl'])
        this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '';

        if(this.alreadyRegisterEmail){
            this.form.patchValue({
                email:this.alreadyRegisterEmail
            })
            this.form.controls['email'].disable();
            console.log("getting a email value")       
         }
    }

    // convenience getter for easy access to form fields
    get f() { return this.form.controls; }

    onSubmit() {
      debugger
        this.submitted = true;
        this.form.get("business_name").disable();
        // console.log('this.form.value',this.form.value);
        // console.log('this.form.value',this.form.value.email);
        // stop here if form is invalid
        if (this.form.invalid) {
            return;
        }
        if(this.alreadyRegisterEmail){
            this.form.value['email'] = this.alreadyRegisterEmail; 
        }
        console.log("getting form value",this.form.value)
        this.form.value.account_type = this.registerType;
        // console.log("getting form value",this.form.value)
        // return
        this.loading = true;
        this.accountService.register(this.form.value)
            .subscribe(
                data => {
                    //console.log(data);
                    if(data.success == true) {
                        console.log("printing success msg",data.msg)
                        console.log("form value",this.form.value)
                        this.toastr.success(data.msg, 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
                        this.router.navigateByUrl(this.returnUrl);
                        console.log("this.returnUrl",this.returnUrl)
                        const modelReference = this.model.open(RegisterConfirmComponent,{
                            ariaLabelledBy: "modal-basic-title",
                            windowClass:'popup',
                            backdrop:'static',
                            size: "lg",
                            keyboard:false
                          })
                        modelReference.componentInstance.mailId = this.form.value.email
                        modelReference.result.then(result =>{
                            // result == true ? 
                        })
                    }
                    this.loading = false;
                },
                error => {
                    console.log("this  is error",error)
                    //this.toastr.error('Something went wrong. Try again later', 'Error!', { timeOut: 3000, closeButton: true, progressBar: true });
                    this.toastr.error('Username/Mobile is already exists', 'Registration error!', { timeOut: 3000, closeButton: true, progressBar: true });
                    this.loading = false;
                });
    }

    goback(){
      this.router.navigateByUrl("");

    }
    @ViewChild('student') studentIcon :ElementRef;
    @ViewChild('director') director :ElementRef;
    @ViewChild('directorPro') directorPro :ElementRef;
    @ViewChild('production') production :ElementRef;

    studentIconChange(event, studentType){
        event.type = "checking";

        // alert(studentType)

        if(studentType == "Student"){

            this.director.nativeElement.type = "notcheck";
            this.directorPro.nativeElement.type = "notcheck";
            this.production.nativeElement.type = "notcheck";

        }else if(studentType == "Director"){

            this.studentIcon.nativeElement.type = "notcheck";
            this.directorPro.nativeElement.type = "notcheck";
            this.production.nativeElement.type = "notcheck";

        }else if(studentType == "DirectorPro"){

            this.studentIcon.nativeElement.type = "notcheck";
            this.director.nativeElement.type = "notcheck";
            this.production.nativeElement.type = "notcheck";

        }else if(studentType == "ProductionHouse"){

            this.studentIcon.nativeElement.type = "notcheck";
            this.director.nativeElement.type = "notcheck";
            this.directorPro.nativeElement.type = "notcheck";

        }

        console.log("checking event",event)
        console.log("getting student type",studentType)
        this.registerType = studentType;
        this.buttonEnableNext=false;
    }
    

    studentBlur(event){
        event.type = "notcheck";
        // event.style.color = "grey";
        // event.style.background = "white";
        console.log("Printing events",event)
    }

    getcontent(){
        console.log("getting content finaly")
    }
}
