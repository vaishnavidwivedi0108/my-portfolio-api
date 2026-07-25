import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { ContactService } from '../../services/conatct.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {

  private fb = inject(FormBuilder);

  private contactService = inject(ContactService);

  // Loading state
  isLoading = false;

  // Success message
  successMessage = '';

  // Error message
  errorMessage = '';

  // Reactive Form
  contactForm: FormGroup = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    subject: ['', Validators.required],
    message: ['', Validators.required]
  });

  onSubmit(): void {

    // Clear previous messages
    this.successMessage = '';
    this.errorMessage = '';

    // Validate form
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    // Start loading
    this.isLoading = true;

    // Call API
    this.contactService.sendMessage(this.contactForm.value)
      .subscribe({

        next: (response) => {

          this.isLoading = false;

          this.successMessage = '✅ Your message has been sent successfully.';

          console.log(response);

          this.contactForm.reset();

        },

        error: (error) => {

          this.isLoading = false;

          console.error(error);

          this.errorMessage = '❌ Failed to send your message. Please try again later.';

        }

      });

  }

}