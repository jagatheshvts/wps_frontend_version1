import { Injectable } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '../services/auth.service';
import Swal from 'sweetalert2';

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
    constructor(private authService: AuthService, private toastr: ToastrService) {}

    intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        return next.handle(request).pipe(catchError(err => {
            console.log(err);

            let errorMessage = '';
            if (err.error instanceof ErrorEvent) {
                // Client-side errors
                errorMessage = `Error: ${err.error.message}`;
            } else {
                // Server-side errors
                if (err.status === 401) {
                    // auto logout if 400 response returned from api
                    this.authService.logout();
                }
                const responseServerJson = err.error;
                var errorsArray = [];
                if(responseServerJson != undefined && responseServerJson) {
                    const isArray = responseServerJson.errors instanceof Array;
                    if(isArray) {
                        errorsArray = responseServerJson.errors;
                        for (let errorMsg of errorsArray) {
                            if(errorMsg) {
                                //this.toastr.error(errorMsg, 'Error!', { timeOut: 5000, closeButton: true, progressBar: true });
                                errorMessage = errorMessage ? errorMessage + "<br />" + errorMsg : errorMsg;                            
                            }
                        } 
                        console.log("inside array");
                    } else if(!isArray) {
                        const isObject = responseServerJson.errors instanceof Object;
                        if(isObject) {
                            if(responseServerJson.errors?.errors) {
                                errorsArray = responseServerJson.errors.errors;
                                for (let errorMsg of errorsArray) {
                                    if(errorMsg) {
                                        //this.toastr.error(errorMsg, 'Error!', { timeOut: 5000, closeButton: true, progressBar: true });
                                        errorMessage = errorMessage ? errorMessage + "<br />" + errorMsg : errorMsg;  
                                    } else {
                                        errorMessage = "1. Something went wrong. Try again later";
                                    }
                                } 
                                console.log("inside object");
                            }
                            if(!errorMessage) {
                                errorMessage = "2. Something went wrong. Try again later";
                            }
                        } else {
                            if(responseServerJson.errors?.errors) {
                                errorsArray = responseServerJson.errors.errors;
                                for (let errorMsg of errorsArray) {
                                    if(errorMsg) {
                                        //this.toastr.error(errorMsg, 'Error!', { timeOut: 5000, closeButton: true, progressBar: true });
                                        errorMessage = errorMessage ? errorMessage + "<br />" + errorMsg : errorMsg;  
                                    }
                                } 
                                console.log("inside errors");
                            }
                            if(!errorMessage) {
                                // errorMessage = "3. Something went wrong. Try again later";
                                this.authService.logout();
                            }
                        }
                    }

                    if(responseServerJson.message != undefined && responseServerJson.message) {
                        if(responseServerJson.success == true) {
                            this.toastr.success(responseServerJson.message, 'Success!', { timeOut: 5000, closeButton: true, progressBar: true });
                        } else if(responseServerJson.success == false) {
                            errorMessage = responseServerJson.message;
                        }
                    }
                }
            }
            console.log(errorMessage, errorsArray);
            if(errorMessage) {
                //window.alert(errorMessage);
                Swal.fire('Error!', errorMessage, 'error');//(Heading, message, Type of message)
            }
            
            const error = err.error.message || err.statusText;
            return throwError(error);
        }))
    }
}