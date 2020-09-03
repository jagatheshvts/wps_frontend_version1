import { ShotliststoryboardsComponent } from './shotliststoryboards.component';
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';


const routes: Routes = [
  {
    path: '', component: ShotliststoryboardsComponent,
    // children: [
    //     { path: 'ShotList', component: ShotliststoryboardsComponent }
    // ]
}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ShotlistRoutingModule { }
