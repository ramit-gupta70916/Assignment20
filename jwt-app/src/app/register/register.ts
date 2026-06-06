import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../auth';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class RegisterComponent {

  user = {
    name: '',
    email: '',
    password: ''
  };

  constructor(private auth: AuthService) {}

  register() {

  console.log(this.user);

  this.auth.register(this.user)
    .subscribe({

      next: (res: any) => {

        console.log(res);

        alert('Registration Successful');

      },

      error: (err: any) => {

        console.log(err);

        alert('Registration Failed');

      }

    });


  }

}