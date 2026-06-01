import { HttpParams } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgFor } from '@angular/common';
//NgFor
@Component({
  selector: 'app-test',
  imports: [ReactiveFormsModule,    ],         
  templateUrl: './test.component.html',
  styleUrl: './test.component.css'
})
export class TestComponent implements OnInit{

    reactiveform: any;
   // constructot(){};

    ngOnInit(): void {
      this.reactiveform = new FormGroup({
        'phone' :  new FormArray([
          new FormControl('')
        ])
      })
    }   
    
    addPhoneNumber(){
      const control = new FormControl(null, Validators.required);
      (<FormArray>this.reactiveform.get('phone')).push(control);
    }

   removePhoneNumber(index: number){
    this.reactiveform.controls.phone.removeAt(index);
   }
   //test start
   reactiveformarray: any
    constructor(){
      this.reactiveformarray = new FormGroup({
        name : new FormControl('', [Validators.required , Validators.maxLength(20)]),
        email: new FormControl('', [Validators.required, Validators.email]),
        skills :  new FormArray([
          new FormGroup({
            skillname : new FormControl(),
             experece : new FormControl(),
          })
        ])
      })
    }
    get skills(){
      return this.reactiveformarray.push('skills') as FormArray
    }
    addskill(){
       this.skills.push(new FormGroup({
            skillname : new FormControl(),
             experece : new FormControl(),
          })

       )
       
    }
     removeSkill(index: number) {
    this.skills.removeAt(index);
  }
   //test end
   nsubmit(){}
}


