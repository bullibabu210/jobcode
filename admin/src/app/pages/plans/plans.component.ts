import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { Editor, Toolbar } from 'ngx-editor';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from 'src/app/services/api.service';

interface PLANS {
  value: string;
  viewValue: string;
}

@Component({
  selector: 'app-plans',
  templateUrl: './plans.component.html',
  styleUrls: ['./plans.component.scss']
})
export class PlansComponent {
  pricedetails:any  = '';
  editor: Editor;
  html = '';
  plansForm:FormGroup;
  plainTextContent: any;
  textfuturs:any;
  htmlContent: SafeHtml;

  toolbar: Toolbar = [
    ['bold', 'italic'],
    ['underline', 'strike'],
    ['code', 'blockquote'],
    ['ordered_list', 'bullet_list'],
  
  ];

  constructor(private fb:FormBuilder, private http:ApiService, private toaster:ToastrService, private sanitizer: DomSanitizer){
    this.editor = new Editor();
    this.htmlContent=[];
   this.plansForm = this.fb.group({
    // Basic plan info
    plan_name: new FormControl('', [Validators.required]),
    plan_type: new FormControl('launch', [Validators.required]), // launch | scale | dominate
    price: new FormControl('', [Validators.required]),
    duration_days: new FormControl(30, [Validators.required]),
    // Offer details
    offer_price: new FormControl(null),
    offer_start: new FormControl(null),
    offer_end: new FormControl(null),
    // Limits (-1 = unlimited)
    resume_views: new FormControl(0, [Validators.required]),
    resume_download_limit: new FormControl(0, [Validators.required]),
    shortlist_limit: new FormControl(0, [Validators.required]),
    job_post_limit: new FormControl(0, [Validators.required]),
    // AI match
    ai_match_type: new FormControl('basic', [Validators.required]), // basic | regular | advanced
    ai_match_limit: new FormControl(0, [Validators.required]),
    // Meta
    reset_type: new FormControl('plan_duration', [Validators.required]), // monthly | plan_duration
    is_popular: new FormControl(false)

});



    this.getPlans();
  }
formatDate(date: any) {
  if (!date) return null;
  return new Date(date).toISOString().split('T')[0];
}
 
  Submit(){
    
    try{
       const body = {
          plan_name: this.plansForm.value.plan_name,
          plan_type: this.plansForm.value.plan_type,
          price: this.plansForm.value.price,
          duration_days: this.plansForm.value.duration_days,
          offer_price: this.plansForm.value.offer_price,
          offer_start: this.plansForm.value.offer_start
            ? this.formatDate(this.plansForm.value.offer_start)
            : null,
          offer_end: this.plansForm.value.offer_end
            ? this.formatDate(this.plansForm.value.offer_end)
            : null,

          resume_views: this.plansForm.value.resume_views,
          resume_download_limit: this.plansForm.value.resume_download_limit,
          shortlist_limit: this.plansForm.value.shortlist_limit,
          job_post_limit: this.plansForm.value.job_post_limit,
          ai_match_type: this.plansForm.value.ai_match_type,
          ai_match_limit: this.plansForm.value.ai_match_limit,
          reset_type: this.plansForm.value.reset_type,
          is_popular: this.plansForm.value.is_popular

      }
      
      this.http.pricingPlans(body).subscribe(Response=>{
        console.log(Response)
        this.toaster.success("Priceing plan Created Successfully");
        this.plansForm.reset();
      },
      (error) => {
        console.error("Error:", error);
        if (error.status === 400) {
            //alert("Email is required.");
            this.toaster.error('Plan name is required.')
        } else if (error.status === 404) {
            //alert("Email not found.");
            this.toaster.error('Plan name not found.')
        } else {
            //alert("An error occurred.");
            this.toaster.error('An error occurred.')
        }
    }
    )

    }
    catch(e){

    }
      

  }

  

  // make sure to destory the editor
  ngOnDestroy(): void {
    this.editor.destroy();
  }

  getSanitizedHTML(content: string) {
    return this.sanitizer.bypassSecurityTrustHtml(content);
  }

  

// getPlans(){
//   this.http.getPricingPlans().subscribe((response:any)=>{
//     console.log(response.result);
//     this.pricedetails = response.result
//     // this.textfuturs = this.pricedetails?.features || [];
//     console.log(this.pricedetails);
    
// // Sanitize HTML
// this.pricedetails = response.result.map((plan:any) => ({
//   ...plan,
//   features: this.sanitizer.bypassSecurityTrustHtml(plan.features)
  
// }));
// console.log(this.pricedetails)
//   },

//   (error) => {
//     console.error("Error:", error);
//     if (error.status === 400) {
//         //alert("Email is required.");
//         this.toaster.error('Email is required.')
//     } else if (error.status === 404) {
//         //alert("Email not found.");
//         this.toaster.error('Email not found.')
//     } else {
//         //alert("An error occurred.");
//         this.toaster.error('An error occurred.')
//     }
// }
// )
// }
getPlans(){
     this.http.getPricingPlans().subscribe({
      next: (response: any) => {
        if (response.status === 200) {
        this.pricedetails = response.data
        
         console.log('shortted user id', response.data)
        }
        else{
          console.log(response.message);
        }
      },
      error: (error) => {
      //This is where 400, 401, 422 errors go
      console.error(error);
      if (error.error && error.error.message) {
        this.toaster.error(error.error.message); // Show backend message
      } else {
        this.toaster.error('Something went wrong. Please try again.');
      }
    }
    });
  }

ngOnInit() {
  this.plainTextContent = this.convertHtmlToPlainText(this.pricedetails.features);
}

convertHtmlToPlainText(html: string): string {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  return doc.body.textContent || "";
}


}
