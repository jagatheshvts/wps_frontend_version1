import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Location } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { environment } from '@environments/environment';
import { User } from '../models/user';

@Injectable({ providedIn: 'root' })
export class AuthService {
    public userSubject: BehaviorSubject<User>;
    public user: Observable<User>;

    constructor(
        private router: Router,
        private http: HttpClient,
        private location:Location
    ) {
        this.userSubject = new BehaviorSubject<User>(JSON.parse(localStorage.getItem('user')));
        this.user = this.userSubject.asObservable();
        
        // AUTO-LOGOUT
        // this.autoLogout();
    }

    public get userValue(): User {
        return this.userSubject.value;
    }

    login(email, password) {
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
            //console.log(responseData);
            if(responseData.success) {
                var sessionUser: User = {
                    id: responseData.user._id,
                    first_name: responseData.user.first_name,
                    last_name: responseData.user.last_name,
                    email: responseData.user.email,
                    token: responseData.token,
                    account_type: responseData.user.account_type
                };
                localStorage.setItem('user', JSON.stringify(sessionUser));
                this.userSubject.next(sessionUser);
                return responseData;
            }
        }));
    }

    // TIME INTERVAL
    autoLogout(){
        // console.log("It Works!!");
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
}
