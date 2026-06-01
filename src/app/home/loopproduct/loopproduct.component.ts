import { Component, OnInit } from '@angular/core';
import { ProserviceService } from '../../service/proservice.service';
import { CommonModule, NgFor } from '@angular/common';

@Component({
  selector: 'app-loopproduct',
  imports: [CommonModule,NgFor],
  templateUrl: './loopproduct.component.html',
  styleUrl: './loopproduct.component.css'
})
export class LoopproductComponent implements OnInit{
  loopproductlist: any;
  constructor(private servicehttp: ProserviceService){};

  ngOnInit(): void {
     this.getdataproduct();
  }

  getdataproduct(){
    return this.servicehttp.getdataloop().subscribe({
      next :(res : any) =>{
        console.log(res);
        this.loopproductlist = res;
      },error :(err)=>{
        console.log(err);
      }
    })
  }

}
