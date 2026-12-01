import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { PagesComponent } from './pages.component';

import { AuthGuard } from '../login/auth.guard';
import { PlansComponent } from './plans/plans.component';
import { BlogComponent } from './blog/blog.component';
import { AddNewBlogComponent } from './blog/add-new-blog/add-new-blog.component';

// canActivate: [AuthGuard]
const routes: Routes = [
 {
    path: 'pages',
    component: PagesComponent,  // This will wrap all child routes
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }, // Default route
      { path: 'dashboard', component: DashboardComponent},
      { path: 'plans', component: PlansComponent},
      { path: 'blog', component: BlogComponent},
      { path: 'add-blog', component: AddNewBlogComponent}
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PagesRoutingModule { }
