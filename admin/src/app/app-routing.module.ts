import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { ForgotPasswordComponent } from './pages/forgot-password/forgot-password.component';

const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' } , // Optional: Default route
  { path:'login', component:LoginComponent},
  { path:'forgot-password', component:ForgotPasswordComponent},
  { path: 'pages', loadChildren: () => import('./pages/pages.module').then(m => m.PagesModule) },
  
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
