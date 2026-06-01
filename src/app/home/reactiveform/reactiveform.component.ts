import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidatorFn, Validators } from '@angular/forms';
import { min } from 'rxjs';

@Component({
  selector: 'app-reactiveform',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './reactiveform.component.html',
  styleUrl: './reactiveform.component.css'
})
export class ReactiveformComponent implements OnInit{
  reactiveform: any;
   countries = ['United States', 'India', 'United Kingdom', 'Australia'];
  constructor(){}

  ngOnInit(): void {
    this.reactiveform = new FormGroup({
      name : new FormControl('', [Validators.required, Validators.minLength(3)]),
      email : new FormControl('', [Validators.required, Validators.email]),
      age : new FormControl('', [Validators.required, Validators.min(18)]),
      phoneNumber : new FormControl('', [Validators.required, Validators.pattern(/^\d{10}$/)]),
       // Example pattern for a 10-digit phone number
      address: new FormControl('', [Validators.required]),
      country: new FormControl('', Validators.required),
      dateOfBirth : new FormControl('', [Validators.required]),
      password : new FormControl('', [Validators.required]),
      conformPassword : new FormControl('',[ Validators.required, Validators.minLength(6)])
    }, 
    { validators: this.passwordsMatch() });
  }

   
    passwordsMatch(): ValidatorFn {
        return (group: AbstractControl): { [key: string]: any } | null => {
            const password = group.get('password')?.value;
            const confirmPassword = group.get('confirmPassword')?.value;
            return password === confirmPassword ? null : { passwordsMismatch: true };
        };
    }

    onSubmit() {
        if (this.reactiveform.valid) {
            console.log('Form Submitted!', this.reactiveform.value);
        } else {
            console.log('Form not valid');
        }
    }

}

