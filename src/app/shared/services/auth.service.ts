import { Injectable } from '@angular/core';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Location } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { SendOtpComponent } from '@app/views/projects/send-otp/send-otp.component';

import { environment } from '@environments/environment';
import { User } from '../models/user';

const MINUTES_UNITL_AUTO_LOGOUT = 30 // 60 in mins
const CHECK_INTERVAL = 15000 // in ms
const STORE_KEY =  'lastAction';

@Injectable({ providedIn: 'root' })
export class AuthService {
    public userSubject: BehaviorSubject<User>;
    public user: Observable<User>;

    constructor(
        private router: Router,
        private http: HttpClient,
        private location:Location,
        private modalService: NgbModal,
    ) {
        this.userSubject = new BehaviorSubject<User>(JSON.parse(localStorage.getItem('user')));
        this.user = this.userSubject.asObservable();
        
        // AUTO-LOGOUT
        // this.autoLogout();
        this.initListener();
        this.initInterval();
    }

    public get userValue(): User {
        // console.log("Printing usersubject value dd",this.userSubject.value)
        return this.userSubject.value;
    }

    /* 
    connection_check() {
        return this.http.post<any>(`${environment.apiMySqlUrl}/auth/connection_check`, {  })
        .pipe(map(responseData => {
            //console.log(responseData);
            if(responseData.success) {
                return responseData;
            }                
            // store user details and jwt token in local storage to keep user logged in between page refreshes
        }));
    } */

// Otp less using this code start

    // login(email, password, waNumber) {
    //     // console.log("this is user value from velu",this.userSubject.value);
    //     return this.http.post<any>(`${environment.apiUrl}/auth/loginWithOTP`, { email: email, password: password, watsappNumber : waNumber })
    //         .pipe(map(responseData => {
    //             //console.log(responseData);
    //             if(responseData.success) {
    //                 return responseData;
    //             }                
    //             // store user details and jwt token in local storage to keep user logged in between page refreshes
    //         }));
    // }

    // loginWithOTP(email, password, otp, watsappNumber : string = "0"){

    //     return this.http.post<any>(`${environment.apiUrl}/auth/loginWithOTP`, { email: email, password: password, otp: otp, watsappNumber : "9360381411" })
    //     .pipe(map(responseData => {
    //         console.log(responseData);
    //         if(responseData.success) {
    //             var sessionUser: User = {
    //                 id: responseData.user._id,
    //                 first_name: responseData.user.first_name,
    //                 last_name: responseData.user.last_name,
    //                 email: responseData.user.email,
    //                 token: responseData.token,
    //                 account_type: responseData.user.account_type,
    //                 subscription_type : responseData.user.subscription_type,
    //                 subscription_valid_till : responseData.user.subscription_valid_till,
    //                 stripe_customer_id : responseData.user.stripe_customer_id
    //             };

    //             localStorage.setItem('user', JSON.stringify(sessionUser));
    //             this.userSubject.next(sessionUser);
    //             console.log("this is user value from velu",this.userSubject.value);
    //             return responseData;
    //         }
    //     }));
    // }

// Otpless code end

login(email, password) {
    // console.log("this is user value from velu",this.userSubject.value);
    return this.http.post<any>(`${environment.apiUrl}/auth/loginWithOTP`, { email: email, password: password })
        .pipe(map(responseData => {
            //console.log(responseData);
            if(responseData.success) {
                return responseData;
            }                
            // store user details and jwt token in local storage to keep user logged in between page refreshes
        }));
}

loginWithOTP(email, password, otp){

    return this.http.post<any>(`${environment.apiUrl}/auth/loginWithOTP`, { email: email, password: password, otp: otp })
    .pipe(map(responseData => {
        console.log(responseData);
        if(responseData.success) {
            var sessionUser: User = {
                id: responseData.user._id,
                first_name: responseData.user.first_name,
                last_name: responseData.user.last_name,
                email: responseData.user.email,
                token: responseData.token,
                account_type: responseData.user.account_type,
                subscription_type : responseData.user.subscription_type,
                subscription_valid_till : responseData.user.subscription_valid_till,
                stripe_customer_id : responseData.user.stripe_customer_id
            };

            localStorage.setItem('user', JSON.stringify(sessionUser));
            this.userSubject.next(sessionUser);
            console.log("this is user value from velu",this.userSubject.value);
            return responseData;
        }
    }));
}
    public getLastAction() {
        return parseInt(localStorage.getItem(STORE_KEY));
    }
    public setLastAction(lastAction: number) {
        localStorage.setItem(STORE_KEY, lastAction.toString());
    }
    initListener() {
        document.body.addEventListener('click', () => this.reset());
        document.body.addEventListener('mouseover',()=> this.reset());
        document.body.addEventListener('mouseout',() => this.reset());
        document.body.addEventListener('keydown',() => this.reset());
        document.body.addEventListener('keyup',() => this.reset());
        document.body.addEventListener('keypress',() => this.reset());
    }
    reset() {
        this.setLastAction(Date.now());
    }

    // TIME INTERVAL
    initInterval() {
        setInterval(() => {
            this.autoLogout();
        }, CHECK_INTERVAL);
    }
    autoLogout(){
        // console.log("It Works!!");
        const now = Date.now();
        const timeleft = this.getLastAction() + MINUTES_UNITL_AUTO_LOGOUT * 60 * 1000;
        const diff = timeleft - now;
        const isTimeout = diff < 0;
        // console.log(diff);
        if(isTimeout){
            this.logout();
            /* 
            const removeModal = this.modalService.open(SendOtpComponent, { ariaLabelledBy: 'modal-basic-title', size: 'lg' });
            removeModal.componentInstance.titleTxt = "Session is about to Expire!";
            removeModal.componentInstance.displayTxt = "It appears no action performed for last "+MINUTES_UNITL_AUTO_LOGOUT+" mins. Your Session will expire in 60 seconds."; */
        }
    }

    logout() {
        // remove user from local storage and set current user to null
        localStorage.removeItem('user');
        this.userSubject.next(null);
        //this.router.navigate(['/account/login']);
        this.location.replaceState('/'); // clears browser history so they can't navigate with back button
	    this.router.navigateByUrl("/account/login");
    }

    emailVerifyLink(id, setpasswordParam, password, confirm_password) {
        return this.http.post<any>(`${environment.apiUrl}/auth/setpassword?id=` + id + `&setpassword=` + setpasswordParam, { id: id, password: password, confirm_password: confirm_password })
        .pipe(map(responseData => {
            console.log(responseData);
            if(responseData.success == true) {
                //token missing in response data
                /*var sessionUser: User = {
                    id: responseData.user._id,
                    first_name: responseData.user.first_name,
                    last_name: responseData.user.last_name,
                    email: responseData.user.email,
                    token: responseData.token,
                    account_type: responseData.user.account_type
                };
                localStorage.setItem('user', JSON.stringify(sessionUser));
                //console.log(sessionUser);
                this.userSubject.next(sessionUser);*/
                return responseData;
            }  
        }));
    }

    passwordreset(id, resetParam, password, confirm_password){
        return this.http.post<any>(`${environment.apiUrl}/auth/setpassword?id=` + id + `&reset=` + resetParam, { id: id, password: password, confirm_password: confirm_password })
        .pipe(map(responseData => {
            console.log(responseData);
            if(responseData.success == true) {
                return responseData;
            }  
        }));
    }

    resetpassword(email){
      return this.http.post<any>(`${environment.apiUrl}/auth/reset-password`, {email: email })
      .pipe(map(responseData => {
          console.log(responseData);
          return responseData;
          /*if(responseData.success == true) {
            return responseData;
          }*/
      }));
    }

// SENDING RESET LINK VIA ADMIN 
    sendResetLinkViaAdmin(user){
        return this.http.post<any>(`${environment.apiUrl}/auth/sendResetLinkViaAdmin`,{user : user})
        .pipe(map(responce =>{
            return responce;
        }))
    }

    // SENDING RESET LINK VIA OTP
    sendOtpViaAdmiin(user){
        return this.http.post<any>(`${environment.apiUrl}/auth/sendOtpViaAdmiin` , {user : user})
        .pipe(map(responce => {
            return responce;
        }))
    }

    addSubscriptionAdmin(userId,subscriptionDate){
        return this.http.post<any>(`${environment.apiUrl}/auth/addSubscription`,{userId : userId, subscriptionDate : subscriptionDate})
        .pipe(map(responce =>{
            return responce;
        }))
    }
    loadScript(url: string): void {
        const script = document.createElement('script');
        script.src = url;
        script.onload = () => {
          console.log(`Loaded script ${url}`);
        };
        document.head.appendChild(script);
      }
}

