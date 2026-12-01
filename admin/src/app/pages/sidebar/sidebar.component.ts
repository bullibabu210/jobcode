import { Component } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent {
  roleId:any
  toggleMenuBarVisible:boolean =false

 constructor(){
  let id:any=localStorage.getItem('role_id')
  this.roleId =+id
  console.log('roleIdroleIdroleId.',this.roleId)

 }

 togglemenubar(){
  this.toggleMenuBarVisible = !this.toggleMenuBarVisible
 }
}
