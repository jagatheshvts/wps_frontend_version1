import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { map, switchMap } from 'rxjs/operators';

import { environment } from '../../../environments/environment';
import { User } from '../models/user';

import { StripeService } from 'ngx-stripe'
@Injectable({ providedIn: 'root' })

export class ProjectService {
    
    public userSubject: BehaviorSubject<User>;
    public user: Observable<User>;

    constructor(
        private router: Router,
        private http: HttpClient,
        private stripeService : StripeService
    ) {
        this.userSubject = new BehaviorSubject<User>(JSON.parse(localStorage.getItem('user')));
        this.user = this.userSubject.asObservable();
    }

    /** Used to set and get the current day data in the budget planning module */
    private currentDayData;

    public setCurrentDayData(data){
    this.currentDayData = data;
  }

  
updatebusiness_settings(MainData) {
    return this.http.put<any>(`${environment.apiUrl}/project/updatebusiness_settings`, {MainData: MainData })
      .pipe(map(responseData => {
        console.log(responseData);
        return responseData;
      }));
  }

  public getCurrentDayData(){
    let temp = this.currentDayData;
    this.clearCurrentDayData();
    return temp;
  }

  clearCurrentDayData(){
    this.currentDayData = undefined;
  }

  /* End of budget planning module  day data **/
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

    fetchProjectById(projectId) {
        const user = this.userValue;
        return this.http.get<any>(`${environment.apiUrl}/project/projectbyid/`+ projectId)
        //return this.http.post<any>(`${environment.apiUrl}/document/getallprojectdocument`, {project: documentId})
        .pipe(map(responseData => {
            // console.log(responseData);
            return responseData;
        }));
    }

    fetchDocuments(projectId) {
        const user = this.userValue;
        return this.http.post<any>(`${environment.apiUrl}/document/getallprojectdocument`, {projectId: projectId})
        .pipe(map(responseData => {
            // console.log(responseData);
            return responseData;
        }));
    }
      //GET PROJECT FOR THIS USER ONLY
      getMyProjectsThisUser() {
        return this.http.post<any>(`${environment.apiUrl}/project/getMyProjectsThisUser`,{})
        .pipe(map(responseData => {
            return responseData;
        }));
    }

    //GET PROJECT ACCES USERS
    getMyProjectUsers(curUserId){
        // alert("service")
            return this.http.post<any>(`${environment.apiUrl}/project/getMyProjectUsers`,{curUserId:curUserId})
            .pipe(map(responseData =>{
                // alert();
                // console.log("repons from hari",responseData);
                return responseData;
            }));
        }
    
    //GET PROJECT ACCES ONLY ACTIVE USERS
    getAllMyProjectUsersActive(user_email){
        // alert("service")
            return this.http.post<any>(`${environment.apiUrl}/project/getAllMyProjectUsersActive`,{user_email:user_email})
            .pipe(map(responseData =>{
                // alert();
                // console.log("repons from hari",responseData);
                return responseData;
            }));
        }


    //SHARE A PROJECT VIA NEW USER IN WPS
    shareProjectNewUser(userId, sharedUser_details, documentId, projectId){
        return this.http.post<any>(`${environment.apiUrl}/project/shareProjectNewUser`, {userId : userId ,sharedUser_details:sharedUser_details, documentId: documentId,projectId:projectId })
        .pipe(map(responseData => {
            //console.log(responseData);
            return responseData;
        }));

    }


    //GET CURRENT USER
    getThisUser(usermail){
        return this.http.post<any>(`${environment.apiUrl}/project/getThisUser`,{usermail:usermail})
        .pipe(map(responseData =>{
            return responseData;
        }));
    }


    fetchDocumentNames(projectId) {
        const user = this.userValue;
        return this.http.post<any>(`${environment.apiUrl}/document/getallprojectdocumentName`, {projectId: projectId})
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
    
    createDocument(projectId, documentname, documentType) {      
        return this.http.post<any>(`${environment.apiUrl}/document/create`, {documentname: documentname, projectId: projectId, documentType: documentType})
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

    updateDocumentLockStatus(projectId, documentId, lockStatus) {
        return this.http.put<any>(`${environment.apiUrl}/document/updateDocumentLockStatus`, {projectId: projectId, documentId: documentId, lockStatus: lockStatus})
        .pipe(map(responseData => {
            //console.log(responseData);
            return responseData;
        }));
    }

    updateDocumentCrewlistById(documentId, crewlist){
        return this.http.put<any>(`${environment.apiUrl}/document/updateDocumentCrewlistById`, {documentId: documentId, crewlist: crewlist})
        .pipe(map(responseData => {
            //console.log(responseData);
            return responseData;
        }));
    }

    cloneCrewCategory(documentId, ClonedData) {
        return this.http.post<any>(`${environment.apiUrl}/document/cloneCrewCategory`, {documentId: documentId, ClonedData: ClonedData })
          .pipe(map(responseData => {
            console.log(responseData);
            return responseData;
        }));
    }

    // FETCH CATEGORY DETAILS BY CATEGORY ID FROM CREWLIST ARRAY IN DOCUMENT
    /* fetchCategoryDetailsById(documentId, categoryId) {
        return this.http.get<any>(`${environment.apiUrl}/document/fetchCategoryDetailsById?documentId=` + documentId + `&categoryId=` + categoryId)
        .pipe(map(responseData => {
            // console.log(responseData);
            return responseData;
        }));
    }  */

    // DELETE DOCUMENT
    removeDocumentById(projectId, documentId) {
        // return this.http.delete(`${environment.apiUrl}/document/removeDocument_v1/${documentId}`)
        // return this.http.post(`${environment.apiUrl}/document/removeDocument`, {documentId: documentId})
        return this.http.put(`${environment.apiUrl}/document/removeDocument`, {documentId: documentId})
        .pipe(map(responseData => {
            return responseData;
        }));
        /* return this.http.put<any>(`${environment.apiUrl}/document/removeDocument`, {documentId: documentId})
        .pipe(map(responseData => {
            //console.log(responseData);
            return responseData;
        })); */
    }

    insertScripts(projectId, documentId, createdDate, scenesArray) {
        const user = this.userValue;
        return this.http.post<any>(`${environment.apiUrl}/scenes/saveScenes`, {projectId: projectId, documentId: documentId, createdBy: user.id, createdDate: createdDate, scenesList: scenesArray})
        .pipe(map(responseData => {
            //console.log(responseData);
            return responseData;
        }));
    }

    updateScripts(projectId, documentId, scenesArray) {
        const user = this.userValue;
        return this.http.put<any>(`${environment.apiUrl}/scenes/updateScripts`, {projectId: projectId, documentId: documentId, scenesList: scenesArray})
        .pipe(map(responseData => {
            //console.log(responseData);
            return responseData;
        }));
    }

    fetchScenes(projectId, documentId) {
        const user = this.userValue;
        return this.http.get<any>(`${environment.apiUrl}/scenes/fetchScenes?projectId=` + projectId + `&documentId=` + documentId)
        .pipe(map(responseData => {
            // console.log(responseData);
            return responseData;
        }));
    }

    // FETCHING DOCUMENT SCENES FROM DOCUMENT COLLECTION
    fetchDocScenes(projectId, documentId) {
        const user = this.userValue;
        return this.http.get<any>(`${environment.apiUrl}/scenes/fetchDocScenes?projectId=` + projectId + `&documentId=` + documentId)
        .pipe(map(responseData => {
            // console.log(responseData);
            return responseData;
        }));
    }
    
    // FETCHING DOCUMENT SCENES FROM DOCUMENT COLLECTION AND SHOT DIVISION
    fetchDocShotDivision(projectId, documentId, documentName) {
        const user = this.userValue;
        return this.http.get<any>(`${environment.apiUrl}/scenes/fetchDocShotDivision?projectId=` + projectId + `&documentId=` + documentId + `&documentName=` + documentName)
        .pipe(map(responseData => {
            // console.log(responseData);
            return responseData;
        }));
    }
    
    // FETCHING SHOT-LISTS FROM SHOT DIVISION COLLECTION
    fetchShotDivisions(projectId, documentId, sluglineId) {
        const user = this.userValue;
        return this.http.get<any>(`${environment.apiUrl}/scenes/fetchShotDivisions?projectId=` + projectId + `&documentId=` + documentId + `&sluglineId=` + sluglineId)
        .pipe(map(responseData => {
            // console.log(responseData);
            return responseData;
        }));
    }

    postFile(fileToUpload: File, projectId) {
        const formData: FormData = new FormData();
        const user = this.userValue;
        formData.append('fileKey', fileToUpload, fileToUpload.name);
        formData.append('projectId', projectId );
        console.log("this is reference in that soace",formData)
        return this.http.post<any>(`${environment.apiUrl}/uploads`, formData)
        .pipe(map(responseData => {
            console.log('responseData',responseData);
            return responseData;
        }));
    }


    getFile(url){
        console.log("this is url",url)
        return this.http.post<any>(`${environment.apiUrl}/document/getFile` ,{url:url})
        .pipe(map(response =>{
            console.log("this is responces")
            return response;
        }))
    }

    saveRevision(projectId, documentId, slugline_id, div_id, sluglineDivList) {
        return this.http.post<any>(`${environment.apiUrl}/scenes/saveRevisionByDiv`, {projectId: projectId, documentId: documentId, slugline_id: slugline_id, div_id: div_id, sluglineDivList: sluglineDivList})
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

    fetchRevision(projectId, documentId, slugline_id, div_id) {
        return this.http.get<any>(`${environment.apiUrl}/scenes/findRevisionListByDiv?projectId=` + projectId + `&documentId=` + documentId +
        `&slugline_id=` + slugline_id + `&div_id=` + div_id)
        .pipe(map(responseData => {
            //console.log(responseData);
            return responseData;
        }));
    }

    /* Budget Planning Screen */
    fetchDaywisePlanning(projectId, documentId, userId, dayId){
        return this.http.get<any>(`${environment.apiUrl}/scenes/fetchDaywisePlanning?projectId=` + projectId + `&documentId=` + documentId + `&userId=` + userId + `&dayId=` + dayId)
        .pipe(map(responseData => {
            console.log(responseData);
            return responseData;
        }));
    }

    updateDaywisePlanning(projectId, documentId, userId, dayId, totalPrice){
        return this.http.put<any>(`${environment.apiUrl}/scenes/updateDaywisePlanning`, {projectId: projectId, documentId: documentId, userId: userId, dayId: dayId, totalPrice: totalPrice})
        .pipe(map(responseData => {
            console.log(responseData);
            return responseData;
        }));
    }
    
    saveDaywisePlanning(projectId, documentId, userId, dayId){
        return this.http.post<any>(`${environment.apiUrl}/scenes/saveDaywisePlanning`, {projectId: projectId, documentId: documentId, userId: userId, dayId: dayId})
        .pipe(map(responseData => {
            console.log(responseData);
            return responseData;
        }));
    }
    
    // Updating All Selected Categories in Department based on the Day Choosed
    updatePlanningData(projectId, documentId, userId, dayId, planningData, characterPlanningData, totalPrice){
        return this.http.put<any>(`${environment.apiUrl}/scenes/updatePlanningData`, {projectId: projectId, documentId: documentId, userId: userId, dayId: dayId, planningData: planningData, characterData: characterPlanningData, totalPrice: totalPrice})
        .pipe(map(responseData => {
            console.log(responseData);
            return responseData;
        }));
    }

    fetchSceneCharacters(projectId, documentId, sceneId){
        return this.http.get<any>(`${environment.apiUrl}/scenes/getSceneCharacter?projectId=${projectId}&documentId=${documentId}&sceneId=${sceneId}`)
        .pipe(map(responseData => {
            console.log(responseData);
            return responseData;
        }));
    }

    fetchDayWiseCharacters(projectId, documentId, sceneId, dayId, sluglineIds){
        return this.http.post<any>(`${environment.apiUrl}/scenes/getDaywiseCharacter`, {projectId: projectId, documentId: documentId, sceneId: sceneId, dayId: dayId, sluglineIds: sluglineIds})
        .pipe(map(responseData => {
            console.log(responseData);
            return responseData;
        }));
    }
    /* Budget Planning Screen -- Ends here */

    // Updateing Locations in Project
    updateProjectLocations(projectId, locationDetails){
        return this.http.post<any>(`${environment.apiUrl}/project/updateProjectLocations`, {projectId:projectId, locationDetails: locationDetails})
        .pipe(map(responseData => {
            //console.log(responseData);
            return responseData;
        }));
    }

    // Fetch all shoot locations in Project 
    fetchAllShootLocations(projectId) {
        const user = this.userValue;
        return  this.http.get<any>(`${environment.apiUrl}/project/fetchAllShootLocations/`+projectId)
        .pipe(map(responseData => {
            return responseData;
        }));
    }

    // Fetch latest locations in Project 
    fetchLatestLocations(projectId) {
        const user = this.userValue;
        return  this.http.get<any>(`${environment.apiUrl}/project/fetchLatestLocations/`+projectId)
        .pipe(map(responseData => {
            return responseData;
        }));
    }

    // Assign Locations in Document Slugline
    assignShootLocation(projectId, documentId, selectedLocations, sceneId, sluglineId){
        return this.http.put<any>(`${environment.apiUrl}/project/assignShootLocation`, {projectId:projectId, documentId:documentId, selectedLocations:selectedLocations, sceneId:sceneId, sluglineId: sluglineId})
        .pipe(map(responseData => {
            //console.log(responseData);
            return responseData;
        }));
    }
    
    // REMOVE / UPDATE SLUGLINE ELEMENTS BY SLUGLINE ID
    updateSluglineElements(projectId, documentId, sluglineElements, sceneId, sluglineId){
        return this.http.put<any>(`${environment.apiUrl}/document/updateSluglineElements`, {projectId:projectId, documentId:documentId, sluglineElements:sluglineElements, sceneId:sceneId, sluglineId: sluglineId})
        .pipe(map(responseData => {
            //console.log(responseData);
            return responseData;
        }));
    }
    

    updateDocumentCategoryById(projectId, documentId, categoryData) {
        return this.http.put<any>(`${environment.apiUrl}/document/updateDocumentCategoryById`, {projectId: projectId, documentId: documentId, categoryData: categoryData})
        .pipe(map(responseData => {
            console.log(responseData);
            return responseData;
        }));
    }
    
    updateDocumentCategory(projectId, documentId, catId, Category, ArtistName, Email, Phone, Department, Tier, Price, Duble, Spciel, Sunday) {
        return this.http.put<any>(`${environment.apiUrl}/document/updateDocumentCategory`, {projectId: projectId, documentId: documentId, catId: catId, Category: Category, ArtistName:ArtistName, Email:Email, Phone:Phone, Department:Department, Tier:Tier, Price:Price,Duble:Duble,Spciel:Spciel,Sunday:Sunday})
        .pipe(map(responseData => {
            console.log(responseData);
            return responseData;
        }));
    }
    
    updateDocumentCategory_v1(projectId, documentId, catId,Category,Department,Tier,Price) {
        return this.http.put<any>(`${environment.apiUrl}/document/updateDocumentCategory`, {projectId: projectId, documentId: documentId, catId: catId, Category: Category, Department:Department, Tier: Tier, Price: Price})
        .pipe(map(responseData => {
            console.log(responseData);
            return responseData;
        }));
    }
    updateDocumentactorartist(projectId, documentId, scene_id, character, artistDetails) {
        return this.http.put<any>(`${environment.apiUrl}/document/updateDocumentactorartist`, {projectId: projectId, documentId: documentId, scene_id:scene_id,character: character,artistDetails:artistDetails})
        .pipe(map(responseData => {
            console.log(responseData);
            return responseData;
        }));
    }
    
    // UPDATE CHARACTER PUBLISHED STATUS
    updateCharacterStatus(projectId, documentId, scene_id, character, artistDetails) {
        return this.http.put<any>(`${environment.apiUrl}/document/updateCharacterStatus`, {projectId: projectId, documentId: documentId, scene_id:scene_id,character: character,artistDetails:artistDetails})
        .pipe(map(responseData => {
            console.log(responseData);
            return responseData;
        }));
    }

    getSluglineById (documentId, sluglineId) {
        return this.http.get<any>(`${environment.apiUrl}/document/getSluglineById?documentId=` + documentId + `&sluglineId=` + sluglineId)
        .pipe(map(responseData => {
            console.log(responseData);
            return responseData;
        }));
    }

    // SEND OTP TO REMOVE PROJECT
    sendProjectRemoveOTP(projectId, projectName, userId) {
        return this.http.post<any>(`${environment.apiUrl}/project/sendProjectRemoveOTP`, { projectId: projectId, projectName: projectName, userId: userId })
        .pipe(map(responseData => {
            //console.log(responseData);
            if(responseData.success) {
                return responseData;
            }                
            // store user details and jwt token in local storage to keep user logged in between page refreshes
        }));
    }
    
    // REMOVE PROJECT WITH VERIFIED OTP
    removeProjectWithOTP(projectId, otp) {
        return this.http.post<any>(`${environment.apiUrl}/project/removeProjectWithOTP`, { projectId: projectId, otp: otp })
        .pipe(map(responseData => {
            //console.log(responseData);
            if(responseData.success) {
                return responseData;
            }                
            // store user details and jwt token in local storage to keep user logged in between page refreshes
        }));
    }

    // CLONE DOCUMENT ONLY
    cloneDocumentOnly(projectId,documentId,userId, cloneType,documentNewName) {
        return this.http.post<any>(`${environment.apiUrl}/document/cloneDocumentOnly`, { projectId: projectId, documentId: documentId, userId: userId, cloneType: cloneType,documentNewName:documentNewName })
        .pipe(map(responseData => {
            //console.log(responseData);
            if(responseData.success) {
                return responseData;
            }           
        }));
    }
    
    // CLONE SHOOTING SCHEDULE
    cloneShootingSchedule(projectId,documentId, userId, ClonnedDocId,selectAppearence,breakdown_delete) {
        console.log("this is appearence",selectAppearence)
        return this.http.post<any>(`${environment.apiUrl}/document/cloneShootingSchedule`, { projectId: projectId, documentId: documentId, userId: userId, ClonnedDocId: ClonnedDocId,selectAppearence:selectAppearence,scenesList:breakdown_delete })
        .pipe(map(responseData => {
            //console.log(responseData);
            if(responseData.success) {
                return responseData;
            }           
        }));
    }

    // CHECK USER MODEL
    checkUserModel() {
        return this.http.get<any>(`${environment.apiUrl}/users/checkUserfile`, { })
        .pipe(map(responseData => {
            return responseData;
            //console.log(responseData);
            // if(responseData.success) {
            //     return responseData;
            // }           
        }));
    }

    createRole(roleDetails) {
        return this.http.post<any>(`${environment.apiUrl}/users/saveRole`, {roleDetails: roleDetails})
        .pipe(map(responseData => {
            //console.log(responseData);
            return responseData;
            }));
    }
    updateSluglineNumbersIndexing(documentId,documentDetails){
        console.log('enter project service')
        return this.http.put<any>(`${environment.apiUrl}/document/updateSluglineNumbersIndexing`,{documentId:documentId,documentDetails:documentDetails})
        .pipe(map(responsedata =>{
            return responsedata;
        }))
    }


    //GET ALL USERS FROM ADMIN LOGIN
    getAllUsersFromAdminLogin(){
        return this.http.post<any>(`${environment.apiUrl}/document/getAllUsersFromAdminLogin`,{})
        .pipe(map(responsedata =>{
            return responsedata;
        }))
    }


    insertMasterLocation(locationDetails){
        return this.http.post<any>(`${environment.apiUrl}/project/insertMasterLocation`,{locationDetails:locationDetails})
        .pipe(map(response =>{
            return response;
        }))
    }
    // getMasterLocation

    getMasterLocation(){
        return this.http.get<any>(`${environment.apiUrl}/project/getMasterLocation`)
        .pipe(map(response=>{
            return response;
        }))
    }
    //ADD EXTRA SLUGLINE SAVE FUNCTION
    saveExtraSlugline(extraSlugline,document_id){
        return this.http.post<any>(`${environment.apiUrl}/document/saveExtraSlugline`,{extraSlugline:extraSlugline,document_id:document_id})
        .pipe(map(
            response=>{
                return response;
            }
        ))
    }


    //FETCH EXTRA SLUGLINES

    fetchExtraSlugline(document_id){
        return this.http.get<any>(`${environment.apiUrl}/document/fetchExtraSlugline?document_id`+document_id)
        .pipe(map(
            response =>{
                return response;
            }
        ))
    }


    //GOOGLEDRIVE API WORKING HARI  

    googleDriveListOfImages(){
        return this.http.get<any>(`${environment.apiUrl}/project/googleDriveListOfImages`)
        .pipe(map(
            responce=>{
            return responce;
        })
        )
    }

    imageAddShotList(imageIds,sluglineId,shotId){
        return this.http.post<any>(`${environment.apiUrl}/project/imageAddShotList`,{imageIds : imageIds,sluglineId:sluglineId,shotId:shotId})
        .pipe(map(responoce => {
            return responoce;
        }))
    }

    removeDriveimage(shotId,imageId,sluglineId){
        return this.http.put<any>(`${environment.apiUrl}/project/removeDriveImage`,{shotId:shotId,imageId:imageId,sluglineId:sluglineId})
        .pipe(map(responce =>{
            return responce;
        }))
    }


    renameProject(projectId,userId,projectName){
        return this.http.post<any>(`${environment.apiUrl}/project/renameProject`,{projectId:projectId,userId:userId,projectName:projectName})
        .pipe(map(responce =>{
            return responce;
        }))
    }

    renameDocument(projectId,userId,projectName,documentId){
        return this.http.post<any>(`${environment.apiUrl}/project/renameDocument`,{projectId:projectId,userId:userId,projectName:projectName,documentId:documentId})
        .pipe(map(result =>{
            return result;
        }))
    }


    // REMOVE SHARED USER

    removeProjectSharedUser(removeUserMail, removeUserId, userId, documentId, projectId){
        return this.http.post<any>(`${environment.apiUrl}/project/removeProjectSharedUser`, {removeUserMail : removeUserMail, removeUserId : removeUserId, userId : userId, documentId: documentId, projectId: projectId})
        .pipe(map(result =>{
            return result;
        }))
    }

    editSharedProject(userId, menuDetails, documentId, projectId, editSharedProject){
        // alert("enter")
        return this.http.post<any>(`${environment.apiUrl}/project/editSharedProject`,{userId: userId, menuDetails: menuDetails, documentId : documentId, projectId: projectId , editSharedProject: editSharedProject})
        .pipe(map(result =>{
            return result;
        }))
    }

    stopSharingTemp(documentId, sharedUserId, tempStatus){
        return this.http.post<any>(`${environment.apiUrl}/project/stopSharingTemp`, {documentId : documentId, sharedUserId : sharedUserId, tempStatus : tempStatus})
        .pipe(map(result =>{
            return result;
        }))
    }

    insertemaillocation(emaildata){
        return this.http.post<any>( `${environment.apiUrl}/project/insertemaillocation`,{emaildata:emaildata})
        .pipe(map(response=>{
            return response;
        }))

    }

    getemailregister(){
        return this.http.get<any>(`${environment.apiUrl}/project/getemailregister`)
        .pipe(map(response=>{
            return response
        }))
    }

    edittemplate(emailedit){
        return this.http.put<any>(`${environment.apiUrl}/project/editemailregister`,{emailedit:emailedit})
        .pipe(map(responseData=>{
            return responseData;
        }))
    }

    deleteid(emailtemplateid){
        return this.http.put<any>(`${environment.apiUrl}/project/removeemailregister`,{emailtemplateid:emailtemplateid})
        .pipe(map(response=>{
            return response
        }))
    }

    emaillink(userForm){

        return this.http.post<any>( `${environment.apiUrl}/auth/emaillink`,{ userForm: userForm })
        .pipe(map(response=>{
            console.log({response})
            return response;

        }))

    }
    // Getting Price Details

    getPriceDetails(){
        return this.http.get<any>(`${environment.apiUrl}/project/getPriceDetails`)
        .pipe(map(responce =>{
            return responce;
        }))
    }

    // Stripe Create Subscription API
    createSubscription(stripe_customer_id, priceId){
        return this.http.post<any>(`${environment.apiUrl}/project/createSubscription`,{stripe_customer_id : stripe_customer_id, priceId : priceId},{headers : new HttpHeaders({'Content-Type' : 'application/json'})})
        .pipe(switchMap((data ) => {
            console.log("printig responce datas",priceId)
            console.log("printig responce datas",data.responce)
            // return
            localStorage.setItem("priseId",priceId);
            return this.stripeService.redirectToCheckout(data.response)
            
        }))
    }
    // Subscription Confirm API
    confirmSubscription(subscriptionDetails){
        return this.http.post(`${environment.apiUrl}/project/confirmSubscription`,{subscriptionDetails : subscriptionDetails})
        .pipe(map(responce => {
            return responce;
        }))
    }

    upgrade(){
        return this.http.post<any>(`${environment.apiUrl}/project/upgrade`,{})
        .pipe(map(responce =>{
            return responce
        }))
    }
    // async loadPdf(url: string): Promise<string> {
    //     const loadingTask = pdfjs.getDocument(url);
    //     const pdf = await loadingTask.promise;
    //     const maxPages = pdf.numPages;
    //     let content = '';
    
    //     for (let i = 1; i <= maxPages; i++) {
    //       const page = await pdf.getPage(i);
    //       const textContent = await page.getTextContent();
    //       const pageContent = textContent.items.map(item => item.str).join('');
    //       content += pageContent;
    //     }
    
    //     return content;
    //   }
    
}
