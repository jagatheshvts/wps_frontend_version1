import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AccountService} from '@app/shared/services/account.service';
import { AuthService } from '@app/shared/services/auth.service';

@Component({
  templateUrl: './emailverify.component.html',
  styleUrls: ['./emailverify.component.scss']
})
export class EmailverifyComponent implements OnInit {
  paramId: string;
  paramSetpassword: string;
  linkDiv = true;
  linkVerificationDiv = true;
  linkErrorDiv = false;
  passwordDiv = false;

  constructor(
    private routeParams: ActivatedRoute,
    private authService: AuthService,
    private toastr: ToastrService
    ) { 
    
  }

  ngOnInit(): void {
    this.paramId = this.routeParams.snapshot.queryParams['id']; 
    this.paramSetpassword = this.routeParams.snapshot.queryParams['setpassword']; 
    console.log(this.paramId);
    if(this.paramId =="" || this.paramId == undefined  || this.paramSetpassword == ""  || this.paramSetpassword == undefined) {
      this.linkVerificationDiv = false;
      this.linkErrorDiv = true;
    }
    else {
        this.passwordDiv = true;
        this.linkDiv = false;
        //call API - to check the link is valid or not
        /*this.authService.emailVerifyLink(paramId, paramSetpassword)
        .subscribe(
          data => {
              console.log(data);
              if(data.success == true) {
                  //this.toastr.success(data.msg, 'Success!', { timeOut: 3000, closeButton: true, progressBar: true });
                  this.passwordDiv = true;
                  this.linkDiv = false;
              }
          },
          error => {
              this.linkVerificationDiv = false;
              this.linkErrorDiv = true;
              //this.toastr.error('Something went wrong. Try again later', 'Error!', { timeOut: 3000, closeButton: true, progressBar: true });
          });*/
    }
  }
}
