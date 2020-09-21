import { Injectable } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '../services/auth.service';

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
    constructor(private authService: AuthService, private toastr: ToastrService) {}

    intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        return next.handle(request).pipe(catchError(err => {
            console.log(err);
            if (err.status === 401) {
                // auto logout if 401 response returned from api
                this.authService.logout();
            }
            const responseServerJson = err.error;
            var errorsArray = [];
            //var errorsArray = ["Email is not allowed to be empty", "Password is not allowed to be empty"];
            if(responseServerJson != undefined && responseServerJson) {
                const isArray = responseServerJson.errors instanceof Array;
                if(isArray) {
                    errorsArray = responseServerJson.errors;
                    for (let errorMsg of errorsArray) {
                        if(errorMsg) {
                            this.toastr.error(errorMsg, 'Error!', { timeOut: 5000, closeButton: true, progressBar: true });
                        }
                    }           
                } else if(!isArray) {
                    errorsArray = responseServerJson.errors.errors;
                    for (let errorMsg of errorsArray) {
                        if(errorMsg) {
                            this.toastr.error(errorMsg, 'Error!', { timeOut: 5000, closeButton: true, progressBar: true });
                        }
                    }           
                }
                if(responseServerJson.password) {
                    this.toastr.error(responseServerJson.password, 'Error!', { timeOut: 5000, closeButton: true, progressBar: true });
                }
                if(responseServerJson.email) {
                    this.toastr.error(responseServerJson.email, 'Error!', { timeOut: 5000, closeButton: true, progressBar: true });
                }
            }
            const error = err.error.msg || err.statusText;
            return throwError(error);
        }))
    }
}