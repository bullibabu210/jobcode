import { NgModule } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { PagesRoutingModule } from './pages-routing.module';
import { SidebarComponent } from './sidebar/sidebar.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { HeaderComponent } from './header/header.component';
import { PagesComponent } from './pages.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { PlansComponent } from './plans/plans.component';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {NgFor} from '@angular/common';
import {MatSelectModule} from '@angular/material/select';
import { NgxEditorModule } from 'ngx-editor';
import { BlogComponent } from './blog/blog.component';
import { AddNewBlogComponent } from './blog/add-new-blog/add-new-blog.component';
import { MatNativeDateModule } from '@angular/material/core';
import {MatDatepickerModule} from '@angular/material/datepicker';



@NgModule({
  declarations: [
    PagesComponent,
    SidebarComponent,
    DashboardComponent,
    HeaderComponent,
    PlansComponent,
    BlogComponent,
    AddNewBlogComponent
    

  ],
  imports: [
    CommonModule,
    PagesRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    NgFor,
    MatSelectModule,
    NgxEditorModule,
    MatDatepickerModule,
    MatNativeDateModule
    
    
    
  ],
  exports: [
    HeaderComponent
  ],
})
export class PagesModule { }
