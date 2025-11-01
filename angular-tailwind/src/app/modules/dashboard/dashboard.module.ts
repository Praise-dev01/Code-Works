import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardRoutingModule } from './dashboard-routing.module';

@NgModule({
  declarations: [], // leave empty
  imports: [
    CommonModule,
    DashboardRoutingModule // your routes will handle loading the standalone component
  ]
})
export class DashboardModule {}
