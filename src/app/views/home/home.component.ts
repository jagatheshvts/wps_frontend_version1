import { Component } from '@angular/core';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { User } from '@app/shared/models/user';
import { AuthService } from '@app/shared/services/auth.service';
import { AccountService } from '@app/shared/services/account.service';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  templateUrl: 'home.component.html',
  styleUrls: ['./home.component.scss']
 })
export class HomeComponent {
    user: User;
    checkuser : any;
    get_Login:FormGroup

    constructor(private accountService: AccountService, private authService: AuthService, private router : Router) {
        this.user = this.accountService.userValue;
    }

    ngOnInit() {
      localStorage.removeItem('Login_Email')
      this.checklogin();
      this.get_Login= new FormGroup ({
        home_Email : new FormControl ('',[Validators.required,Validators.email])
      })
    }

    signout() {
        this.authService.logout();
    }

    checklogin(){
      if(this.user){
        this.router.navigateByUrl("/projects");
      }
    }

    sign_In = () =>{
      if(this.get_Login.valid){
        this.router.navigateByUrl("/account/login")
        var email=this.get_Login.value.home_Email;
        localStorage.setItem("Login_Email",email)
      }
    } 
    showPages = () =>{
      console.log("this is responsive UI  ")

      
    }
}
