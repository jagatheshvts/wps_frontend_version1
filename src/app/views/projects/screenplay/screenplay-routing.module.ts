import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { EditorComponent } from './editor.component';
import { PendingChangesGuard } from '@app/shared/helpers/pending-changes.guard';

const routes: Routes = [
  {
    path: '', component: EditorComponent, canDeactivate: [PendingChangesGuard]
    // path: '', component: EditorComponent
}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ScreenplayRoutingModule { }
