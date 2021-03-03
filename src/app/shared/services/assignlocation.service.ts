import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient, HttpParams } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { environment } from '../../../environments/environment';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root'
})
export class AssignlocationService {

  public userSubject: BehaviorSubject<User>;
  public user: Observable<User>;

  constructor(private router: Router, private http: HttpClient) {
    this.userSubject = new BehaviorSubject<User>(JSON.parse(localStorage.getItem('user')));
    this.user = this.userSubject.asObservable();
  }


  findAssignLocation(projectId , documentId, sceneId , sluglineId) {
    // debugger
    return this.http.get<any>(`${environment.apiUrl}/assignlocation/findassignlocation?projectId=` + projectId + `&documentId=` + documentId + `&sceneId=` + sceneId + `&sluglineId=` + sluglineId)
      .pipe(map(responseData => {
        console.log(responseData);
        return responseData;
      }));
  }

  findassignlocationById(locationId) {
    // debugger
    return this.http.get<any>(`${environment.apiUrl}/assignlocation/findassignlocationById/` + locationId)
      .pipe(map(responseData => {
        console.log(responseData);
        return responseData;
      }));
  }

  SaveAssignLocation(data) {
    // debugger
    return this.http.post<any>(`${environment.apiUrl}/assignlocation/saveassignlocation`,  data)
      .pipe(map(responseData => {
        console.log(responseData);
        return responseData;
      }));
  }
  updateAssignLocation(data, locationId){ 
    return this.http.patch<any>(`${environment.apiUrl}/assignlocation/updateassignlocation/`+locationId, data )
      .pipe(map(responseData => {
        console.log(responseData);
        return responseData;
      }));
  }

}
