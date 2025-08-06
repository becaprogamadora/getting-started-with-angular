import { Component } from '@angular/core';
import { DefaultLoginLayout } from '../../components/default-login-layout/default-login-layout';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { PrimaryInput } from '../../components/primary-input/primary-input';
import { Router } from '@angular/router';
import { LoginResponse } from '../../types/login-response';
import { Log } from '../../servico/log';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [
    DefaultLoginLayout,
    ReactiveFormsModule,
    PrimaryInput
  ],
  providers: [
    Signup
  ],
  templateUrl: './signup.html',
  styleUrls: ['./signup.scss'], // mudei
  

})
export class Signup {
  SignupForm: FormGroup;

  constructor(
    private router: Router,
    private log: Log,
    private toastService: ToastrService // injeção correta
  ) {
    this.SignupForm = new FormGroup({
      name: new FormControl('', [Validators.required]), //precisava
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', [Validators.required, Validators.minLength(6)]),
      passwordConfirm: new FormControl('', [Validators.required, Validators.minLength(6)])// faltava
    });
  }

  submit() {

    this.log.login(this.SignupForm.value.email, this.SignupForm.value.password).subscribe({
      next: () => this.toastService.success("Login feito com sucesso!"),
      error: () => this.toastService.error("Erro inesperado")
    });
  }

  navigate() {
    this.router.navigate(["login"]);
  }
}
