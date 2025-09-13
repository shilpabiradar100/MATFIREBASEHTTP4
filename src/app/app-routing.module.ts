import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PostDashboardComponent } from './shared/components/post-dashboard/post-dashboard.component';
import { PostCardComponent } from './shared/components/post-card/post-card.component';

const routes: Routes = [
  {path : 'post-dashboard',component :PostDashboardComponent },
  {path : '',redirectTo : 'post-dashboard',pathMatch:'full' },
  {path : 'post-card',component :PostCardComponent }
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
