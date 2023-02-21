import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { AdminloginComponent } from './adminlogin.component';
import { EmailComponent } from './email/email.component';
import { EmailregisterComponent } from './emailregister/emailregister.component';
import { MasterlocationComponent } from './masterlocation/masterlocation.component';
import { PopuptemplatesComponent } from './popuptemplates/popuptemplates.component';

const routes: Routes = [
  { path: '', component: AdminloginComponent },
  
  {path:'masterlocation', component:MasterlocationComponent},

  {path : 'email',component:EmailComponent},

  {path :'emailregister',component:EmailregisterComponent},

  {path :'popuptemplates',component:PopuptemplatesComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminloginRoutingModule { }
