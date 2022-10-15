import { Injectable } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import * as FileSaver from 'file-saver';  
import * as XLSX from 'xlsx';  
const EXCEL_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';  
const EXCEL_EXTENSION = '.xlsx'; 

import { environment } from '../../../environments/environment';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root'
})
export class BreakdownService {

  public userSubject: BehaviorSubject<User>;
    public user: Observable<User>;

  constructor(private router: Router,private http: HttpClient,public datepipe: DatePipe) {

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
  
  // ShotDivision DOWNLOAD EXCEL

  public exportAsExcelFile_task(json: any[], excelFileName: string): void {  
    const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(json);  
    const workbook: XLSX.WorkBook = { Sheets: { 'Shotdivision': worksheet }, SheetNames: ['Shotdivision'] };  
    const excelBuffer: any = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });  
    this.saveAsExcelFile_task(excelBuffer, excelFileName);  
  } 
  

  private saveAsExcelFile_task(buffer: any, fileName: string): void {  
    const data: Blob = new Blob([buffer], {type: EXCEL_TYPE});  
    const Today = new Date();
    let CurrentDateTime =this.datepipe.transform(Today, 'ddMMyyyy_hhmms');
    FileSaver.saveAs(data, fileName + '_ShotDivision_' + CurrentDateTime + EXCEL_EXTENSION); 
 }
  //SHOT LIST DOWNLOAD ON EXCEL

  public exportAsExcelFileShotList(json: any[], excelFileName: string): void {  
    const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(json);
    const workbook: XLSX.WorkBook = { Sheets: { 'ShotList': worksheet }, SheetNames: ['ShotList'] };  
    const excelBuffer: any = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' }); 
    this.saveAsExcelFileShotList(excelBuffer, excelFileName);  
  }  


 
  private saveAsExcelFileShotList(buffer: any, fileName: string): void {  
     const data: Blob = new Blob([buffer], {type: EXCEL_TYPE});  
     const Today = new Date();
     FileSaver.saveAs(data, fileName + '_ShotList'  + EXCEL_EXTENSION); 
  }

  FetchSceneInfobySceneId(projectId, documentId, sceneId) {
      
    return this.http.get<any>(`${environment.apiUrl}/scenes/findScenesInfoBySceneId?projectId=` + projectId + `&documentId=` + documentId + `&scene_id=` + sceneId)
    .pipe(map(responseData => {
        console.log(responseData);
        return responseData;
    }));
  }


  // UPDATE BREAKDOWN NOTES IN DOCUMENT BASED ON SLUGLINE ID
  updateBreakdownNotes(documentId, sceneId, sluglineId, sluglineBreakdownNotes) {
    return this.http.put<any>(`${environment.apiUrl}/scenes/updateBreakdownNotes`, {documentId: documentId, sceneId: sceneId, sluglineId: sluglineId, sluglineBreakdownNotes: sluglineBreakdownNotes})
    .pipe(map(responseData => {
        //console.log(responseData);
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

  updateBreakdown(documentId,sceneId,sluglineId,sceneLevelData,sluglineLevelData ){
    console.log("This is service file")
    return this.http.put<any>(`${environment.apiUrl}/document/updateBreakdownElements`,{documentId:documentId,sceneId:sceneId,sluglineId:sluglineId,sceneLevelData:sceneLevelData,sluglineLevelData:sluglineLevelData})
    .pipe(map(response =>{
        return response;
      }
    ))
    }

  // DOWNLOAD EXCEL
  public exportAsExcelFile(json: any[], excelFileName: string): void {  
    const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(json);  
    const workbook: XLSX.WorkBook = { Sheets: { 'Breakdown': worksheet }, SheetNames: ['Breakdown'] };  
    const excelBuffer: any = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });  
    this.saveAsExcelFile(excelBuffer, excelFileName);  
  }  
  private saveAsExcelFile(buffer: any, fileName: string): void {  
     const data: Blob = new Blob([buffer], {type: EXCEL_TYPE});  
     const Today = new Date();
     let CurrentDateTime =this.datepipe.transform(Today, 'ddMMyyyy_hhmms');
     FileSaver.saveAs(data, fileName + '_Breakdown_' + CurrentDateTime + EXCEL_EXTENSION);  
    //  FileSaver.saveAs(data, fileName + '_Breakdown_' + new  Date().getTime() + EXCEL_EXTENSION);  
  }


}
