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
  

  // UPDATE SHOT LIST INSIDE SHOT DIVISION USING FILTER
  updateShotList(MainData) {
    return this.http.put<any>(`${environment.apiUrl}/scenes/updateShotList`, {MainData: MainData })
      .pipe(map(responseData => {
        console.log(responseData);
        return responseData;
      }));
  }

  findAndUpdateShotDivision(MainData) {
    console.log(MainData);
    return this.http.post<any>(`${environment.apiUrl}/scenes/findAndUpdateShotDivision`, {MainData: MainData })
      .pipe(map(responseData => {
        console.log(responseData);
        return responseData;
      }));
  }

  findAndUpdateShotDivisionHTML(project_id, document_id, scene_id, slugline_id, shotdivision_html) {
    
    return this.http.post<any>(`${environment.apiUrl}/scenes/findAndUpdateShotDivisionHTML`, {projectId: project_id, documentId: document_id, sceneId: scene_id, sluglineId: slugline_id, shotdivisionsHTML: shotdivision_html})
      .pipe(map(responseData => {
        console.log(responseData);
        return responseData;
      }));
  }

  updateScriptToNonscript(project_id, document_id, scene_id, slugline_id) {
    
    return this.http.post<any>(`${environment.apiUrl}/scenes/updateScriptToNonscript`, {projectId: project_id, documentId: document_id, sceneId: scene_id, sluglineId: slugline_id})
      .pipe(map(responseData => {
        console.log(responseData);
        return responseData;
      }));
  }

  saveShotDivision(MainData) {
    
    return this.http.post<any>(`${environment.apiUrl}/scenes/saveShotDivision`, {MainData: MainData })
      .pipe(map(responseData => {
        console.log(responseData);
        return responseData;
      }));
  }

  UpdateShotDivision(updateMainData,mode) {
    
    return this.http.put<any>(`${environment.apiUrl}/scenes/UpdateShotDivision`, {updateMainData: updateMainData, mode })
      .pipe(map(responseData => {
        console.log(responseData);
        return responseData;
      }));
  }


  // findShotDivision(project_id, document_id, businessId, SD_slugline_id, SD_scene_id) {
  //   debugger
  //   return this.http.get<any>(`${environment.apiUrl}/scenes/findShotDivision?project_id=` + project_id + `&documentId=` + document_id + `&userId=` + businessId +
  
  findShotDivision(project_id, document_id, userId, sluglineId, sceneId) {
    
    return this.http.get<any>(`${environment.apiUrl}/scenes/findShotDivision?projectId=` + project_id + `&documentId=` + document_id + `&userId=` + userId +
      `&sluglineId=` + sluglineId + `&sceneId=` + sceneId)
      .pipe(map(responseData => {
        console.log(responseData);
        return responseData;
      }));
  }

  findscript(project_id, document_id, businessId, sceneId) {
    
    return this.http.get<any>(`${environment.apiUrl}/scenes/findscript?project_id=` + project_id + `&documentId=` + document_id + `&userId=` + businessId + `&scene_id=` +sceneId)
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



/** SHOT NOTES */
updateShotNotes(MainData) {
  return this.http.put<any>(`${environment.apiUrl}/scenes/updateShotNotes`, {MainData: MainData })
    .pipe(map(responseData => {
      console.log(responseData);
      return responseData;
    }));
}

findShotNotes(project_id, document_id, userId, sluglineId, sceneId,shotId) {
  return this.http.get<any>(`${environment.apiUrl}/scenes/findShotNotes?projectId=` + project_id + `&documentId=` + document_id + `&userId=` + userId +
    `&sluglineId=` + sluglineId + `&sceneId=` + sceneId + `&shotId=` + shotId)
    .pipe(map(responseData => {
      console.log(responseData);
      return responseData;
    }));
}

// UPDATE SHOT LIST INSIDE SHOT DIVISION USING FILTER
FindupdateShotNotes(UpdateMainData) {
    return this.http.put<any>(`${environment.apiUrl}/scenes/FindupdateShotNotes`, {UpdateMainData: UpdateMainData })
      .pipe(map(responseData => {
        console.log(responseData);
        return responseData;
      }));
}

/** MEMORY CARD DETAILS */
updateMemoryCardDetails(MainData) {
  return this.http.put<any>(`${environment.apiUrl}/document/updateMemoryCardDetails`, {MainData: MainData })
    .pipe(map(responseData => {
      console.log(responseData);
      return responseData;
    }));
}

findMemoryDetails(project_id, document_id, sceneId) {
  return this.http.get<any>(`${environment.apiUrl}/document/getMemoryDetails?projectId=` + project_id + `&documentId=` + document_id 
  + `&sceneId=` + sceneId)
    .pipe(map(responseData => {
      console.log(responseData);
      return responseData;
    }));
}

findShotlocation(project_id, document_id, userId, sluglineId, sceneId) {
    
  return this.http.get<any>(`${environment.apiUrl}/scenes/findShotlocation?projectId=` + project_id + `&documentId=` + document_id + `&userId=` + userId +
    `&sluglineId=` + sluglineId + `&sceneId=` + sceneId)
    .pipe(map(responseData => {
      console.log(responseData);
      return responseData;
    }));
}


}
