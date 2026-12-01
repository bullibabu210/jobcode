import { Component } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { Route, Router } from '@angular/router';
import { ApiService } from 'src/app/services/api.service';

@Component({
  selector: 'app-blog',
  templateUrl: './blog.component.html',
  styleUrls: ['./blog.component.scss']
})
export class BlogComponent {
  blogDetails:any
  errorMessage:any
constructor(private router:Router, private http:ApiService, private sanitizer: DomSanitizer){
  this.getBlogList();
}
  clickBlog(){
    return this.router.navigate(['pages/add-blog']);
  }

  getSanitizedHTML(content: string) {
    return this.sanitizer.bypassSecurityTrustHtml(content);
  }

  getBlogList(){
      try{
        this.http.getBlog().subscribe((response:any)=>{
          // console.log(response)
          this.blogDetails = response.result
          console.log(this.blogDetails);
       },
       (error)=>{
          this.errorMessage = error
       }
      )
      }
      catch(e){
        console.log(e)
      }
  }
}
