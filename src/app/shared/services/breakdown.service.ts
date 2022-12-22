import { Injectable } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import * as FileSaver from 'file-saver';  
import * as XLSX from 'xlsx';
import xlsx from "json-as-xlsx"  
const EXCEL_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';  
const EXCEL_EXTENSION = '.xlsx'; 

import { environment } from '../../../environments/environment';
import { User } from '../models/user';
import { Console } from 'console';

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
    var arrData = ['name1','name2','name3']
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

  //SHOT LIST WITH TAKES DOWNLOAD EXCEL

  public exportAsExcelFileShotListWithTake = async(json: any[], excelFileName: string) =>{  
    let data = [
      {
        sheet: "ShotList",
        columns: [
          { label: "SNO", value: (row) => (row.SNo ? row.SNo || "" : "")  }, // Top level data
          { label: "SceneNo", value: (row) => (row.SceneNo ? row.SceneNo || "" : "") }, // Custom format
          { label: "SluglineNo", value: (row) => (row.SluglineNo ? row.SluglineNo|| "" : "") }, // Run functions
          { label: "Lighting", value: (row) => (row.Lighting ? row.Lighting || "" : "") }, // Run functions
          { label: "ShotDescription", value: (row) => (row.ShotDescription ? row.ShotDescription || "" : "") }, // Run functions
          { label: "Sound", value: (row) => (row.Sound ? row.Sound || "" : "") }, // Run functions
          { label: "Camara", value: (row) => (row.Camara ? row.Camara || "" : "") }, // Run functions
          { label: "Equipments", value: (row) => (row.Equipments ? row.Equipments || "" : "") }, // Run functions
          { label: "Framerate", value: (row) => (row.Framerate ? row.Framerate || "" : "") }, // Run functions
          { label: "Lens", value: (row) => (row.Lens ? row.Lens || "" : "") }, // Run functions
          { label: "Cameramovement", value: (row) => (row.Cameramovement ? row.Cameramovement || "" : "") }, // Run functions
          { label: "Shotsize", value: (row) => (row.Shotsize ? row.Shotsize || "" : "") }, // Run functions
          { label: "Shottype", value: (row) => (row.Shottype ? row.Shottype || "" : "") }, // Run functions
          { label: "Specialequipments", value: (row) => (row.Specialequipments ? row.Specialequipments || "" : "") }, // Run functions
          { label: "Vfx", value: (row) => (row.Vfx ? row.Vfx || "" : "") }, // Run functions
          { label: "ShotScript", value: (row) => (row.ShotScript ? row.ShotScript || "" : "") }, // Run functions
          { label: "Takes", value: (row) => (row.Takes ? (row.Takes.SNo ? row.Takes.SNo || "" : "") :"") }, // Run functions
          { label: "Take No ", value: (row) => (row.Takes ?(row.Takes.take ? row.Takes.take || "" : ""):"") }, // Run functions
          { label: "Memorycard", value: (row) => (row.Takes ?(row.Takes.memorycard ? row.Takes.memorycard || "" : ""):"") }, // Run functions
          { label: "Reference", value: (row) => (row.Takes ?(row.Takes.reference ? row.Takes.reference || "" : ""): "") }, // Run functions
        ],
        content: json,
      }
    ]


    
    let settings = {
      fileName: excelFileName, // Name of the resulting spreadsheet
      extraLength: 2, // A bigger number means that columns will be wider
      writeMode: 'writeFile', // The available parameters are 'WriteFile' and 'write'. This setting is optional. Useful in such cases https://docs.sheetjs.com/docs/solutions/output#example-remote-file
      writeOptions: {}, // Style options from https://github.com/SheetJS/sheetjs#writing-options
      // RTL: true, // Display the columns from right-to-left (the default value is false)
    }


    xlsx(data, settings)

    let callback = function (sheet) {
      console.log("Download complete:", sheet)
    }
    
    await xlsx(data, settings, callback) 
  }  


 
  private saveAsExcelFileShotListWithTake(buffer: any, fileName: string): void {  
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
