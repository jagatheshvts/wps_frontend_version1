import { Component } from '@angular/core';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { User } from '@app/shared/models/user';
import { AuthService } from '@app/shared/services/auth.service';
import { AccountService } from '@app/shared/services/account.service';

@Component({
  templateUrl: 'home.component.html',
  styleUrls: ['./home.component.scss']
 })
export class HomeComponent {
    user: User;
    checkuser : any;

    constructor(private accountService: AccountService, private authService: AuthService, private Router : Router) {
        this.user = this.accountService.userValue;
    }

    ngOnInit() {
      this.checklogin();
    }

    signout() {
        this.authService.logout();
    }

    checklogin(){

      if(this.user){
        this.Router.navigateByUrl("/screenplay");
      }
    }
}
