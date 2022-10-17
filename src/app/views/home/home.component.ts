import { Component } from '@angular/core';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { User } from '@app/shared/models/user';
import { AuthService } from '@app/shared/services/auth.service';
import { AccountService } from '@app/shared/services/account.service';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { $ } from 'protractor';

@Component({
  templateUrl: 'home.component.html',
  styleUrls: ['./home.component.scss']
 })
export class HomeComponent {
    user: User;
    checkuser : any;
    get_Login:FormGroup
    menuStyle1:string;
    menuStyle2:string;
  menuVal: boolean=true;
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
      this.router.navigateByUrl("/account/register")
      // if(this.get_Login.valid){
      //   var email=this.get_Login.value.home_Email;
      //   localStorage.setItem("Login_Email",email)
      // }
    } 
    showPages = () =>{
      console.log("this is responsive UI  ")

      
    }



  change_class = () =>{


    if(this.menuVal){
      var menu1=document.getElementById('navbar');
      menu1.classList.add('navbar-mobile');

      var menu2 = document.getElementById('manu2');
      menu2.classList.add('bi-x')
      this.menuVal=false;
    }else{

      var menu1=document.getElementById('navbar');
      menu1.classList.remove('navbar-mobile');

      var menu2 = document.getElementById('manu2');
      menu2.classList.remove('bi-x')  
       this.menuVal=true;
    }

  }
  feauture1(){
    var menu1=document.getElementById('navbar');
    menu1.classList.remove('navbar-mobile');

    var menu2 = document.getElementById('manu2');
    menu2.classList.remove('bi-x')  
  }


  Mobile1 = () =>{
    var menu1=document.getElementById('navbar');
    menu1.classList.remove('navbar-mobile');

    var menu2 = document.getElementById('manu2');
    menu2.classList.remove('bi-x')  
  }


}
