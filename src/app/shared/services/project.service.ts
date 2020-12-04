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

    createProject(projectname, projecttype, featureslist, languageslist) {
        return this.http.post<any>(`${environment.apiUrl}/project/create`, {projectname: projectname, featureslist: featureslist,
            languageslist: languageslist, projecttype: projecttype, "projectrole": "admin"})
        .pipe(map(responseData => {
            console.log(responseData);
            return responseData;
        }));
    }

    fetchDocuments(projectId) {
        const user = this.userValue;
        return this.http.post<any>(`${environment.apiUrl}/document/getallprojectdocument`, {project: projectId})
        .pipe(map(responseData => {
            // console.log(responseData);
            return responseData;
        }));
    }

    fetchDocumentsbyid(documentId) {
        const user = this.userValue;
        return this.http.get<any>(`${environment.apiUrl}/document/documentbyid/`+ documentId)
        //return this.http.post<any>(`${environment.apiUrl}/document/getallprojectdocument`, {project: documentId})
        .pipe(map(responseData => {
            // console.log(responseData);
            return responseData;
        }));
    }

    createDocument(projectId, documentname) {      
        return this.http.post<any>(`${environment.apiUrl}/document/create`, {documentname: documentname, project: projectId})
        .pipe(map(responseData => {
            //console.log(responseData);
            return responseData;
     }));
    }

    updateDocumentById(documentId, elementlist){
        return this.http.put<any>(`${environment.apiUrl}/document/updateDocumentById`, {documentId: documentId, elementlist: elementlist})
        .pipe(map(responseData => {
            //console.log(responseData);
            return responseData;
        }));
    }

    insertScripts(projectId, documentId, businessId, createdDate, scenesArray) {
        const user = this.userValue;
        return this.http.post<any>(`${environment.apiUrl}/scenes/saveScenes`, {productId: projectId, documentId: documentId, businessId: businessId, createdBy: user.id, createdDate: createdDate, scenes: scenesArray})
        .pipe(map(responseData => {
            //console.log(responseData);
            return responseData;
        }));
    }

    updateScripts(projectId, documentId, businessId, screenplayId, scenesArray) {
        const user = this.userValue;
        return this.http.put<any>(`${environment.apiUrl}/scenes/updateScripts`, {productId: projectId, documentId: documentId, docId: screenplayId, businessId: businessId, scenesList: scenesArray})
        .pipe(map(responseData => {
            //console.log(responseData);
            return responseData;
        }));
    }

    fetchScenes(projectId, documentId, businessId) {
        debugger
        const user = this.userValue;
        return this.http.get<any>(`${environment.apiUrl}/scenes/fetchScenes?productId=` + projectId + `&documentId=` + documentId + `&businessId=` + businessId)
        .pipe(map(responseData => {
            //console.log(responseData);
            return responseData;
        }));
    }

    postFile(fileToUpload: File, projectId) {
        const formData: FormData = new FormData();
        const user = this.userValue;
        formData.append('fileKey', fileToUpload, fileToUpload.name);
        formData.append('project', projectId );
        return this.http.post<any>(`${environment.apiUrl}/uploads`, formData)
        .pipe(map(responseData => {
            console.log(responseData);
            return responseData;
        }));
    }

    saveRevision(productId, documentId, businessId, slugline_id, div_id, sluglineDivList) {
        return this.http.post<any>(`${environment.apiUrl}/scenes/saveRevisionByDiv`, {productId: productId, documentId: documentId,
            businessId: businessId, slugline_id: slugline_id, div_id: div_id, sluglineDivList: sluglineDivList})
        .pipe(map(responseData => {
            console.log(responseData);
            return responseData;
        }));
    }

    updateRevision(slugline_id, sluglineDivList, revisionId){
        return this.http.put<any>(`${environment.apiUrl}/scenes/updateRevision`, {slugline_id: slugline_id, sluglineList: sluglineDivList, update_SluglineId: revisionId})
        .pipe(map(responseData => {
            //console.log(responseData);
            return responseData;
        }));
    }

    updateRevisionByDiv(slugline_id, sluglineDivList, revisionId){
        return this.http.put<any>(`${environment.apiUrl}/scenes/updateRevisionByDiv`, {slugline_id: slugline_id, sluglineDivList: sluglineDivList, update_SluglineId: revisionId})
        .pipe(map(responseData => {
            //console.log(responseData);
            return responseData;
        }));
    }

    fetchRevision(projectId, documentId, businessId, slugline_id, div_id) {
        return this.http.get<any>(`${environment.apiUrl}/scenes/findRevisionListByDiv?productId=` + projectId + `&documentId=` + documentId + `&businessId=` + businessId +
        `&slugline_id=` + slugline_id + `&div_id=` + div_id)
        .pipe(map(responseData => {
            //console.log(responseData);
            return responseData;
        }));
    }
}
