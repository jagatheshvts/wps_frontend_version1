import { Injectable } from '@angular/core';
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

  generateExcel() {
    const formDataForExport: FormData = new FormData();
    formDataForExport.append('export', 'ALL');
  
    return this.http.post('http://localhost:8080/service/exportExcel.php', formDataForExport, {
      headers: { 'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.9' },
      responseType: 'blob',
      observe: 'response'
    });
  }

  // DOWNLOAD EXCEL
  public exportAsExcelFile(json: any[], excelFileName: string): void {  
    const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(json);  
    const workbook: XLSX.WorkBook = { Sheets: { 'data': worksheet }, SheetNames: ['data'] };  
    const excelBuffer: any = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });  
    this.saveAsExcelFile(excelBuffer, excelFileName);  
  }  
  private saveAsExcelFile(buffer: any, fileName: string): void {  
     const data: Blob = new Blob([buffer], {type: EXCEL_TYPE});  
     FileSaver.saveAs(data, fileName + '_Breakdown_' + new  Date().getTime() + EXCEL_EXTENSION);  
  }

}
