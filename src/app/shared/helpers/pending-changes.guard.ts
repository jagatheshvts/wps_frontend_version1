import { CanDeactivate, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/Observable';
import Swal from 'sweetalert2';

export interface ComponentCanDeactivate {
  canDeactivate: () => Observable<boolean> | Promise<boolean> | boolean;
}

@Injectable()
export class PendingChangesGuard implements CanDeactivate<ComponentCanDeactivate> {
  canDeactivate(component: ComponentCanDeactivate) {
    // if there are no pending changes, just allow deactivation; else confirm first
    //console.log("PendingChangesGuard called", component.canDeactivate());
    if(!component.canDeactivate()){
        return Swal.fire({
            title: 'Are you sure?',
            text: 'You have unsaved changes. Press Cancel to go back and save these changes, or OK to lose these changes.',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'OK',
            cancelButtonText: 'Cancel'
        }).then((result) => {
            //console.log(result);
            if (result.value) {
                return true;
            } else if (result.dismiss === Swal.DismissReason.cancel) {
                return false;
            }
        });
    } 
    return true;
  }
}