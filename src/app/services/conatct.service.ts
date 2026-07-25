import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ContactRequest } from '../models/contact.model';

// Import the environment
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ContactService {

  private http = inject(HttpClient);

  // Build the full endpoint using the base API URL
  private apiUrl = `${environment.apiUrl}/contact`;

  sendMessage(contact: ContactRequest): Observable<any> {
    return this.http.post(this.apiUrl, contact);
  }

}