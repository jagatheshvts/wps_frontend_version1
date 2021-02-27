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
export class ShootingScheduleService {

  public userSubject: BehaviorSubject<User>;
  public user: Observable<User>;

  constructor(
    private router: Router,
    private http: HttpClient,
  ) {
  }

  public get userValue(): User {
    return this.userSubject.value;
}

  // getAllData(): Observable<any[]> {
  //   return this.http.get<any[]>('./assets/data/shooting-schedule.json');
  // }

  fetchshootingschedulebyid(shootingscheduleId) {
    //const user = this.userValue;
    return this.http.get<any>(`${environment.apiUrl}/shootingschedule/shootingschedulebyid/`+ shootingscheduleId)
    //return this.http.post<any>(`${environment.apiUrl}/document/getallprojectdocument`, {project: documentId})
    .pipe(map(responseData => {
        // console.log(responseData);
        return responseData;
    }));
}

updateshootingscheduleById(shootingscheduleId, data){
  console.log(data);
  return this.http.put<any>(`${environment.apiUrl}/shootingschedule/updateshootingscheduleById`, {shootingscheduleId: shootingscheduleId, data: data})
  .pipe(map(responseData => {
      console.log(responseData);
      return responseData;
  }));
}

fetchScenes(projectId, documentId) {
  const user = this.userValue;
  return this.http.get<any>(`${environment.apiUrl}/scenes/fetchScenes?projectId=` + projectId + `&documentId=` + documentId)
  .pipe(map(responseData => {
      console.log(responseData);
      return responseData;
  }));
}


}