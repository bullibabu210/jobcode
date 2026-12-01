import { Component } from '@angular/core';
import { Router } from '@angular/router';


@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  userName_user:any
  user_session:any
  user_role:any
  user_role_id:any
constructor( private router:Router )
  {
    this.userName_user = localStorage.getItem("current_user");
    this.user_session = localStorage.getItem("user_token");
    this.user_role = localStorage.getItem('role');
    this.user_role_id = localStorage.getItem('role_id');
  }

  logout(): void {
    localStorage.removeItem("currentUser_user");
    localStorage.removeItem("user_token");
    localStorage.removeItem('role');
    localStorage.removeItem('role_id');
    localStorage.clear();
    this.userName_user = '';
    this.user_session = '';
    this.user_role = '';
    this.user_role_id = '';
    this.router.navigate(['']); // Navigate to login page or any desired route

  }

}
