import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { AdminloginComponent } from './adminlogin.component';
import { MasterlocationComponent } from './masterlocation/masterlocation.component';

const routes: Routes = [
  { path: '', component: AdminloginComponent },
  
  {path:'masterlocation', component:MasterlocationComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminloginRoutingModule { }
