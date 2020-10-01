import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { EditorComponent } from './editor.component';
import { StoryeditorComponent } from './storyeditor.component';

const routes: Routes = [
  {
    path: '', component: EditorComponent,
    /*children: [
        { path: '', component: ListComponent },
        { path: 'add', component: AddEditComponent },
        { path: 'edit/:id', component: AddEditComponent }
    ]*/
}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ScreenplayRoutingModule { }
