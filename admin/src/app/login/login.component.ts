import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  login: FormGroup;
  forgot_form: FormGroup;
  errorMessage: string = '';
  isPasswordVisible = false;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private http: ApiService,
    private toastr: ToastrService
  ) {
    // Initialize the login form
    this.login = fb.group({
      email: new FormControl('', [Validators.required, Validators.pattern('^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$')]),
      password: new FormControl('', [Validators.required, Validators.minLength(4)]),
      rememberMe: new FormControl(false) // Add Remember Me checkbox control
    });

    this.forgot_form = fb.group({
      email: new FormControl('', [Validators.required, Validators.pattern('^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$')]),
    });

    // Load saved email if "Remember Me" is selected
    const savedEmail = localStorage.getItem('saved_email');
    const rememberMe = localStorage.getItem('rememberMe') === 'true';

    if (savedEmail && rememberMe) {
      this.login.patchValue({
        email: savedEmail,
        rememberMe: rememberMe
      });
    }
  }

  // Getter to access form controls easily
  get f() {
    return this.login.controls;
  }

  togglePasswordVisibility() {
    this.isPasswordVisible = !this.isPasswordVisible;
  }

  // Method to handle form submission (login process)
 Submit() {
  try {
    if (this.login.valid) {
      const body = {
        login: this.login.value.email,
        password: this.login.value.password,
      };

      // Call the login API
      this.http.userLogin(body).subscribe((Response: any) => {
        if (Response.status === 200) {
          if (this.login.value.rememberMe) {
            localStorage.setItem('saved_email', this.login.value.email);
          } else {
            localStorage.removeItem('saved_email');
          }

          // Set tokens and user data in localStorage
          localStorage.setItem('token', Response.access_token);
          localStorage.setItem('current_user', Response.username);
          localStorage.setItem('user_id', Response.userid);

          // Success message
          this.toastr.success(Response.message);

          // Log the redirect action
          console.log('Navigating to dashboard...');
          this.router.navigate(['pages/dashboard']);

          // Reset the form after successful login
          this.login.reset({ rememberMe: this.login.value.rememberMe });
        } else {
          this.errorMessage = "Login failed. Please try again.";
          this.toastr.error(this.errorMessage);
        }

      }, (error: any) => {
        // Handle login error
        const errorStatuses = [400, 422];

        if (errorStatuses.includes(error.status) && error.error?.message) {
          this.toastr.error(error.error.message);
        } else {
          this.toastr.error(error.error?.message || "There was an error admin login. Please try again.");
        }

        console.log(error);
      });
    }
  } catch (e) {
    // Handle unexpected errors
    this.errorMessage = "An unexpected error occurred. Please try again.";
    this.toastr.error(this.errorMessage);
    console.error(e);
  }
}

}
