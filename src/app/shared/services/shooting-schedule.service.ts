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

  saveShootingschedule(ScheduleData) {
    //const user = this.userValue;
    return this.http.post<any>(`${environment.apiUrl}/shootingschedule/saveShootingSchedule/`, {ScheduleData: ScheduleData})
    .pipe(map(responseData => {
        // console.log(responseData);
        return responseData;
    }));
}

  fetchshootingschedulebyid(DocumentId) {
    //const user = this.userValue;
    return this.http.get<any>(`${environment.apiUrl}/shootingschedule/shootingschedulebyid/`+ DocumentId)
    //return this.http.post<any>(`${environment.apiUrl}/document/getallprojectdocument`, {project: documentId})
    .pipe(map(responseData => {
        // console.log(responseData);
        return responseData;
    }));
}

updateshootingscheduleById(document_id, UpdateScheduleData){
  //console.log(data);
  return this.http.put<any>(`${environment.apiUrl}/shootingschedule/updateshootingscheduleById`, {document_id: document_id, UpdateScheduleData: UpdateScheduleData})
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

fetchDocShootingSchedule(documentId) {
  // return this.http.get<any>(`${environment.apiUrl}/shootingschedule/fetchDocShootingSchedule/`+ documentId)
  return this.http.get<any>(`${environment.apiUrl}/shootingschedule/fetchDocShootingSchedule?documentId=` + documentId)
  .pipe(map(responseData => {
      // console.log(responseData);
      return responseData;
  }));
}

// FETCH CALL SHEET MASTER
fetchCallSheetMaster(){
  return this.http.get<any>(`${environment.apiUrl}/shootingschedule/fetchCallSheetMaster`)
  .pipe(map(responseData => {
      return responseData;
  }));
}

// FETCH DAY WISE CALL SHEETS
fetchDaywiseCallSheets(projectId, documentId, userId, dayId){
  return this.http.get<any>(`${environment.apiUrl}/shootingschedule/fetchDayCallSheets?projectId=` + projectId + `&documentId=` + documentId + `&userId=` + userId + `&dayId=` + dayId)
  .pipe(map(responseData => {
      return responseData;
  }));
}
getCallSheetMaster(projectId, documentId, userId, dayId){
  return this.http.get<any>(`${environment.apiUrl}/shootingschedule/getCallSheetMaster?projectId=` + projectId + `&documentId=` + documentId + `&userId=` + userId + `&dayId=` + dayId)
  .pipe(map(responseData => {
      return responseData;
  }));
}

// CREATE CALL SHEET DATA
createCallSheet(projectId, documentId, userId, dayId, dayDate, callSheetType){
  return this.http.post<any>(`${environment.apiUrl}/shootingschedule/createCallSheet`, {projectId: projectId, documentId: documentId, userId: userId, dayId: dayId, callSheetDate: dayDate, callSheetType: callSheetType})
  // return this.http.get<any>(`${environment.apiUrl}/shootingschedule/createCallSheet?projectId=` + projectId + `&documentId=` + documentId + `&userId=` + userId + `&dayId=` + dayId)
  .pipe(map(responseData => {
      return responseData;
  }));
}

// UPDATE CALL SHEET TYPE
updateCallSheetType(projectId, documentId, userId, dayId, callSheetType) {
  return this.http.put<any>(`${environment.apiUrl}/shootingschedule/updateCallSheetType` , {projectId: projectId, documentId: documentId, userId: userId, dayId: dayId, callSheetType: callSheetType})
  .pipe(map(responseData => {
      return responseData;
  }));
}

// UPDATE CALL SHEET DATA
updateCallSheetData(projectId, documentId, userId, dayId, callSheetData, updType) {
  return this.http.put<any>(`${environment.apiUrl}/shootingschedule/updateCallSheetData` , {projectId: projectId, documentId: documentId, userId: userId, dayId: dayId, callSheetData: callSheetData, updType: updType})
  .pipe(map(responseData => {
      return responseData;
  }));
}

//FILTER BY GROUP LOCTION WORKING BY HARI
  shootingschedulefilterbyid(documentid,locationType,locationName){
    // console.log("Printing value",filterdata)
    return this.http.get<any>(`${environment.apiUrl}/shootingschedule/shootingschedulefilterbyid?documentId=`+documentid + `&locationType=` + locationType + `&locationName=` + locationName)
    .pipe(map(responce =>{
      return responce;
    }));
  }

  shootingScheduleUpdateUnAssigned(documentId,updateAssigned,sluglineNumber){
    return this.http.put<any>(`${environment.apiUrl}/shootingschedule/shootingScheduleUpdateUnAssigned`,{documentId:documentId,updateAssigned:updateAssigned,sluglineNumber:sluglineNumber})
    .pipe(map(responce =>{
      return responce;
    }));
  }

  shootinigScheduleWithGroupBy(documentId,assigenedData,sluglineData){
    return this.http.put<any>(`${environment.apiUrl}/shootingschedule/shootinigScheduleWithGroupBy`,{documentId:documentId,assigenedData:assigenedData,sluglineData:sluglineData})
    .pipe(map(responce =>{
      return responce;
    }));
  }

  //NEWLY ADDED A CALL SHEET TYPE CALL SHEET PAGE
  updateAssignedDataCallsheetType(documentId,assignData){
    return this.http.post<any>(`${environment.apiUrl}/shootingschedule/updateAssignedDataCallsheetType`,{documentId:documentId,assignData:assignData})
    .pipe(map(responce =>{
      return responce;
    }))

  }
}