import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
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
        private http: HttpClient
    ) {
        this.userSubject = new BehaviorSubject<User>(JSON.parse(localStorage.getItem('user')));
        this.user = this.userSubject.asObservable();
    }

    public get userValue(): User {
        return this.userSubject.value;
    }

    login(email, password) {
        return this.http.post<any>(`${environment.apiUrl}/auth/login`, { email: email, password: password })
            .pipe(map(responseData => {
                console.log(responseData);
                if(responseData.success == true) {
                    var sessionUser: User = {
                        id: responseData.user._id,
                        first_name: responseData.user.first_name,
                        last_name: responseData.user.last_name,
                        email: responseData.user.email,
                        token: responseData.token,
                        account_type: responseData.user.account_type
                    };
                    localStorage.setItem('user', JSON.stringify(sessionUser));
                    //console.log(sessionUser);
                    this.userSubject.next(sessionUser);
                    return responseData;
                }                
                // store user details and jwt token in local storage to keep user logged in between page refreshes
            }));
    }

    logout() {
        // remove user from local storage and set current user to null
        localStorage.removeItem('user');
        this.userSubject.next(null);
        //this.router.navigate(['/account/login']);
	    this.router.navigateByUrl("/account/login");
    }

    newpassword(email, password){
      return this.http.post<any>(`${environment.apiUrl}/auth/login`, { email: email, password: password })
      .pipe(map(responseData => {
          console.log(responseData);
          if(responseData.success == true) {

          } else {
              alert(responseData);
          }
          // store user details and jwt token in local storage to keep user logged in between page refreshes

      }));
    }

    resetpassword(password){
      return this.http.post<any>(`${environment.apiUrl}/auth/login`, {password: password })
      .pipe(map(responseData => {
          console.log(responseData);
          if(responseData.success == true) {

          } else {
              alert(responseData);
          }
          // store user details and jwt token in local storage to keep user logged in between page refreshes

      }));
    }
}
