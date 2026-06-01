import { Component, OnInit } from '@angular/core';
import { ProserviceService } from '../../service/proservice.service';
import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';

//https://www.youtube.com/watch?v=iUuLVVy2IL4&t=9s

@Component({
  selector: 'app-productlist',
  imports: [CommonModule],
  templateUrl: './productlist.component.html',
  styleUrl: './productlist.component.css'
})
export class ProductlistComponent implements OnInit {
  datalist: any;
  errorMessage: any = '';
//HttpErrorResponse
  constructor(private _service: ProserviceService) { }
  ngOnInit(): void {
    this.getdata(1);
  }  


    public getdata(id: string | number){
       return this._service.GetAlldata(1).subscribe({ 
        next :  (res : any)=>{
          console.log(res);
          this.datalist = res;
       },error : (err) =>{
        console.log(err)
       }
      })
    }

   /*
   ///get data by id
   getdata(id: number){
    return this._service.GetAlldata(1).subscribe({
      next: (res:any) =>{
         console.log(res);
      this.datalist = res;
    },
         error: (res: HttpErrorResponse) =>{
      //console.log(err);
      let error = '';
      if(error.status === '404'){
         error = "Product not found";
      } else if (error.status=== '500'){
        error = "international server error occurred";
      }else if (error.status===401){
        error = "unauthorized access";
      //this.errorMessage = err;
    }else{
      error = "some unknown error occurred";
    }
  }   });
   }
    */
  ////
 


  

}