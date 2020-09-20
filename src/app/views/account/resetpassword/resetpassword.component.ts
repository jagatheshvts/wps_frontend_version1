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
  paramId: string;
  paramReset: string;
  linkDiv = true;
  linkVerificationDiv = true;
  linkErrorDiv = false;
  passwordDiv = false;


  constructor(
    private formBuilder: FormBuilder,
        private routeParams: ActivatedRoute,
        private router: Router,
        private accountService: AccountService,
        private toastr: ToastrService,
        private authService: AuthService
  ) { }

  ngOnInit(): void {
    this.paramId = this.routeParams.snapshot.queryParams['id']; 
    this.paramReset = this.routeParams.snapshot.queryParams['reset']; 
    console.log(this.paramId);
    if(this.paramId =="" || this.paramId == undefined  || this.paramReset == ""  || this.paramReset == undefined) {
      this.linkVerificationDiv = false;
      this.linkErrorDiv = true;
    }
    else {
        this.passwordDiv = true;
        this.linkDiv = false;
        //call API - to check the link is valid or not
    }
  }
}
