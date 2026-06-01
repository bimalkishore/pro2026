import { CommonModule, NgFor } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-hom',
  imports: [CommonModule, ReactiveFormsModule, NgFor],
  templateUrl: './hom.component.html',
  styleUrl: './hom.component.css'
})
export class HomComponent implements OnInit{
reactiveform : any
constructor(private fb : FormBuilder){ 
   
}
  ngOnInit(): void {
     // Component
   this.reactiveform = new FormGroup({
    "phoneNumber": new FormArray([
  new FormControl(''),
  new FormControl(''),
  new FormControl(''),
]),
});
  }
   
   addPhoneNumber() {
    const control = new FormControl(null, Validators.required);
   (<FormArray>this.reactiveform.get('phoneNumber')).push(control);
  }
  
  removePhoneNumber(index: number) {
    this.reactiveform.controls.phoneNumber.removeAt(index);
  }


}
