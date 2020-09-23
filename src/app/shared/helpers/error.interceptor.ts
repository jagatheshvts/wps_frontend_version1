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

            /*let errorMessage = 'Unknown error!';
            if (err.error instanceof ErrorEvent) {
                // Client-side errors
                errorMessage = `Error: ${err.error.message}`;
            } else {
                // Server-side errors
                errorMessage = `Error Code: ${err.status}\nMessage: ${err.message}`;
            }
            if(errorMessage) {
                //window.alert(errorMessage);
                Swal.fire('Error!', errorMessage, 'error');//(Heading, message, Type of message)
            }*/
            
            if (err.status === 401) {
                // auto logout if 401 response returned from api
                this.authService.logout();
            }
            const responseServerJson = err.error;
            var errorsArray = [];
            let errorString = "";
            if(responseServerJson != undefined && responseServerJson) {
                const isArray = responseServerJson.errors instanceof Array;
                if(isArray) {
                    errorsArray = responseServerJson.errors;
                    for (let errorMsg of errorsArray) {
                        if(errorMsg) {
                            this.toastr.error(errorMsg, 'Error!', { timeOut: 5000, closeButton: true, progressBar: true });
                            errorString = errorString ? errorString + "<br />" + errorMsg : errorMsg;                            
                        }
                    } 
                } else if(!isArray) {
                    errorsArray = responseServerJson.errors.errors;
                    for (let errorMsg of errorsArray) {
                        if(errorMsg) {
                            this.toastr.error(errorMsg, 'Error!', { timeOut: 5000, closeButton: true, progressBar: true });
                            errorString = errorString ? errorString + "<br />" + errorMsg : errorMsg;  
                        }
                    }                               
                }
                if(errorString) {
                    Swal.fire('Error!', errorString, 'error');//(Heading, message, Type of message)
                }
            }
            const error = err.error.msg || err.statusText;
            return throwError(error);
        }))
    }
}