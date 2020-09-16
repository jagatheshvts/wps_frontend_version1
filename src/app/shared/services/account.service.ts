import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { environment } from '@environments/environment';
import { User } from '../models/user';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class AccountService {
    private userSubject: BehaviorSubject<User>;
    public user: Observable<User>;

    constructor(
        private authService: AuthService,
        private router: Router,
        private http: HttpClient
    ) {
        this.userSubject = new BehaviorSubject<User>(JSON.parse(localStorage.getItem('user')));
        this.user = this.userSubject.asObservable();
    }

    public get userValue(): User {
        return this.userSubject.value;
    }

    register(user: User) {
        return this.http.post<any>(`${environment.apiUrl}/auth/register`, user)
        .pipe(map(responseData => {
          debugger
            console.log(responseData);
            if(responseData.success == true) {
                var sessionUser: User = {
                    id: responseData.user._id,
                    first_name: user.first_name,
                    last_name: user.last_name,
                    email: user.email,
                    token: responseData.token
                };
                localStorage.setItem('user', JSON.stringify(sessionUser));
                console.log(sessionUser);
                this.authService.userSubject.next(sessionUser);
                return sessionUser;
            } else {
              console.log(responseData)
                alert(responseData);
            }
            // store user details and jwt token in local storage to keep user logged in between page refreshes
        }));
    }

    getAll() {
        return this.http.get<User[]>(`${environment.apiUrl}/users`);
    }

    getById(id: string) {
        return this.http.get<User>(`${environment.apiUrl}/users/${id}`);
    }

    update(id, params) {
        return this.http.put(`${environment.apiUrl}/users/${id}`, params)
            .pipe(map(x => {
                // update stored user if the logged in user updated their own record
                if (id == this.userValue.id) {
                    // update local storage
                    const user = { ...this.userValue, ...params };
                    localStorage.setItem('user', JSON.stringify(user));

                    // publish updated user to subscribers
                    this.userSubject.next(user);
                }
                return x;
            }));
    }

    delete(id: string) {
        return this.http.delete(`${environment.apiUrl}/users/${id}`)
            .pipe(map(x => {
                // auto logout if the logged in user deleted their own record
                if (id == this.userValue.id) {
                    this.authService.logout();
                }
                return x;
            }));
    }
}
