import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ShootlocationsComponent } from './shootlocations.component'

const routes: Routes = [
{

  path: '', component: ShootlocationsComponent,
  
}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ShootlocationsRoutingModule { }
