import { ShotliststoryboardsComponent } from './shotliststoryboards.component';
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ShotDivisionComponent } from './shot-division/shot-division.component';


const routes: Routes = [
  {
    path: '', component: ShotliststoryboardsComponent,
    // children: [
    //     { path: 'ShotList', component: ShotliststoryboardsComponent }
    // ]
},{path:'shot-division', component:ShotDivisionComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ShotlistRoutingModule { }
