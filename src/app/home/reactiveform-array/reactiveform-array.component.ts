import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-reactiveform-array',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './reactiveform-array.component.html',
  styleUrl: './reactiveform-array.component.css'
})
export class ReactiveformArrayComponent implements OnInit {
  formArray: any;
  constructor() { }

  ngOnInit(): void {
    this.formArray = new FormGroup({
      name: new FormControl('', [Validators.required, Validators.minLength(3)]),
      email: new FormControl('', [Validators.required, Validators.email]),
      phoneNumber: new FormControl('', [Validators.required, Validators.pattern(/^\d{10}$/)]),

      skills: new FormArray([
        new FormGroup({
          skillName: new FormControl('', Validators.required),
          experience: new FormControl('', [Validators.required, Validators.min(0)])
        })
      ])
    });
  }

  get skills() {
    return this.formArray.get('skills') as FormArray;
  }
  //adding new skill to the form array
  addSkill() {
    this.skills.push(new FormGroup({
      skillName: new FormControl('', Validators.required),
      experience: new FormControl('', [Validators.required, Validators.min(0)])
    }));
  }
  //removing skill from the form array based on index
  removeSkill(index: number) {
    this.skills.removeAt(index);
  }
  //submitting the form and checking if it's valid
  onSubmit() {
    if (this.formArray.valid) {
      console.log('Form Submitted!', this.formArray.value);
    } else {
      console.log('Form not valid');
    }
  }
}
