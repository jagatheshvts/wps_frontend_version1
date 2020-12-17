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
export class BreakdownService {

  public userSubject: BehaviorSubject<User>;
    public user: Observable<User>;

  constructor(private router: Router,private http: HttpClient) {

    this.userSubject = new BehaviorSubject<User>(JSON.parse(localStorage.getItem('user')));
        this.user = this.userSubject.asObservable();
   }

   FetchSceneNameList(projectId, documentId) {    
      return this.http.get<any>(`${environment.apiUrl}/scenes/findScenesList?projectId=` + projectId + `&documentId=` + documentId)
      .pipe(map(responseData => {
          //console.log(responseData);
          return responseData;
      }));
  }

  FetchSceneInfobySceneId(projectId, documentId, sceneId) {
      
    return this.http.get<any>(`${environment.apiUrl}/scenes/findScenesInfoBySceneId?projectId=` + projectId + `&documentId=` + documentId + `&scene_id=` + sceneId)
    .pipe(map(responseData => {
        console.log(responseData);
        return responseData;
    }));
  }


  updateBreakdownChanges(documentId, sceneId, sceneLevelJsonObject) {
    return this.http.put<any>(`${environment.apiUrl}/scenes/updateScenes`, {documentId: documentId, scene_id: sceneId, scene_Update: sceneLevelJsonObject})
    .pipe(map(responseData => {
        //console.log(responseData);
        return responseData;
    }));
  }

}
