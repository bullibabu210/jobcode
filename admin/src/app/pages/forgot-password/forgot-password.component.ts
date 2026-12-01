import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from 'src/app/services/api.service';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.scss']
})
export class ForgotPasswordComponent {
  forgot_form:FormGroup
  constructor(
    private fb: FormBuilder, 
    private router: Router, 
    private http: ApiService,
    private toastr: ToastrService
  ) {
    // Initialize the login form
    this.forgot_form = fb.group({
      email: new FormControl('', [Validators.required, Validators.pattern('^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$')]),
    })
  }

  get f() {
    return this.forgot_form.controls;
  }

  forgotPass() {
    if (this.forgot_form.invalid) {
        console.log("Form is invalid");
        return;
    }

    const body = { email: this.forgot_form.value.email };

    this.http.forgotPassword(body).subscribe(
        (response) => {
            console.log("Response:", response);
            this.toastr.success('Password reset link sent.')
            this.forgot_form.reset();
        },
        (error) => {
            console.error("Error:", error);
            if (error.status === 400) {
                //alert("Email is required.");
                this.toastr.error('Email is required.')
            } else if (error.status === 404) {
                //alert("Email not found.");
                this.toastr.error('Email not found.')
            } else {
                //alert("An error occurred.");
                this.toastr.error('An error occurred.')
            }
        }
    );
}

}
