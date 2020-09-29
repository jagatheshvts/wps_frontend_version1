import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { environment } from '../../../environments/environment';
import { User } from '../models/user';

@Injectable({ providedIn: 'root' })
export class ProjectService {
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

    getMyProjects() {
        return this.http.post<any>(`${environment.apiUrl}/project/getallmyproject`, {})
        .pipe(map(responseData => {
            //console.log(responseData);
            return responseData;
        }));
    }

    createProject(projectname) {
        return this.http.post<any>(`${environment.apiUrl}/project/create`, {projectname: projectname, projecttype: "serial", "projectrole": "admin"})
        .pipe(map(responseData => {
            //console.log(responseData);
            return responseData;
        }));
    }

    saveScenes(productId, createdDate, scenesArray) {
        const user = this.userValue;
        return this.http.post<any>(`${environment.apiUrl}/scenes/saveScenes`, {productId: productId, createdBy: user.id, createdDate: createdDate, scenes: scenesArray})
        .pipe(map(responseData => {
            //console.log(responseData);
            return responseData;
        }));
    }

    fetchScenes(productId) {
        const user = this.userValue;
        return this.http.post<any>(`${environment.apiUrl}/scenes/fetchScenes`, {productId: productId})
        .pipe(map(responseData => {
            //console.log(responseData);
            return responseData;
        }));
    }
}
