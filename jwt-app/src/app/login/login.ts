import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {

  user = {
    email:'',
    password:''
  };

  constructor(
    private auth: AuthService,
    private router: Router
  ) {}

  login() {

    this.auth.login({
      email:this.user.email,
      password:this.user.password
    })

    .subscribe({

      next:(res:any)=>{

        this.auth.saveToken(res.token);

        alert('Login Successful');

        this.router.navigate(['/dashboard']);

      },

      error:(err:any)=>{

        alert(
          err?.error?.message || 'Login Failed'
        );

      }

    });

  }

}