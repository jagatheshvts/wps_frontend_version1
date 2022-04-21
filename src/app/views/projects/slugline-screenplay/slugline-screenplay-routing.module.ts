import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { PendingChangesGuard } from '@app/shared/helpers/pending-changes.guard';
import { SluglineEditorComponent } from './slugline-editor.component';

const routes: Routes = [{
  path: '', component: SluglineEditorComponent, canDeactivate: [PendingChangesGuard]
}];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SluglineScreenplayRoutingModule { }
