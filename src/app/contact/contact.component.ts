import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import emailjs from '@emailjs/browser';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {
  isSending = false;

  sendEmail(form: NgForm) {

    if (form.invalid) return;

    this.isSending = true;

    emailjs.send(
      'service_4s85lhc',
      'template_nl55y3w',
      form.value,   // 🔥 CLEAN WAY
      'fx3EkTPYBNGdUk0fu'
    ).then(
      () => {
        alert('Message sent successfully ✅');

        form.reset(); // 🔥 clears all fields
        this.isSending = false;
      },
      (error) => {
        alert('Failed to send message ❌');
        console.log(error);

        this.isSending = false;
      }
    );
  }
}
