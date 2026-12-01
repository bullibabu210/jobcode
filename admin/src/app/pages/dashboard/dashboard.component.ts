import { Component } from '@angular/core';
import { ApiService } from 'src/app/services/api.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {
  IdRole:any;
  username:any;
  totalProjectsCount: number = 0;
  errorMessage: any;
  project_details:any;
  managers_list:any
  totalManagersCount = 0;
  totalhrcount = 0;
  employee_list = 0;

  constructor(private http:ApiService){
    this.IdRole = localStorage.getItem('role_id');
    this.username = localStorage.getItem('current_user')

  }



    
}
