import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { environment } from '../../../environments/environment';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root'
})
export class ShotDivisonService {

  public userSubject: BehaviorSubject<User>;
  public user: Observable<User>;

  constructor(private router: Router, private http: HttpClient) {
    this.userSubject = new BehaviorSubject<User>(JSON.parse(localStorage.getItem('user')));
    this.user = this.userSubject.asObservable();
  }
  
  findAndUpdateShotDivision(MainData) {
    console.log(MainData);
    return this.http.post<any>(`${environment.apiUrl}/scenes/findAndUpdateShotDivision`, {MainData: MainData })
      .pipe(map(responseData => {
        console.log(responseData);
        return responseData;
      }));
  }

  SaveShotDivision(MainData) {
    debugger
    return this.http.post<any>(`${environment.apiUrl}/scenes/saveShotDivision`, {MainData: MainData })
      .pipe(map(responseData => {
        console.log(responseData);
        return responseData;
      }));
  }

  UpdateShotDivision(updateMainData,mode) {
    debugger
    return this.http.put<any>(`${environment.apiUrl}/scenes/UpdateShotDivision`, {updateMainData: updateMainData, mode })
      .pipe(map(responseData => {
        console.log(responseData);
        return responseData;
      }));
  }


  // findShotDivision(project_id, document_id, businessId, SD_slugline_id, SD_scene_id) {
  //   debugger
  //   return this.http.get<any>(`${environment.apiUrl}/scenes/findShotDivision?project_id=` + project_id + `&documentId=` + document_id + `&userId=` + businessId +
  
  findShotDivision(project_id, document_id, userId, SD_slugline_id, SD_scene_id) {
    debugger
    return this.http.get<any>(`${environment.apiUrl}/scenes/findShotDivision?projectId=` + project_id + `&documentId=` + document_id + `&userId=` + userId +
      `&slugline_id=` + SD_slugline_id + `&scene_id=` + SD_scene_id)
      .pipe(map(responseData => {
        console.log(responseData);
        return responseData;
      }));
  }

  findscript(project_id, document_id, businessId, SD_scene_id) {
    debugger
    return this.http.get<any>(`${environment.apiUrl}/scenes/findscript?project_id=` + project_id + `&documentId=` + document_id + `&userId=` + businessId + `&scene_id=` +SD_scene_id)
      .pipe(map(responseData => {
        console.log(responseData);
        return responseData;
      }));
  }

  UpdateSDPosition(updateposision) {
    return this.http.put<any>(`${environment.apiUrl}/scenes/UpdateSDPosition`, {updateposision: updateposision})
    .pipe(map(responseData => {
        //console.log(responseData);
        return responseData;
    }));
}

}
