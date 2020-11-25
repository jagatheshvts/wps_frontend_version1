import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { BreakdownsummaryComponent } from './breakdownsummary.component';

const routes: Routes = [
  {
    path: '', component: BreakdownsummaryComponent,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BreakdownsummaryRoutingModule { }
