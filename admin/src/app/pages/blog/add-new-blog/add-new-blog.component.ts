import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { Editor, Toolbar, Validators } from 'ngx-editor';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from 'src/app/services/api.service';

@Component({
  selector: 'app-add-new-blog',
  templateUrl: './add-new-blog.component.html',
  styleUrls: ['./add-new-blog.component.scss']
})
export class AddNewBlogComponent {
  pricedetails:any  = '';
  editor: Editor;
  html = '';
  plainTextContent: any;
  textfuturs:any;
  htmlContent: SafeHtml;
  addNewBlog:FormGroup;
  errorMessage:any;
  selectedFile:any;


  toolbar: Toolbar = [
    ['bold', 'italic'],
    ['underline', 'strike'],
    ['code', 'blockquote'],
    ['ordered_list', 'bullet_list'],
    [{ heading: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] }],
    ['link', 'image'],
    ['text_color', 'background_color'],
    ['align_left', 'align_center', 'align_right', 'align_justify'],
  
  ];

  constructor(private fb:FormBuilder, private http:ApiService, private toaster:ToastrService, private sanitizer: DomSanitizer, private router:Router){
    this.editor = new Editor();
    this.htmlContent=[];

    this.addNewBlog = this.fb.group({
      blogtitle: ['', [Validators.required]],
      cat:['Select category', [Validators.required]],
      cover_blog:['', [Validators.required]],
      blog_content:['', [Validators.required]],

    });

  }
 
  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  get f(){
    return this.addNewBlog.controls
  }

  submit(){

    if (this.addNewBlog.invalid) {
      this.toaster.error('Please fill in all required fields.');
      return;
    }
    const formData = new FormData();
    formData.append('blog_title', this.addNewBlog.value.blogtitle);
    formData.append('blog_cat', this.addNewBlog.value.cat);
    formData.append('blog_content', this.addNewBlog.value.blog_content);

    if (this.selectedFile) {
      formData.append('blog_cover', this.selectedFile);
    }
    this.http.AddNewBlog(formData).subscribe(res=>{
      console.log(res);
      this.addNewBlog.reset();
      this.toaster.success('New Blog Create Successfully.')
      this.router.navigate(['pages/blog']);
    },
    (error)=>{
      this.errorMessage = error
      console.error(error);
      let errorMessage = 'An error occurred. Please try again later.';
      this.toaster.error(this.errorMessage)
    }
  )
  }
}
