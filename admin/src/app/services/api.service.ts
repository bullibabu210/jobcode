import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { catchError, Observable, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  constructor(private http: HttpClient) { }

  headers!: {
    'Content-Type': 'application/json';

  };
  

  apiurl = "http://localhost:3000/api"
  //apiurl = "http://52.66.234.194/:3000/api"

  
  userLogin(req: any): Observable<any[]> {
    return this.http.post<any[]>(this.apiurl + '/superadmin-login', req)
  }

  adminSignup(req: any): Observable<any[]> {
    return this.http.post<any[]>(this.apiurl + '/superadmin-signup', req)
  }

  forgotPassword(email:any):Observable<any[]>{
    return this.http.post<any[]>(this.apiurl + '/forgot-password', email)
  }

  pricingPlans(req: any): Observable<any[]> {
    return this.http.post<any[]>(this.apiurl + '/pricing-plans', req)
  }

  getPricingPlans(): Observable<any> {
  return this.http.get<any>(`${this.apiurl}/plans/get-pricing-plans`);
  }

  AddNewBlog(req:any):Observable<any[]>{
    return this.http.post<any>(this.apiurl +'/add-new-blog', req)
  }

  getBlog():Observable<any[]>{
    return this.http.get<any>(this.apiurl +'/get-blog')
  }


  
 

 
  
   


  

  
  
  
  

  

  

  




  
  
  
 
  
    


  


  

  

  

  















}
